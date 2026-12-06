import SubmitButton from "@/components/admin/SubmitButton";
import { requireAdmin } from "@/lib/admin/auth";
import { setEnquiryStatus } from "../../actions";
import type { Enquiry } from "@/lib/types";
import EnquiryCsv from "@/components/admin/EnquiryCsv";

const STATUS: Record<Enquiry["status"], string> = { new: "New", contacted: "Called back", admitted: "Admitted", closed: "Closed" };

export default async function Enquiries({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status = "all" } = await searchParams;
  const { supabase } = await requireAdmin();
  let q = supabase.from("enquiries").select("*").order("created_at", { ascending: false });
  if (status !== "all") q = q.eq("status", status);
  const { data } = await q;
  const rows = (data ?? []) as Enquiry[];
  return (
    <div className="max-w-[1200px]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-bold">Enquiries</h1>
          <p className="mt-1">Sent from the website forms. Call back, then mark the enquiry.</p>
        </div>
        <EnquiryCsv rows={rows} />
      </div>
      <nav className="mt-6 flex flex-wrap gap-2 text-[14px]" aria-label="Filter">
        {["all", "new", "contacted", "admitted", "closed"].map((s) => (
          <a key={s} href={`?status=${s}`} className={`rounded-full px-3 py-1.5 font-semibold ${status === s ? "bg-ink text-white" : "bg-white border border-[#e4dcc2] hover:bg-[#fbf8ee]"}`}>
            {s === "all" ? "All" : STATUS[s as Enquiry["status"]]}
          </a>
        ))}
      </nav>
      <div className="mt-4 overflow-x-auto rounded-[14px] border border-[#e4dcc2] bg-white">
        {rows.length === 0 ? (
          <p className="px-5 py-8">No enquiries {status === "all" ? "yet" : "with this status"}.</p>
        ) : (
          <table className="w-full min-w-[860px] text-left text-[14px]">
            <thead>
              <tr className="border-b border-[#e4dcc2]">
                {["Received", "Parent", "Phone", "Class", "Child / note", "Status"].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((e) => (
                <tr key={e.id} className="border-b border-[#f2ecd9] align-top last:border-0">
                  <td className="tabular whitespace-nowrap px-4 py-3">{new Date(e.created_at).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}</td>
                  <td className="px-4 py-3 font-semibold">{e.parent_name}{e.email && <span className="block font-normal">{e.email}</span>}</td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <a className="link" href={`tel:${e.phone}`}>{e.phone}</a>
                    <a className="link ml-3" href={`https://wa.me/${e.phone.replace(/\D/g, "").replace(/^(\d{10})$/, "91$1")}`} target="_blank" rel="noopener">WhatsApp</a>
                  </td>
                  <td className="px-4 py-3">{e.class_applying ?? "—"}</td>
                  <td className="max-w-[320px] px-4 py-3">{[e.child_name, e.message].filter(Boolean).join(" · ") || "—"}</td>
                  <td className="px-4 py-3">
                    <form action={async (f: FormData) => { "use server"; await setEnquiryStatus(e.id, String(f.get("status"))); }} className="flex gap-2">
                      <select name="status" defaultValue={e.status} className="h-9 rounded-[8px] border border-[#d9d0b3] bg-white px-2">
                        {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                      </select>
                      <SubmitButton pendingLabel="Saving…" className="h-9 rounded-[8px] bg-teal px-3 font-semibold text-white hover:bg-teal-dark">Set</SubmitButton>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
