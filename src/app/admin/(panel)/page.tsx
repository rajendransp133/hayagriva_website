import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { RESOURCES } from "@/lib/admin/resources";
import { fmtDate } from "@/lib/format";
import type { Enquiry } from "@/lib/types";
import { getMode } from "@/lib/data";

export default async function Overview() {
  const { supabase } = await requireAdmin();
  const [{ data: fresh, count: newCount }, ...counts] = await Promise.all([
    supabase.from("enquiries").select("*", { count: "exact" }).eq("status", "new").order("created_at", { ascending: false }).limit(5),
    ...RESOURCES.map((r) => supabase.from(r.table).select("id", { count: "exact", head: true })),
  ]);
  const enquiries = (fresh ?? []) as Enquiry[];
  const mode = await getMode();
  return (
    <div className="max-w-[1100px]">
      <h1 className="text-[24px] font-bold">Overview</h1>
      <p className="mt-1">
        {newCount ? <><strong>{newCount}</strong> new {newCount === 1 ? "enquiry is" : "enquiries are"} waiting for a call back.</> : "No enquiries are waiting. Everything is up to date."}
      </p>

      <Link href="/admin/mode" className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[#e4dcc2] bg-white px-5 py-4 hover:bg-[#fbf8ee]">
        <span>Website mode: <strong>{mode.open ? `Admissions open for ${mode.year}` : "School in session (admissions closed)"}</strong></span>
        <span className="link text-[14px]">Change</span>
      </Link>

      <section className="mt-8 rounded-[14px] border border-[#e4dcc2] bg-white">
        <div className="flex items-center justify-between border-b border-[#efe8d2] px-5 py-3">
          <h2 className="font-semibold">Waiting for a call back</h2>
          <Link href="/admin/enquiries" className="link text-[14px]">All enquiries</Link>
        </div>
        {enquiries.length === 0 ? (
          <p className="px-5 py-6 text-[14px]">New enquiries from the website appear here.</p>
        ) : (
          <table className="w-full text-left text-[14px]">
            <tbody>
              {enquiries.map((e) => (
                <tr key={e.id} className="border-b border-[#f2ecd9] last:border-0">
                  <td className="px-5 py-3 font-semibold">{e.parent_name}</td>
                  <td className="px-2 py-3"><a className="link" href={`tel:${e.phone}`}>{e.phone}</a></td>
                  <td className="px-2 py-3">{e.class_applying ?? "—"}</td>
                  <td className="tabular px-5 py-3 text-right">{fmtDate(e.created_at.slice(0, 10))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <h2 className="mt-10 font-semibold">Website content</h2>
      <ul className="mt-3 grid gap-px overflow-hidden rounded-[14px] border border-[#e4dcc2] bg-[#efe8d2] sm:grid-cols-2 lg:grid-cols-3">
        {RESOURCES.map((r, i) => (
          <li key={r.key} className="bg-white">
            <Link href={`/admin/${r.key}`} className="flex items-baseline justify-between gap-3 px-5 py-4 hover:bg-[#fbf8ee]">
              <span className="font-semibold">{r.title}</span>
              <span className="tabular text-[14px]">{counts[i].count ?? 0}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
