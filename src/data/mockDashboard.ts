export type FollowUpStatus = "follow_up" | "waiting_reply" | "done";

export interface DashboardContact {
  id: number;
  name: string;
  company: string;
  channel: string;
  status: FollowUpStatus;
  statusLabel: string;
  note: string;
}

export interface DashboardSummary {
  total: number;
  followUp: number;
  waitingReply: number;
  done: number;
}

export const TODAY_DATE_LABEL = "23 ธ.ค. 2026";

export const INITIAL_DASHBOARD_SUMMARY: DashboardSummary = {
  total: 8,
  followUp: 3,
  waitingReply: 2,
  done: 2,
};

export const INITIAL_TODAY_FOLLOWUPS: DashboardContact[] = [
  {
    id: 1,
    name: "ธนวัฒน์ ศิริวัฒน์",
    company: "NexCloud Thailand",
    channel: "Line: @thanawat.dev",
    status: "follow_up",
    statusLabel: "ต้องติดตาม",
    note: "ส่งใบเสนอราคาแพ็กเกจ Enterprise และนัดคุยรายละเอียด API",
  },
  {
    id: 2,
    name: "พิมพ์ชนก วงศ์สุวรรณ",
    company: "FinBridge Labs",
    channel: "pimchanok@finbridge.io",
    status: "waiting_reply",
    statusLabel: "รอตอบกลับ",
    note: "ติดตามผลอนุมัติงบประมาณ Q1 จากทีมจัดซื้อ",
  },
  {
    id: 3,
    name: "กิตติพงษ์ จันทร์เพ็ญ",
    company: "SiamData Corp",
    channel: "089-412-8830",
    status: "follow_up",
    statusLabel: "ต้องติดตาม",
    note: "เดโมระบบ Dashboard รอบสองให้ทีมวิศวกรเวลา 14:00 น.",
  },
];
