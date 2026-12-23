import { afterEach, describe, expect, it, vi } from "vitest";
import {
  formatThaiShortDate,
  getTodayBangkokISO,
  normalizeContactChannel,
  normalizeContactStatus,
  toContactDTO,
} from "@/lib/contact-types";

describe("contact-types helpers", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  describe("formatThaiShortDate", () => {
    it("formats valid ISO dates into Thai short format", () => {
      expect(formatThaiShortDate("2026-12-23")).toBe("23 ธ.ค. 2026");
      expect(formatThaiShortDate("2026-01-05")).toBe("5 ม.ค. 2026");
    });

    it("returns '-' for empty string", () => {
      expect(formatThaiShortDate("")).toBe("-");
    });

    it("returns original input for invalid format or out-of-range month", () => {
      expect(formatThaiShortDate("23/12/2026")).toBe("23/12/2026");
      expect(formatThaiShortDate("2026-13-01")).toBe("2026-13-01");
      expect(formatThaiShortDate("2026-00-10")).toBe("2026-00-10");
      expect(formatThaiShortDate("invalid-date-val")).toBe("invalid-date-val");
    });
  });

  describe("getTodayBangkokISO", () => {
    it("returns the current date in Asia/Bangkok timezone (UTC+7)", () => {
      vi.useFakeTimers();
      // 2026-12-23 18:00 UTC is 2026-12-24 01:00 in Bangkok
      vi.setSystemTime(new Date("2026-12-23T18:00:00.000Z"));
      expect(getTodayBangkokISO()).toBe("2026-12-24");
    });
  });

  describe("normalizeContactStatus", () => {
    it("keeps valid contact statuses", () => {
      expect(normalizeContactStatus("รายการใหม่")).toBe("รายการใหม่");
      expect(normalizeContactStatus("กำลังคุย")).toBe("กำลังคุย");
      expect(normalizeContactStatus("ปิดงาน")).toBe("ปิดงาน");
    });

    it("falls back to 'รายการใหม่' for unknown statuses", () => {
      expect(normalizeContactStatus("unknown")).toBe("รายการใหม่");
      expect(normalizeContactStatus("")).toBe("รายการใหม่");
    });
  });

  describe("normalizeContactChannel", () => {
    it("keeps valid contact channels", () => {
      expect(normalizeContactChannel("Line")).toBe("Line");
      expect(normalizeContactChannel("Email")).toBe("Email");
      expect(normalizeContactChannel("โทรศัพท์")).toBe("โทรศัพท์");
      expect(normalizeContactChannel("LinkedIn")).toBe("LinkedIn");
    });

    it("falls back to 'Line' for unknown channels", () => {
      expect(normalizeContactChannel("Facebook")).toBe("Line");
      expect(normalizeContactChannel("")).toBe("Line");
    });
  });

  describe("toContactDTO", () => {
    it("maps a database row and normalizes status and channel", () => {
      const dto = toContactDTO({
        id: 10,
        name: "ธนวัฒน์",
        company: "NexCloud",
        email: "t@nexcloud.th",
        phone: "081-234-5678",
        channel: "InvalidChannel",
        interest: "Enterprise",
        status: "InvalidStatus",
        followUpDate: "2026-12-23",
        note: "ทดสอบ",
      });

      expect(dto).toEqual({
        id: 10,
        name: "ธนวัฒน์",
        company: "NexCloud",
        email: "t@nexcloud.th",
        phone: "081-234-5678",
        channel: "Line",
        interest: "Enterprise",
        status: "รายการใหม่",
        followUpDate: "2026-12-23",
        note: "ทดสอบ",
      });
    });
  });
});
