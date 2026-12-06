import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { getResource } from "@/lib/admin/resources";
import ResourceForm from "@/components/admin/ResourceForm";
import SubmitButton from "@/components/admin/SubmitButton";
import { deleteItem, saveItem } from "../../../actions";

export default async function Edit({ params }: { params: Promise<{ resource: string; id: string }> }) {
  const { resource, id } = await params;
  const res = getResource(resource);
  if (!res) notFound();
  const { supabase } = await requireAdmin();
  let row: Record<string, unknown> = { published: true, date: new Date().toISOString().slice(0, 10) };
  if (id !== "new") {
    const { data } = await supabase.from(res.table).select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    row = data;
  }
  return (
    <div className="max-w-[820px]">
      <Link href={`/admin/${res.key}`} className="link text-[14px]">{res.title}</Link>
      <h1 className="mt-2 text-[24px] font-bold">{id === "new" ? `New ${res.singular}` : `Edit ${res.singular}`}</h1>
      <ResourceForm fields={res.fields} initial={row} action={saveItem.bind(null, res.key, id)} submitLabel={id === "new" ? `Add ${res.singular}` : "Save changes"} />
      {id !== "new" && (
        <form action={deleteItem.bind(null, res.key, id)} className="mt-10 border-t border-[#e4dcc2] pt-6">
          <p className="text-[14px]">Deleting removes this {res.singular} from the website for good. To hide it for now, untick “Show on website” instead.</p>
          <SubmitButton pendingLabel="Deleting…" className="mt-3 h-10 rounded-[10px] border border-[#b3261e] px-4 font-semibold text-[#b3261e] hover:bg-[#fbeceb]">Delete {res.singular}</SubmitButton>
        </form>
      )}
    </div>
  );
}
