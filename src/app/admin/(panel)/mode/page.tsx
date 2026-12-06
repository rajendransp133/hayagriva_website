import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { seedSettings } from "@/lib/seed-data";
import { modeFrom } from "@/lib/mode";
import ModeForm from "@/components/admin/ModeForm";

export default async function WebsiteMode({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("settings").select("*").eq("id", 1).maybeSingle();
  const mode = modeFrom({ ...seedSettings, ...Object.fromEntries(Object.entries(data ?? {}).filter(([, v]) => v !== null && v !== "")) });
  const sp = await searchParams;
  return (
    <div className="max-w-[820px]">
      <h1 className="text-[24px] font-bold">Website mode</h1>
      <p className="mt-1">
        Now showing: <strong>{mode.open ? `Admissions open for ${mode.year}` : "School in session (admissions closed)"}</strong>.{" "}
        <Link href="/" target="_blank" className="link">View the website</Link>
      </p>
      {sp.saved && <p role="status" className="mt-5 rounded-[10px] bg-[#e5f2ea] px-4 py-3 text-[14px] font-semibold text-[#1d5b38]">Saved. Every page of the website now uses this mode.</p>}
      <ModeForm open={mode.open} year={mode.year} />
      <div className="mt-10 rounded-[14px] border border-[#e4dcc2] bg-white p-5 text-[14px] leading-relaxed">
        <h2 className="text-[16px] font-bold">When you switch, also check</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li><Link className="link" href="/admin/popups">Home popup</Link>: hide or update the admissions popup.</li>
          <li><Link className="link" href="/admin/banners">Admission posters</Link>: upload the new year’s poster when admissions open again.</li>
          <li><Link className="link" href="/admin/notices">Notices</Link>: the “Admissions open” notice in the scrolling ticker.</li>
        </ul>
      </div>
    </div>
  );
}
