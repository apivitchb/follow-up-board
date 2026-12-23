import { beforeEach, describe, expect, it, vi } from "vitest";

const mockFindMany = vi.fn();

vi.mock("@/lib/prisma", () => ({
  prisma: {
    contact: {
      findMany: mockFindMany,
    },
  },
}));

const { listContactsForUser } = await import("@/lib/contacts");

describe("listContactsForUser", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("queries only contacts owned by the given userId sorted by followUpDate asc then createdAt desc", async () => {
    mockFindMany.mockResolvedValue([
      {
        id: 1,
        name: "ธนวัฒน์ ศิริวัฒน์",
        company: "NexCloud Thailand",
        email: "thanawat@nexcloud.th",
        phone: "081-234-5678",
        channel: "Line",
        interest: "Enterprise",
        status: "รายการใหม่",
        followUpDate: "2026-12-23",
        note: "ส่งใบเสนอราคา",
        userId: "user-1",
      },
      {
        id: 2,
        name: "พิมพ์ชนก วงศ์สุวรรณ",
        company: "FinBridge Labs",
        email: "pimchanok@finbridge.io",
        phone: "082-901-4421",
        channel: "Email",
        interest: "CRM",
        status: "กำลังคุย",
        followUpDate: "2026-12-26",
        note: "ติดตามผล",
        userId: "user-1",
      },
    ]);

    const result = await listContactsForUser("user-1");

    expect(mockFindMany).toHaveBeenCalledWith({
      where: { userId: "user-1" },
      orderBy: [{ followUpDate: "asc" }, { createdAt: "desc" }],
    });
    expect(result).toHaveLength(2);
    expect(result[0]).toEqual({
      id: 1,
      name: "ธนวัฒน์ ศิริวัฒน์",
      company: "NexCloud Thailand",
      email: "thanawat@nexcloud.th",
      phone: "081-234-5678",
      channel: "Line",
      interest: "Enterprise",
      status: "รายการใหม่",
      followUpDate: "2026-12-23",
      note: "ส่งใบเสนอราคา",
    });
    expect(result[1].status).toBe("กำลังคุย");
  });

  it("returns an empty array when the user has no contacts", async () => {
    mockFindMany.mockResolvedValue([]);

    const result = await listContactsForUser("user-empty");

    expect(mockFindMany).toHaveBeenCalledWith({
      where: { userId: "user-empty" },
      orderBy: [{ followUpDate: "asc" }, { createdAt: "desc" }],
    });
    expect(result).toEqual([]);
  });

  it("normalizes unexpected channel and status values from database rows", async () => {
    mockFindMany.mockResolvedValue([
      {
        id: 3,
        name: "กิตติพงษ์ จันทร์เพ็ญ",
        company: "SiamData Corp",
        email: "",
        phone: "089-412-8830",
        channel: "UnknownChannel",
        interest: "",
        status: "UnknownStatus",
        followUpDate: "2026-12-25",
        note: "",
        userId: "user-1",
      },
    ]);

    const result = await listContactsForUser("user-1");

    expect(result[0].channel).toBe("Line");
    expect(result[0].status).toBe("รายการใหม่");
  });
});
