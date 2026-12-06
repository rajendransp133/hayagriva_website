"use client";
import type { Enquiry } from "@/lib/types";

export default function EnquiryCsv({ rows }: { rows: Enquiry[] }) {
  function download() {
    const cols = ["created_at", "parent_name", "phone", "email", "child_name", "class_applying", "message", "status"] as const;
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csv = [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv" }));
    a.download = `enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  }
  return (
    <button onClick={download} disabled={!rows.length} className="h-10 rounded-[10px] border border-[#d9d0b3] bg-white px-4 font-semibold hover:bg-[#fbf8ee] disabled:opacity-50">
      Download as Excel (CSV)
    </button>
  );
}
