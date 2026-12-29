import { describe, expect, it } from "vitest";
import { prisma, makeActor, makeUnit, makeTenant, makeContract } from "./helpers";
import { deleteUnit, unitHistoryCount } from "@/services/units.service";
import { addDays, todayInRiyadh } from "@/lib/dates";

describe("حذف وحدة أُضيفت بالخطأ", () => {
  it("تُحذف فقط إن لم يكن لها أي سجل، ويُسجل الحذف في التدقيق", async () => {
    const { actor } = await makeActor("SUPER_ADMIN");
    const { actor: viewer } = await makeActor("READ_ONLY", { branchCodes: ["SWD"] });
    const clean = await makeUnit("SWD");
    await expect(deleteUnit(prisma, viewer, clean.id)).rejects.toThrow();
    expect(await unitHistoryCount(prisma, clean.id)).toBe(0);
    await deleteUnit(prisma, actor, clean.id);
    expect(await prisma.unit.findUnique({ where: { id: clean.id } })).toBeNull();
    expect(await prisma.auditLog.count({ where: { action: "unit.delete", entityId: clean.id } })).toBe(1);

    const used = await makeUnit("SWD");
    const tenant = await makeTenant();
    const c = await makeContract({ branchId: used.branchId, tenantId: tenant.id, start: todayInRiyadh(), end: addDays(todayInRiyadh(), 30) });
    await prisma.contractUnit.create({ data: { contractId: c.id, unitId: used.id, branchId: used.branchId, seats: 1, price: "1000", startDate: c.startDate, endDate: c.endDate, occupancyMode: used.occupancyMode, blocksOccupancy: false } });
    await expect(deleteUnit(prisma, actor, used.id)).rejects.toThrow(/الأرشفة/);
    expect(await prisma.unit.findUnique({ where: { id: used.id } })).not.toBeNull();
  });
});
