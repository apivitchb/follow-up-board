import { prisma } from "@/lib/prisma";
import { toContactDTO, type Contact } from "@/lib/contact-types";

export async function listContactsForUser(userId: string): Promise<Contact[]> {
  const rows = await prisma.contact.findMany({
    where: {
      userId,
    },
    orderBy: [{ followUpDate: "asc" }, { createdAt: "desc" }],
  });

  return rows.map(toContactDTO);
}
