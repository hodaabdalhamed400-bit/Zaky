import { describe, expect, it } from "vitest";
import { randomUUID } from "node:crypto";
import { prisma, makeActor } from "./helpers";
import { buildSimpleTemplate } from "@/lib/import-template";
import { commitBranchImport } from "@/services/branch-import.service";
import { voidContract } from "@/services/contracts.service";
import { addDays, todayInRiyadh } from "@/lib/dates";

describe("إلغاء عقد معتمد أُدخل بالخطأ", () => {
  it("لمسؤول النظام فقط، وبدون دفعات: يُلغى العقد وأقساطه وتتحرر الوحدة", async () => {
    const code = `V${randomUUID().slice(0, 4).toUpperCase().replace(/[^A-Z0-9]/g, "Y")}`;
    const branch = await prisma.branch.create({ data: { code, nameAr: `فرع إلغاء ${randomUUID().slice(0, 6)}` } });
    const { actor: admin } = await makeActor("SUPER_ADMIN");
    const { actor: gm } = await makeActor("GENERAL_MANAGER");
    const start = new Date(`${addDays(todayInRiyadh(), -10)}T00:00:00Z`);
    const row = (c: string, client: string, paid: number) => ({ code: c, type: "مكتب خاص", capacity: 1, price: 1725, status: "مؤجرة", client, mobile: `05${String(Math.floor(Math.random() * 1e8)).padStart(8, "0")}`, start, months: 12, cycle: "شهري", paid });
    await commitBranchImport(prisma, admin, branch.id, new Uint8Array(await buildSimpleTemplate(branch.nameAr, [row("1", "عميل تجربة", 0), row("2", "عميل دافع", 1725)])));
    const [test, paidC] = await Promise.all([
      prisma.contract.findFirstOrThrow({ where: { branchId: branch.id, tenant: { name: "عميل تجربة" } } }),
      prisma.contract.findFirstOrThrow({ where: { branchId: branch.id, tenant: { name: "عميل دافع" } } }),
    ]);
    await expect(voidContract(prisma, gm, test.id, "عقد تجربة")).rejects.toThrow();
    await expect(voidContract(prisma, admin, paidC.id, "خطأ")).rejects.toThrow(/دفعات/);
    await voidContract(prisma, admin, test.id, "عقد تجربة");
    const after = await prisma.contract.findUniqueOrThrow({ where: { id: test.id }, include: { schedules: true, units: true } });
    expect(after.status).toBe("CANCELLED");
    expect(after.schedules.every((s) => s.status === "CANCELLED")).toBe(true);
    expect(after.units.every((u) => !u.blocksOccupancy)).toBe(true);
    expect(await prisma.auditLog.count({ where: { action: "contract.void", entityId: test.id } })).toBe(1);
  });
});
