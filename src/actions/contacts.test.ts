import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ContactFormValues } from "@/lib/contact-types";

const mockRevalidatePath = vi.fn();
const mockHeaders = vi.fn();
const mockGetSession = vi.fn();

const mockPrismaContact = {
  create: vi.fn(),
  findFirst: vi.fn(),
  update: vi.fn(),
  deleteMany: vi.fn(),
  updateMany: vi.fn(),
};

vi.mock("next/cache", () => ({
  revalidatePath: mockRevalidatePath,
}));

vi.mock("next/headers", () => ({
  headers: mockHeaders,
}));

vi.mock("@/lib/auth", () => ({
  auth: {
    api: {
      getSession: mockGetSession,
    },
  },
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    contact: mockPrismaContact,
  },
}));

const {
  createContactAction,
  updateContactAction,
  deleteContactAction,
  markContactDoneAction,
} = await import("@/actions/contacts");

const baseFormValues: ContactFormValues = {
  name: "  ธนวัฒน์ ศิริวัฒน์  ",
  company: "  NexCloud Thailand  ",
  email: "  thanawat@nexcloud.th  ",
  phone: "  081-234-5678  ",
  channel: "Email",
  interest: "  Enterprise  ",
  status: "กำลังคุย",
  followUpDate: "2026-12-23",
  note: "  ส่งใบเสนอราคา  ",
};

const baseDbRow = {
  id: 1,
  name: "ธนวัฒน์ ศิริวัฒน์",
  company: "NexCloud Thailand",
  email: "thanawat@nexcloud.th",
  phone: "081-234-5678",
  channel: "Email",
  interest: "Enterprise",
  status: "กำลังคุย",
  followUpDate: "2026-12-23",
  note: "ส่งใบเสนอราคา",
  userId: "user-1",
};

