import type { Metadata } from "next";
import { ContactsClient } from "@/components/ContactsClient";
import { INITIAL_CONTACTS } from "@/data/mockContacts";

export const metadata: Metadata = {
  title: "รายชื่อผู้ติดต่อ — Follow-up Board",
  description: "จัดการรายชื่อผู้ติดต่อ สถานะ และวันติดตามสำหรับ Follow-up Board",
};

export default function ContactsPage() {
  return <ContactsClient initialContacts={INITIAL_CONTACTS} />;
}
