export type ContactStatus = "รายการใหม่" | "กำลังคุย" | "ปิดงาน";

export type ContactChannel = "Line" | "Email" | "โทรศัพท์" | "LinkedIn";

export interface Contact {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string;
  channel: ContactChannel;
  interest: string;
  status: ContactStatus;
  followUpDate: string; // YYYY-MM-DD
  note: string;
}

export type ContactFormValues = Omit<Contact, "id">;

export const CONTACT_STATUS_OPTIONS: ContactStatus[] = [
  "รายการใหม่",
  "กำลังคุย",
  "ปิดงาน",
];

export const CONTACT_CHANNEL_OPTIONS: ContactChannel[] = [
  "Line",
  "Email",
  "โทรศัพท์",
  "LinkedIn",
];

const THAI_MONTHS_SHORT = [
  "ม.ค.",
  "ก.พ.",
  "มี.ค.",
  "เม.ย.",
  "พ.ค.",
  "มิ.ย.",
  "ก.ค.",
  "ส.ค.",
  "ก.ย.",
  "ต.ค.",
  "พ.ย.",
  "ธ.ค.",
];

export function formatThaiShortDate(isoDate: string): string {
  if (!isoDate) return "-";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const year = Number(parts[0]);
  const monthIndex = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  if (
    Number.isNaN(year) ||
    Number.isNaN(monthIndex) ||
    Number.isNaN(day) ||
    monthIndex < 0 ||
    monthIndex > 11
  ) {
    return isoDate;
  }
  return `${day} ${THAI_MONTHS_SHORT[monthIndex]} ${year}`;
}

export const INITIAL_CONTACTS: Contact[] = [
  {
    id: 1,
    name: "ธนวัฒน์ ศิริวัฒน์",
    company: "NexCloud Thailand",
    email: "thanawat@nexcloud.th",
    phone: "081-234-5678",
    channel: "Line",
    interest: "แพ็กเกจ Enterprise & API Integration",
    status: "รายการใหม่",
    followUpDate: "2026-12-23",
    note: "ส่งใบเสนอราคาแพ็กเกจ Enterprise และนัดคุยรายละเอียด API",
  },
  {
    id: 2,
    name: "พิมพ์ชนก วงศ์สุวรรณ",
    company: "FinBridge Labs",
    email: "pimchanok@finbridge.io",
    phone: "082-901-4421",
    channel: "Email",
    interest: "ระบบ CRM สำหรับทีมขาย 20 ที่นั่ง",
    status: "กำลังคุย",
    followUpDate: "2026-12-23",
    note: "ติดตามผลอนุมัติงบประมาณ Q1 จากทีมจัดซื้อ",
  },
  {
    id: 3,
    name: "กิตติพงษ์ จันทร์เพ็ญ",
    company: "SiamData Corp",
    email: "kittipong@siamdata.co.th",
    phone: "089-412-8830",
    channel: "โทรศัพท์",
    interest: "Dashboard & Analytics Module",
    status: "รายการใหม่",
    followUpDate: "2026-12-23",
    note: "เดโมระบบ Dashboard รอบสองให้ทีมวิศวกรเวลา 14:00 น.",
  },
  {
    id: 4,
    name: "วิภาดา สุขสันต์",
    company: "Vertex Logistics",
    email: "wipada.s@vertexlog.com",
    phone: "086-553-1190",
    channel: "LinkedIn",
    interest: "แพ็กเกจ Pro รายปี",
    status: "กำลังคุย",
    followUpDate: "2026-12-26",
    note: "ต่อรองเงื่อนไข SLA และระยะเวลาเชื่อมต่อระบบ",
  },
  {
    id: 5,
    name: "ณัฐพล อินทรีย์",
    company: "KasetTech Co.",
    email: "nattapon@kasettech.th",
    phone: "084-321-7765",
    channel: "Line",
    interest: "Onboarding & Team Workspace",
    status: "รายการใหม่",
    followUpDate: "2026-12-28",
    note: "ส่งเอกสารคู่มือ Onboarding ให้ทีมปฏิบัติการ",
  },
  {
    id: 6,
    name: "ชญานิษฐ์ รัตนากร",
    company: "Aurora Retail",
    email: "chayanit@auroraretail.th",
    phone: "085-667-3312",
    channel: "Email",
    interest: "Multi-branch Follow-up Board",
    status: "กำลังคุย",
    followUpDate: "2026-12-30",
    note: "รอทีมกฎหมายตรวจสอบร่างสัญญา NDA",
  },
  {
    id: 7,
    name: "ภาคภูมิ เตชะไพบูลย์",
    company: "Pulse Health",
    email: "pakpoom@pulsehealth.co",
    phone: "081-775-2901",
    channel: "โทรศัพท์",
    interest: "แพ็กเกจ Enterprise 50 ที่นั่ง",
    status: "ปิดงาน",
    followUpDate: "2026-12-18",
    note: "ลงนามสัญญาเรียบร้อย นัดส่งมอบบัญชีผู้ใช้สัปดาห์หน้า",
  },
  {
    id: 8,
    name: "อรปรียา มงคลชัย",
    company: "BlueOrbit Studio",
    email: "onpreeya@blueorbit.co",
    phone: "083-889-0045",
    channel: "Email",
    interest: "แพ็กเกจ Starter รายปี",
    status: "ปิดงาน",
    followUpDate: "2026-12-15",
    note: "ชำระค่าบริการรายปีแล้ว",
  },
];
