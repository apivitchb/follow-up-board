"use client";

import { useState, type FormEvent } from "react";
import {
  CONTACT_CHANNEL_OPTIONS,
  CONTACT_STATUS_OPTIONS,
  type Contact,
  type ContactChannel,
  type ContactFormValues,
  type ContactStatus,
} from "@/lib/contact-types";

interface ContactFormModalProps {
  mode: "add" | "edit";
  initialContact?: Contact | null;
  defaultDate: string;
  isSaving?: boolean;
  errorMessage?: string | null;
  onClose: () => void;
  onSubmit: (values: ContactFormValues) => Promise<void> | void;
}

export function ContactFormModal({
  mode,
  initialContact,
  defaultDate,
  isSaving = false,
  errorMessage = null,
  onClose,
  onSubmit,
}: ContactFormModalProps) {
  const [form, setForm] = useState<ContactFormValues>(() =>
    mode === "edit" && initialContact
      ? {
          name: initialContact.name,
          company: initialContact.company,
          email: initialContact.email,
          phone: initialContact.phone,
          channel: initialContact.channel,
          interest: initialContact.interest,
          status: initialContact.status,
          followUpDate: initialContact.followUpDate,
          note: initialContact.note,
        }
      : {
          name: "",
          company: "",
          email: "",
          phone: "",
          channel: "Line",
          interest: "",
          status: "รายการใหม่",
          followUpDate: defaultDate,
          note: "",
        }
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name.trim() || isSaving) return;
    await onSubmit({
      ...form,
      name: form.name.trim(),
      company: form.company.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      interest: form.interest.trim(),
      note: form.note.trim(),
    });
  }

  const inputClassName =
    "w-full px-gutter-md py-gutter-sm rounded-default bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary font-body text-body-md transition-colors duration-[120ms] ease-state-change";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-gutter-md overflow-y-auto"
    >
      <div className="w-full max-w-2xl rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg md:p-gutter-xl my-auto flex flex-col gap-gutter-lg">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
          <div className="flex flex-col gap-gutter-xs">
            <h2
              id="contact-modal-title"
              className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
            >
              {mode === "add" ? "เพิ่มผู้ติดต่อใหม่" : "แก้ไขข้อมูลผู้ติดต่อ"}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              กรอกข้อมูลผู้ติดต่อ ช่องทาง สถานะ และวันที่ต้อง Follow-up
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            aria-label="ปิดหน้าต่าง"
            className="inline-flex items-center justify-center p-gutter-sm rounded-default text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high hover:text-light-on-surface dark:hover:text-dark-on-surface disabled:opacity-50 transition-colors duration-[120ms] ease-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg">
              close
            </span>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          {errorMessage && (
            <div
              role="alert"
              className="p-gutter-md rounded-default bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container flex items-center gap-gutter-sm font-body text-body-md"
            >
              <span
                className="material-symbols-outlined text-title-lg shrink-0"
                aria-hidden="true"
              >
                error
              </span>
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Name & Company */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                ชื่อ{" "}
                <span className="text-light-error dark:text-dark-error">*</span>
              </span>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="เช่น ธนวัฒน์ ศิริวัฒน์"
                className={inputClassName}
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                บริษัท
              </span>
              <input
                type="text"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="เช่น NexCloud Thailand"
                className={inputClassName}
              />
            </label>
          </div>

          {/* Email & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                อีเมล
              </span>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@company.com"
                className={`${inputClassName} tabular-nums`}
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                เบอร์โทรศัพท์
              </span>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="081-234-5678"
                className={`${inputClassName} tabular-nums`}
              />
            </label>
          </div>

          {/* Channel & Interest */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                ช่องทางการติดต่อ
              </span>
              <select
                value={form.channel}
                onChange={(e) =>
                  setForm({
                    ...form,
                    channel: e.target.value as ContactChannel,
                  })
                }
                className={inputClassName}
              >
                {CONTACT_CHANNEL_OPTIONS.map((ch) => (
                  <option key={ch} value={ch}>
                    {ch}
                  </option>
                ))}
              </select>
            </label>

            <label className="sm:col-span-2 flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                สิ่งที่สนใจ
              </span>
              <input
                type="text"
                value={form.interest}
                onChange={(e) => setForm({ ...form, interest: e.target.value })}
                placeholder="เช่น แพ็กเกจ Enterprise หรือระบบ CRM"
                className={inputClassName}
              />
            </label>
          </div>

          {/* Status & Follow-up Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                สถานะ
              </span>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({
                    ...form,
                    status: e.target.value as ContactStatus,
                  })
                }
                className={inputClassName}
              >
                {CONTACT_STATUS_OPTIONS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                วันที่ต้อง Follow-up
              </span>
              <input
                type="date"
                required
                value={form.followUpDate}
                onChange={(e) =>
                  setForm({ ...form, followUpDate: e.target.value })
                }
                className={`${inputClassName} tabular-nums`}
              />
            </label>
          </div>

          {/* Note */}
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              หมายเหตุ
            </span>
            <textarea
              rows={3}
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              placeholder="บันทึกรายละเอียดการพูดคุยหรือสิ่งที่ต้องเตรียม..."
              className={inputClassName}
            />
          </label>

          {/* Actions */}
          <div className="flex items-center justify-end gap-gutter-sm pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-default bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest disabled:opacity-50 transition-colors duration-[120ms] ease-state-change cursor-pointer"
            >
              <span className="font-label text-label-lg">ยกเลิก</span>
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-default bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary transition-opacity duration-[120ms] ease-state-change cursor-pointer"
            >
              <span className="font-label text-label-lg">
                {isSaving ? "กำลังบันทึก..." : "บันทึกข้อมูล"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