describe("contacts server actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockHeaders.mockResolvedValue(new Headers());
    mockGetSession.mockResolvedValue({ user: { id: "user-1" } });
  });

  describe("createContactAction", () => {
    it("returns error when user is not authenticated", async () => {
      mockGetSession.mockResolvedValue(null);

      const result = await createContactAction(baseFormValues);

      expect(result).toEqual({
        ok: false,
        error: "กรุณาเข้าสู่ระบบก่อนทำรายการ",
      });
      expect(mockPrismaContact.create).not.toHaveBeenCalled();
    });

    it("returns error when name is empty after trimming", async () => {
      const result = await createContactAction({
        ...baseFormValues,
        name: "   ",
      });

      expect(result).toEqual({
        ok: false,
        error: "กรุณาระบุชื่อผู้ติดต่อ",
      });
      expect(mockPrismaContact.create).not.toHaveBeenCalled();
    });

    it("returns error when followUpDate is empty", async () => {
      const result = await createContactAction({
        ...baseFormValues,
        followUpDate: "   ",
      });

      expect(result).toEqual({
        ok: false,
        error: "กรุณาระบุวันที่ต้อง Follow-up",
      });
      expect(mockPrismaContact.create).not.toHaveBeenCalled();
    });

    it("creates a contact bound to current userId, trims inputs, and revalidates paths", async () => {
      mockPrismaContact.create.mockResolvedValue(baseDbRow);

      const result = await createContactAction(baseFormValues);

      expect(mockPrismaContact.create).toHaveBeenCalledWith({
        data: {
          name: "ธนวัฒน์ ศิริวัฒน์",
          company: "NexCloud Thailand",
          email: "thanawat@nexcloud.th",
          phone: "081-234-5678",
          channel: "Email",
          interest: "Enterprise",
          status: "กำลังคุย",
          followUpDate: "2026-12-23",
          note: "ส่งใบเสนอราคา",
          userId: "user-1",
        },
      });
      expect(mockRevalidatePath).toHaveBeenCalledWith("/contacts");
      expect(mockRevalidatePath).toHaveBeenCalledWith("/dashboard");
      expect(result).toEqual({
        ok: true,
        data: {
          id: 1,
          name: "ธนวัฒน์ ศิริวัฒน์",
          company: "NexCloud Thailand",
          email: "thanawat@nexcloud.th",
          phone: "081-234-5678",
          channel: "Email",
          interest: "Enterprise",
          status: "กำลังคุย",
          followUpDate: "2026-12-23",
          note: "ส่งใบเสนอราคา",
        },
      });
    });
  });

  describe("updateContactAction", () => {
    it("returns error when user is not authenticated", async () => {
      mockGetSession.mockResolvedValue(null);

      const result = await updateContactAction(1, baseFormValues);

      expect(result).toEqual({
        ok: false,
        error: "กรุณาเข้าสู่ระบบก่อนทำรายการ",
      });
      expect(mockPrismaContact.findFirst).not.toHaveBeenCalled();
    });

    it("returns error when contact is not found or owned by another user", async () => {
      mockPrismaContact.findFirst.mockResolvedValue(null);

      const result = await updateContactAction(99, baseFormValues);

      expect(mockPrismaContact.findFirst).toHaveBeenCalledWith({
        where: { id: 99, userId: "user-1" },
      });
      expect(result).toEqual({
        ok: false,
        error: "ไม่พบรายชื่อผู้ติดต่อหรือคุณไม่มีสิทธิ์แก้ไข",
      });
      expect(mockPrismaContact.update).not.toHaveBeenCalled();
    });

    it("updates contact owned by current user and revalidates paths", async () => {
      mockPrismaContact.findFirst.mockResolvedValue(baseDbRow);
      mockPrismaContact.update.mockResolvedValue({
        ...baseDbRow,
        status: "ปิดงาน",
      });

      const result = await updateContactAction(1, {
        ...baseFormValues,
        status: "ปิดงาน",
      });

      expect(mockPrismaContact.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: {
          name: "ธนวัฒน์ ศิริวัฒน์",
          company: "NexCloud Thailand",
          email: "thanawat@nexcloud.th",
          phone: "081-234-5678",
          channel: "Email",
          interest: "Enterprise",
          status: "ปิดงาน",
          followUpDate: "2026-12-23",
          note: "ส่งใบเสนอราคา",
        },
      });
      expect(mockRevalidatePath).toHaveBeenCalledWith("/contacts");
      expect(mockRevalidatePath).toHaveBeenCalledWith("/dashboard");
      expect(result.ok).toBe(true);
      if (result.ok) {
        expect(result.data.status).toBe("ปิดงาน");
      }
    });
  });

  describe("deleteContactAction", () => {
    it("returns error when user is not authenticated", async () => {
      mockGetSession.mockResolvedValue(null);

      const result = await deleteContactAction(1);

      expect(result).toEqual({
        ok: false,
        error: "กรุณาเข้าสู่ระบบก่อนทำรายการ",
      });
      expect(mockPrismaContact.deleteMany).not.toHaveBeenCalled();
    });

    it("returns error when no contact matched id + userId", async () => {
      mockPrismaContact.deleteMany.mockResolvedValue({ count: 0 });

      const result = await deleteContactAction(99);

      expect(mockPrismaContact.deleteMany).toHaveBeenCalledWith({
        where: { id: 99, userId: "user-1" },
      });
      expect(result).toEqual({
        ok: false,
        error: "ไม่พบรายชื่อผู้ติดต่อหรือคุณไม่มีสิทธิ์ลบ",
      });
      expect(mockRevalidatePath).not.toHaveBeenCalled();
    });

    it("deletes contact owned by current user and revalidates paths", async () => {
      mockPrismaContact.deleteMany.mockResolvedValue({ count: 1 });

      const result = await deleteContactAction(1);

      expect(mockPrismaContact.deleteMany).toHaveBeenCalledWith({
        where: { id: 1, userId: "user-1" },
      });
      expect(mockRevalidatePath).toHaveBeenCalledWith("/contacts");
      expect(mockRevalidatePath).toHaveBeenCalledWith("/dashboard");
      expect(result).toEqual({ ok: true, data: { id: 1 } });
    });
  });

  describe("markContactDoneAction", () => {
    it("returns error when user is not authenticated", async () => {
      mockGetSession.mockResolvedValue(null);

      const result = await markContactDoneAction(1);

      expect(result).toEqual({
        ok: false,
        error: "กรุณาเข้าสู่ระบบก่อนทำรายการ",
      });
      expect(mockPrismaContact.updateMany).not.toHaveBeenCalled();
    });

    it("returns error when no contact matched id + userId", async () => {
      mockPrismaContact.updateMany.mockResolvedValue({ count: 0 });

      const result = await markContactDoneAction(99);

      expect(mockPrismaContact.updateMany).toHaveBeenCalledWith({
        where: { id: 99, userId: "user-1" },
        data: { status: "ปิดงาน" },
      });
      expect(result).toEqual({
        ok: false,
        error: "ไม่พบรายชื่อผู้ติดต่อหรือคุณไม่มีสิทธิ์แก้ไข",
      });
      expect(mockRevalidatePath).not.toHaveBeenCalled();
    });

    it("marks contact as 'ปิดงาน' for current user and revalidates paths", async () => {
      mockPrismaContact.updateMany.mockResolvedValue({ count: 1 });

      const result = await markContactDoneAction(1);

      expect(mockPrismaContact.updateMany).toHaveBeenCalledWith({
        where: { id: 1, userId: "user-1" },
        data: { status: "ปิดงาน" },
      });
      expect(mockRevalidatePath).toHaveBeenCalledWith("/dashboard");
      expect(mockRevalidatePath).toHaveBeenCalledWith("/contacts");
      expect(result).toEqual({ ok: true, data: { id: 1 } });
    });
  });
});
