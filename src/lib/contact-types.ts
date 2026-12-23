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

export interface DashboardSummary {
  total: number;
  newCount: number;
  inTalksCount: number;
  closedCount: number;
}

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

export function getTodayBangkokISO(): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Bangkok",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(new Date());
}

export function normalizeContactStatus(status: string): ContactStatus {
  if (
    CONTACT_STATUS_OPTIONS.includes(status as ContactStatus)
  ) {
    return status as ContactStatus;
  }
  return "รายการใหม่";
}

export function normalizeContactChannel(channel: string): ContactChannel {
  if (
    CONTACT_CHANNEL_OPTIONS.includes(channel as ContactChannel)
  ) {
    return channel as ContactChannel;
  }
  return "Line";
}

export function toContactDTO(row: {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string;
  channel: string;
  interest: string;
  status: string;
  followUpDate: string;
  note: string;
}): Contact {
  return {
    id: row.id,
    name: row.name,
    company: row.company,
    email: row.email,
    phone: row.phone,
    channel: normalizeContactChannel(row.channel),
    interest: row.interest,
    status: normalizeContactStatus(row.status),
    followUpDate: row.followUpDate,
    note: row.note,
  };
}
