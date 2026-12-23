"use client";

import { useMemo, useState } from "react";
import { ContactFormModal } from "@/components/ContactFormModal";
import {
  CONTACT_CHANNEL_OPTIONS,
  CONTACT_STATUS_OPTIONS,
  formatThaiShortDate,
  type Contact,
  type ContactChannel,
  type ContactFormValues,
  type ContactStatus,
} from "@/data/mockContacts";

interface ContactsClientProps {
  initialContacts: Contact[];
}

const STATUS_BADGE_STYLES: Record<ContactStatus, string> = {
  รายการใหม่:
    "bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container",
  กำลังคุย: "bg-warning-container text-on-warning-container",
  ปิดงาน: "bg-success-container text-on-success-container",
};

export function ContactsClient({ initialContacts }: ContactsClientProps) {
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | ContactStatus>(
    "all"
  );
  const [channelFilter, setChannelFilter] = useState<"all" | ContactChannel>(
    "all"
  );

  const [modalMode, setModalMode] = useState<"add" | "edit" | null>(null);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [deletingContact, setDeletingContact] = useState<Contact | null>(null);

  const filteredContacts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return contacts.filter((c) => {
      const matchQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.channel.toLowerCase().includes(q) ||
        c.interest.toLowerCase().includes(q) ||
        c.note.toLowerCase().includes(q);
      const matchStatus = statusFilter === "all" || c.status === statusFilter;
      const matchChannel =
        channelFilter === "all" || c.channel === channelFilter;
      return matchQuery && matchStatus && matchChannel;
    });
  }, [contacts, searchQuery, statusFilter, channelFilter]);

  function openAddModal() {
    setEditingContact(null);
    setModalMode("add");
  }

  function openEditModal(contact: Contact) {
    setEditingContact(contact);
    setModalMode("edit");
  }

  function closeModal() {
    setModalMode(null);
    setEditingContact(null);
  }

  function handleSaveContact(values: ContactFormValues) {
    if (modalMode === "edit" && editingContact) {
      setContacts((prev) =>
        prev.map((c) => (c.id === editingContact.id ? { ...c, ...values } : c))
      );
    } else {
      setContacts((prev) => {
        const nextId =
          prev.length > 0 ? Math.max(...prev.map((c) => c.id)) + 1 : 1;
        return [{ id: nextId, ...values }, ...prev];
      });
    }
    closeModal();
  }

  function handleConfirmDelete() {
    if (!deletingContact) return;
    setContacts((prev) => prev.filter((c) => c.id !== deletingContact.id));
    setDeletingContact(null);
  }

  return (
    <>
      {/* Top Header */}
      <header className="h-16 px-gutter-lg md:px-gutter-xl border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex items-center justify-between gap-gutter-md sticky top-0 z-10">
        <div className="flex items-center gap-gutter-md">
          <h1 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            รายชื่อผู้ติดต่อ
          </h1>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-default bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary transition-opacity duration-[120ms] ease-state-change cursor-pointer"
          >
            <span
              className="material-symbols-outlined text-title-lg"
              aria-hidden="true"
            >
              person_add
            </span>
            <span className="font-label text-label-lg">เพิ่มผู้ติดต่อ</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-gutter-lg md:p-gutter-xl max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        {/* Search & Filter Toolbar */}
        <section
          aria-label="ค้นหาและกรองรายชื่อ"
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant"
        >
          <div className="flex-1 max-w-md">
            <label className="block">
              <span className="sr-only font-label text-label-md">
                ค้นหารายชื่อ
              </span>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined absolute left-3 text-title-lg text-light-on-surface-variant dark:text-dark-on-surface-variant pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ค้นหาชื่อ, บริษัท, อีเมล, สิ่งที่สนใจ, หรือหมายเหตุ..."
                  className="w-full pl-10 pr-gutter-md py-gutter-sm rounded-default bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary font-body text-body-md transition-colors duration-[120ms] ease-state-change"
                />
              </div>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <select
              aria-label="กรองตามสถานะ"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "all" | ContactStatus)
              }
              className="px-gutter-md py-gutter-sm rounded-default bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary font-body text-body-md"
            >
              <option value="all">สถานะ: ทั้งหมด</option>
              {CONTACT_STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            <select
              aria-label="กรองตามช่องทางการติดต่อ"
              value={channelFilter}
              onChange={(e) =>
                setChannelFilter(e.target.value as "all" | ContactChannel)
              }
              className="px-gutter-md py-gutter-sm rounded-default bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary font-body text-body-md"
            >
              <option value="all">ช่องทาง: ทั้งหมด</option>
              {CONTACT_CHANNEL_OPTIONS.map((channel) => (
                <option key={channel} value={channel}>
                  {channel}
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* Result Count */}
        <div className="flex items-center justify-between gap-gutter-md">
          <p className="font-label text-label-md tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
            แสดง {filteredContacts.length} จาก {contacts.length} รายชื่อ
          </p>
        </div>

        {/* Contacts Table */}
        <div className="w-full rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container dark:bg-dark-surface-container border-b border-light-outline-variant dark:border-dark-outline-variant">
              <tr>
                <th
                  scope="col"
                  className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  ชื่อผู้ติดต่อ
                </th>
                <th
                  scope="col"
                  className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  ข้อมูลติดต่อ
                </th>
                <th
                  scope="col"
                  className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  สิ่งที่สนใจ
                </th>
                <th
                  scope="col"
                  className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  สถานะ
                </th>
                <th
                  scope="col"
                  className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap"
                >
                  วันที่ต้อง Follow-up
                </th>
                <th
                  scope="col"
                  className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  หมายเหตุ
                </th>
                <th
                  scope="col"
                  className="px-gutter-lg py-gutter-md text-right font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  จัดการ
                </th>
              </tr>
            </thead>
            {filteredContacts.length > 0 && (
              <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
                {filteredContacts.map((contact) => (
                  <tr
                    key={contact.id}
                    className="hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors duration-[120ms] ease-state-change"
                  >
                    <td className="px-gutter-lg py-gutter-md align-top">
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                          {contact.name}
                        </span>
                        <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {contact.company || "-"}
                        </span>
                      </div>
                    </td>
                    <td className="px-gutter-lg py-gutter-md align-top">
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                          {contact.channel}
                        </span>
                        {contact.email && (
                          <span className="font-label text-label-sm tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {contact.email}
                          </span>
                        )}
                        {contact.phone && (
                          <span className="font-label text-label-sm tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {contact.phone}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-gutter-lg py-gutter-md align-top font-body text-body-md text-light-on-surface dark:text-dark-on-surface max-w-[200px]">
                      {contact.interest || "-"}
                    </td>
                    <td className="px-gutter-lg py-gutter-md align-top">
                      <span
                        className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-full font-label text-label-md whitespace-nowrap ${STATUS_BADGE_STYLES[contact.status]}`}
                      >
                        {contact.status}
                      </span>
                    </td>
                    <td className="px-gutter-lg py-gutter-md align-top font-label text-label-sm tabular-nums text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                      {formatThaiShortDate(contact.followUpDate)}
                    </td>
                    <td className="px-gutter-lg py-gutter-md align-top font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-xs">
                      {contact.note || "-"}
                    </td>
                    <td className="px-gutter-lg py-gutter-md align-top text-right">
                      <div className="inline-flex items-center justify-end gap-gutter-xs">
                        <button
                          type="button"
                          onClick={() => openEditModal(contact)}
                          aria-label={`แก้ไข ${contact.name}`}
                          title="แก้ไข"
                          className="inline-flex items-center justify-center p-gutter-sm rounded-default text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-[120ms] ease-state-change cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-title-lg">
                            edit
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingContact(contact)}
                          aria-label={`ลบ ${contact.name}`}
                          title="ลบรายการ"
                          className="inline-flex items-center justify-center p-gutter-sm rounded-default text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-error-container dark:hover:bg-dark-error-container hover:text-light-on-error-container dark:hover:text-dark-on-error-container transition-colors duration-[120ms] ease-state-change cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-title-lg">
                            delete
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            )}
          </table>

          {/* Empty State */}
          {filteredContacts.length === 0 && (
            <div className="p-section text-center flex flex-col items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-headline-lg text-light-on-surface-variant dark:text-dark-on-surface-variant"
                aria-hidden="true"
              >
                search_off
              </span>
              <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                ไม่พบรายชื่อที่ตรงกับเงื่อนไข
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                ลองเปลี่ยนคำค้นหาหรือล้างตัวกรองเพื่อดูรายชื่อทั้งหมด
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Add / Edit Contact Modal */}
      {modalMode && (
        <ContactFormModal
          key={editingContact ? `edit-${editingContact.id}` : "add"}
          mode={modalMode}
          initialContact={editingContact}
          onClose={closeModal}
          onSubmit={handleSaveContact}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deletingContact && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-gutter-md"
        >
          <div className="w-full max-w-md rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2
                id="delete-modal-title"
                className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface"
              >
                ยืนยันการลบผู้ติดต่อ
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                คุณต้องการลบรายชื่อ{" "}
                <span className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {deletingContact.name}
                </span>{" "}
                ออกจากรายการใช่หรือไม่?
              </p>
            </div>
            <div className="flex items-center justify-end gap-gutter-sm pt-gutter-sm">
              <button
                type="button"
                onClick={() => setDeletingContact(null)}
                className="inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-default bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest transition-colors duration-[120ms] ease-state-change cursor-pointer"
              >
                <span className="font-label text-label-lg">ยกเลิก</span>
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-default bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container hover:opacity-90 transition-opacity duration-[120ms] ease-state-change cursor-pointer"
              >
                <span className="font-label text-label-lg">ลบรายการ</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
