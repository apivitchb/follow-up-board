import type { Metadata } from "next";
import { DashboardClient } from "@/components/DashboardClient";
import {
  INITIAL_DASHBOARD_SUMMARY,
  INITIAL_TODAY_FOLLOWUPS,
  TODAY_DATE_LABEL,
} from "@/data/mockDashboard";

export const metadata: Metadata = {
  title: "แดชบอร์ด — Follow-up Board",
  description: "สรุปจำนวนผู้ติดต่อตามสถานะและรายการที่ต้องติดตามวันนี้",
};

export default function DashboardPage() {
  return (
    <DashboardClient
      initialSummary={INITIAL_DASHBOARD_SUMMARY}
      initialFollowUps={INITIAL_TODAY_FOLLOWUPS}
      todayDateLabel={TODAY_DATE_LABEL}
    />
  );
}
