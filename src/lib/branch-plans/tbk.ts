import type { BranchPlan } from "./types";

/**
 * فرع تبوك — من صورتي مخطط الفرع (المقياس من المساحات المكتوبة: مكتب 7.5 م²، والمساحة المشتركة 70 م²).
 * الأرضي (شكل U): مساحة العمل المشتركة، المخزن، الحمامات، الاستراحة، المصلى، الاستقبال المفتوح، والدرج؛
 *   شكل المبنى من مساحات SLAB (الجناحان والممر العلوي) والفراغ في الوسط خارج المبنى.
 * الثاني: المكاتب 1–25 بنفس أرقامها في الفرع، وقاعة الاجتماعات 11، وركن القهوة، والطاولة المشتركة المفتوحة في الوسط.
 */
export const TBK_PLAN: BranchPlan = [
  { code: "ARD-1", type: "FACILITY", floor: "الأرضي", x: 0.51, y: 0.51, w: 5.97, d: 16.5, capacity: 0, facility: "slab", label: "مساحة المبنى" },
  { code: "ARD-2", type: "FACILITY", floor: "الأرضي", x: 0.51, y: 0.51, w: 33.6, d: 6.48, capacity: 0, facility: "slab", label: "مساحة المبنى" },
  { code: "ARD-3", type: "FACILITY", floor: "الأرضي", x: 21.56, y: 0.51, w: 12.55, d: 16.7, capacity: 0, facility: "slab", label: "مساحة المبنى" },
  { code: "مشترك 1", type: "SHARED_OFFICE", floor: "الأرضي", x: 0.91, y: 2.94, w: 5.16, d: 13.56, capacity: 12, door: "n" },
  { code: "مخزن 1", type: "FACILITY", floor: "الأرضي", x: 6.48, y: 2.94, w: 2.13, d: 3.64, capacity: 0, facility: "storage", label: "مخزن", door: "n" },
  { code: "WC-1", type: "FACILITY", floor: "الأرضي", x: 8.91, y: 2.94, w: 2.02, d: 3.64, capacity: 0, facility: "wc", label: "دورات المياه", door: "n" },
  { code: "استراحة", type: "FACILITY", floor: "الأرضي", x: 11.13, y: 2.94, w: 5.36, d: 3.64, capacity: 0, facility: "lounge", label: "الاستراحة", door: "n" },
  { code: "مصلى", type: "FACILITY", floor: "الأرضي", x: 16.8, y: 2.94, w: 3.54, d: 3.64, capacity: 0, facility: "prayer", label: "المصلى", door: "n" },
  { code: "WC-2", type: "FACILITY", floor: "الأرضي", x: 20.65, y: 2.94, w: 2.23, d: 3.64, capacity: 0, facility: "wc", label: "دورات المياه", door: "n" },
  { code: "الاستقبال", type: "FACILITY", floor: "الأرضي", x: 22.27, y: 7.09, w: 4.45, d: 10.12, capacity: 0, facility: "reception", label: "الاستقبال", open: true },
  { code: "درج", type: "FACILITY", floor: "الأرضي", x: 30.97, y: 1.01, w: 2.43, d: 6.98, capacity: 0, facility: "stairs", label: "الدرج" },
  { code: "11", type: "MEETING_ROOM", floor: "الثاني", x: 0.83, y: 0.62, w: 5.25, d: 3.79, capacity: 8 },
  { code: "10", type: "PRIVATE_OFFICE", floor: "الثاني", x: 6.25, y: 0.62, w: 2.75, d: 3.79, capacity: 2 },
  { code: "9", type: "PRIVATE_OFFICE", floor: "الثاني", x: 9.17, y: 0.62, w: 2.71, d: 3.79, capacity: 2 },
  { code: "COFFEE", type: "FACILITY", floor: "الثاني", x: 11.98, y: 0.62, w: 5.21, d: 3.96, capacity: 0, facility: "coffee", label: "ركن القهوة", open: true },
  { code: "مخزن 2", type: "FACILITY", floor: "الثاني", x: 17.33, y: 0.62, w: 3.08, d: 3.44, capacity: 0, facility: "storage", label: "مخزن" },
  { code: "12", type: "PRIVATE_OFFICE", floor: "الثاني", x: 0.94, y: 4.48, w: 3.33, d: 2.71, capacity: 2, door: "e" },
  { code: "13", type: "PRIVATE_OFFICE", floor: "الثاني", x: 0.94, y: 7.33, w: 3.33, d: 2.71, capacity: 2, door: "e" },
  { code: "14", type: "PRIVATE_OFFICE", floor: "الثاني", x: 0.94, y: 10.17, w: 3.33, d: 2.71, capacity: 2, door: "e" },
  { code: "15", type: "PRIVATE_OFFICE", floor: "الثاني", x: 0.94, y: 12.98, w: 3.33, d: 2.69, capacity: 2, door: "e" },
  { code: "16", type: "PRIVATE_OFFICE", floor: "الثاني", x: 0.94, y: 15.77, w: 3.33, d: 2.71, capacity: 2, door: "e" },
  { code: "17", type: "PRIVATE_OFFICE", floor: "الثاني", x: 0.94, y: 18.58, w: 3.33, d: 2.67, capacity: 2, door: "e" },
  { code: "18", type: "PRIVATE_OFFICE", floor: "الثاني", x: 0.94, y: 21.35, w: 3.33, d: 2.6, capacity: 2, door: "e" },
  { code: "19", type: "PRIVATE_OFFICE", floor: "الثاني", x: 0.94, y: 24.1, w: 3.33, d: 2.46, capacity: 2, door: "e" },
  { code: "20", type: "PRIVATE_OFFICE", floor: "الثاني", x: 0.94, y: 26.67, w: 4.27, d: 3.54, capacity: 2, door: "n" },
  { code: "21", type: "PRIVATE_OFFICE", floor: "الثاني", x: 5.38, y: 26.67, w: 3.62, d: 3.54, capacity: 2, door: "n" },
  { code: "8", type: "PRIVATE_OFFICE", floor: "الثاني", x: 17.12, y: 6.25, w: 3.29, d: 2.29, capacity: 2, door: "w" },
  { code: "7", type: "PRIVATE_OFFICE", floor: "الثاني", x: 17.12, y: 8.58, w: 3.29, d: 2.29, capacity: 2, door: "w" },
  { code: "6", type: "PRIVATE_OFFICE", floor: "الثاني", x: 17.12, y: 10.94, w: 3.29, d: 2.23, capacity: 2, door: "w" },
  { code: "5", type: "PRIVATE_OFFICE", floor: "الثاني", x: 17.12, y: 13.27, w: 3.29, d: 2.25, capacity: 2, door: "w" },
  { code: "4", type: "PRIVATE_OFFICE", floor: "الثاني", x: 17.12, y: 15.62, w: 3.29, d: 2.25, capacity: 2, door: "w" },
  { code: "3", type: "PRIVATE_OFFICE", floor: "الثاني", x: 17.12, y: 17.96, w: 3.29, d: 2.25, capacity: 2, door: "w" },
  { code: "2", type: "PRIVATE_OFFICE", floor: "الثاني", x: 17.12, y: 20.31, w: 3.29, d: 2.29, capacity: 2, door: "w" },
  { code: "1", type: "PRIVATE_OFFICE", floor: "الثاني", x: 17.12, y: 22.71, w: 3.29, d: 2.4, capacity: 2, door: "w" },
  { code: "24", type: "PRIVATE_OFFICE", floor: "الثاني", x: 7.75, y: 6.5, w: 2.92, d: 2.71, capacity: 2, door: "w" },
  { code: "25", type: "PRIVATE_OFFICE", floor: "الثاني", x: 10.73, y: 6.5, w: 2.85, d: 2.71, capacity: 2, door: "e" },
  { code: "23", type: "PRIVATE_OFFICE", floor: "الثاني", x: 7.75, y: 9.29, w: 2.92, d: 3.21, capacity: 2, door: "w" },
  { code: "22", type: "PRIVATE_OFFICE", floor: "الثاني", x: 10.73, y: 9.29, w: 2.85, d: 3.21, capacity: 2, door: "e" },
  { code: "مشترك 2", type: "SHARED_OFFICE", floor: "الثاني", x: 8.96, y: 13.65, w: 3.54, d: 13.65, capacity: 14, open: true },
];
