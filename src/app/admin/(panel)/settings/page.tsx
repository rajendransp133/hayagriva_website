import { requireAdmin } from "@/lib/admin/auth";
import { SETTINGS_FIELDS } from "@/lib/admin/resources";
import { seedSettings } from "@/lib/seed-data";
import ResourceForm from "@/components/admin/ResourceForm";
import { saveSettings } from "../../actions";

export default async function Settings({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("settings").select("*").eq("id", 1).maybeSingle();
  const sp = await searchParams;
  return (
    <div className="max-w-[820px]">
      <h1 className="text-[24px] font-bold">Contact & messages</h1>
      <p className="mt-1">Phone, addresses and the texts on the home and About pages.</p>
      {sp.saved && <p role="status" className="mt-5 rounded-[10px] bg-[#e5f2ea] px-4 py-3 text-[14px] font-semibold text-[#1d5b38]">Saved. The website is updated.</p>}
      <ResourceForm fields={SETTINGS_FIELDS} initial={{ ...seedSettings, ...(data ?? {}) }} action={saveSettings} submitLabel="Save" />
    </div>
  );
}
