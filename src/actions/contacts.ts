"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  normalizeContactChannel,
  normalizeContactStatus,
  toContactDTO,
  type Contact,
  type ContactFormValues,
} from "@/lib/contact-types";

type ActionResult<T = void> =
  | { ok: true; data: T }
  | { ok: false; error: string };

async function getAuthenticatedUserId(): Promise<string | null> {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  return session?.user?.id ?? null;
}

function sanitizeContactInput(values: ContactFormValues) {
  return {
    name: values.name.trim(),
    company: values.company.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    channel: normalizeContactChannel(values.channel),
    interest: values.interest.trim(),
    status: normalizeContactStatus(values.status),
    followUpDate: values.followUpDate.trim(),
    note: values.note.trim(),
  };
}

export async function createContactAction(
  values: ContactFormValues
): Promise<ActionResult<Contact>> {
  const userId = await getAuthenticatedUserId();
  if (!userId) {
    return { ok: false, error: "กรุณาเข้าสู่ระบบก่อนทำรายการ" };
  }

  const data = sanitizeContactInput(values);
  if (!data.name) {
    return { ok: false, error: "กรุณาระบุชื่อผู้ติดต่อ" };
  }
  if (!data.followUpDate) {
    return { ok: false, error: "กรุณาระบุวันที่ต้อง Follow-up" };
  }

  const created = await prisma.contact.create({
    data: {
      ...data,
      userId,
    },
  });

  revalidatePath("/contacts");
  revalidatePath("/dashboard");

  return { ok: true, data: toContactDTO(created) };
}

export async function updateContactAction(
  id: number,
  values: ContactFormValues
): Promise<ActionResult<Contact>> {
  const userId = await getAuthenticatedUserId();
  if (!userId) {
    return { ok: false, error: "กรุณาเข้าสู่ระบบก่อนทำรายการ" };
  }

  const existing = await prisma.contact.findFirst({
    where: { id, userId },
  });

  if (!existing) {
    return { ok: false, error: "ไม่พบรายชื่อผู้ติดต่อหรือคุณไม่มีสิทธิ์แก้ไข" };
  }

  const data = sanitizeContactInput(values);
  if (!data.name) {
    return { ok: false, error: "กรุณาระบุชื่อผู้ติดต่อ" };
  }
  if (!data.followUpDate) {
    return { ok: false, error: "กรุณาระบุวันที่ต้อง Follow-up" };
  }

  const updated = await prisma.contact.update({
    where: { id: existing.id },
    data,
  });

  revalidatePath("/contacts");
  revalidatePath("/dashboard");

  return { ok: true, data: toContactDTO(updated) };
}

export async function deleteContactAction(
  id: number
): Promise<ActionResult<{ id: number }>> {
  const userId = await getAuthenticatedUserId();
  if (!userId) {
    return { ok: false, error: "กรุณาเข้าสู่ระบบก่อนทำรายการ" };
  }

  const deleted = await prisma.contact.deleteMany({
    where: { id, userId },
  });

  if (deleted.count === 0) {
    return { ok: false, error: "ไม่พบรายชื่อผู้ติดต่อหรือคุณไม่มีสิทธิ์ลบ" };
  }

  revalidatePath("/contacts");
  revalidatePath("/dashboard");

  return { ok: true, data: { id } };
}

export async function markContactDoneAction(
  id: number
): Promise<ActionResult<{ id: number }>> {
  const userId = await getAuthenticatedUserId();
  if (!userId) {
    return { ok: false, error: "กรุณาเข้าสู่ระบบก่อนทำรายการ" };
  }

  const updated = await prisma.contact.updateMany({
    where: { id, userId },
    data: { status: "ปิดงาน" },
  });

  if (updated.count === 0) {
    return { ok: false, error: "ไม่พบรายชื่อผู้ติดต่อหรือคุณไม่มีสิทธิ์แก้ไข" };
  }

  revalidatePath("/dashboard");
  revalidatePath("/contacts");

  return { ok: true, data: { id } };
}
