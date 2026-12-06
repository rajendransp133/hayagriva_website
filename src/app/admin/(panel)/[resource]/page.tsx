import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { getResource } from "@/lib/admin/resources";
import { fmtDate } from "@/lib/format";

function cell(v: unknown, name: string) {
  if (typeof v === "boolean") return v ? (name === "published" ? "Shown" : "Yes") : name === "published" ? "Hidden" : "—";
  if (v === null || v === undefined || v === "") return "—";
  if (name === "date") return fmtDate(String(v));
  return String(v);
}

export default async function List({ params, searchParams }: { params: Promise<{ resource: string }>; searchParams: Promise<Record<string, string>> }) {
  const res = getResource((await params).resource);
  if (!res) notFound();
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from(res.table).select("*").order(res.order.column, { ascending: res.order.ascending });
  const rows = (data ?? []) as Record<string, unknown>[];
  const labels = Object.fromEntries(res.fields.map((f) => [f.name, f.label]));
  return (
    <div className="max-w-[1100px]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-bold">{res.title}</h1>
          <p className="mt-1 max-w-[70ch]">{res.intro}</p>
        </div>
        <Link href={`/admin/${res.key}/new`} className="inline-flex h-10 items-center rounded-[10px] bg-teal px-4 font-semibold text-white hover:bg-teal-dark">Add {res.singular}</Link>
      </div>
      {(sp.saved || sp.deleted) && (
        <p role="status" className="mt-5 rounded-[10px] bg-[#e5f2ea] px-4 py-3 text-[14px] font-semibold text-[#1d5b38]">
          {sp.saved ? "Saved. The website is updated." : "Deleted."}
        </p>
      )}
      {error && <p className="mt-5 text-[#b3261e]">{error.message}</p>}
      <div className="mt-6 overflow-x-auto rounded-[14px] border border-[#e4dcc2] bg-white">
        {rows.length === 0 ? (
          <p className="px-5 py-8">Nothing here yet. <Link className="link" href={`/admin/${res.key}/new`}>Add the first {res.singular}</Link>.</p>
        ) : (
          <table className="w-full text-left text-[14px]">
            <thead>
              <tr className="border-b border-[#e4dcc2]">
                {res.list.map((c) => <th key={c} className="px-5 py-3 font-semibold">{labels[c] ?? c}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={String(r.id)} className="border-b border-[#f2ecd9] last:border-0 hover:bg-[#fbf8ee]">
                  {res.list.map((c, i) => (
                    <td key={c} className={`px-5 py-3 ${c === "published" && r[c] === false ? "text-[#8a8170]" : ""}`}>
                      {i === 0 ? <Link className="font-semibold hover:underline" href={`/admin/${res.key}/${r.id}`}>{cell(r[c], c)}</Link> : cell(r[c], c)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
