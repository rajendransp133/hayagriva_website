"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { getResource, SETTINGS_FIELDS, type Field } from "@/lib/admin/resources";
import { createSessionClient } from "@/lib/supabase/server";
import { normaliseYear } from "@/lib/mode";
import { IMAGE_SLOTS } from "@/lib/images";

function readFields(fields: Field[], form: FormData) {
  const row: Record<string, unknown> = {};
  for (const f of fields) {
    const raw = form.get(f.name);
    switch (f.type) {
      case "bool":
        row[f.name] = raw === "on";
        break;
      case "number":
        row[f.name] = raw === null || raw === "" ? 0 : Number(raw);
        break;
      case "images":
        try { row[f.name] = JSON.parse(String(raw || "[]")); } catch { row[f.name] = []; }
        break;
      case "slug":
        row[f.name] = String(raw || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || null;
        break;
      default:
        row[f.name] = raw === null || String(raw).trim() === "" ? null : String(raw).trim();
    }
  }
  return row;
}

export type SaveState = { error?: string } | null;

export async function saveItem(key: string, id: string, _: SaveState, form: FormData): Promise<SaveState> {
  const res = getResource(key);
  if (!res) return { error: "Unknown section." };
  const { supabase } = await requireAdmin();
  const row = readFields(res.fields, form);
  for (const f of res.fields) {
    const v = row[f.name];
    if (f.required && (v === null || (Array.isArray(v) && v.length === 0))) return { error: `“${f.label}” is required.` };
  }
  const q = id === "new" ? supabase.from(res.table).insert(row) : supabase.from(res.table).update(row).eq("id", id);
  const { error } = await q;
  if (error) return { error: error.code === "23505" ? "That web address is already used. Change it slightly." : error.message };
  revalidatePath("/", "layout");
  redirect(`/admin/${key}?saved=1`);
}

export async function deleteItem(key: string, id: string) {
  const res = getResource(key);
  if (!res) return;
  const { supabase } = await requireAdmin();
  await supabase.from(res.table).delete().eq("id", id);
  revalidatePath("/", "layout");
  redirect(`/admin/${key}?deleted=1`);
}

export async function saveSettings(_: SaveState, form: FormData): Promise<SaveState> {
  const { supabase } = await requireAdmin();
  const row: Record<string, unknown> = { id: 1, published: true, ...readFields(SETTINGS_FIELDS, form) };
  let { error } = await supabase.from("settings").upsert(row);
  if (error && /social_links/.test(error.message)) {
    // Column not added yet: save everything else, and say what to run if links were entered.
    const links = row.social_links;
    delete row.social_links;
    ({ error } = await supabase.from("settings").upsert(row));
    if (!error && links) return { error: "Saved, except the school page links. To store them, in Supabase → SQL Editor run  alter table public.settings add column if not exists social_links text;" };
  }
  if (error) return { error: error.message };
  revalidatePath("/", "layout");
  redirect("/admin/settings?saved=1");
}

export async function setEnquiryStatus(id: string, status: string) {
  const { supabase } = await requireAdmin();
  await supabase.from("enquiries").update({ status }).eq("id", id);
  revalidatePath("/admin/enquiries");
}

export async function signOut() {
  const supabase = await createSessionClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export type ModeState = { error?: string } | null;

/** Website mode: admissions open for a year, or school in session. Rebuilds every public page. */
export async function saveMode(_: ModeState, form: FormData): Promise<ModeState> {
  const { supabase } = await requireAdmin();
  const open = form.get("mode") === "open";
  const year = normaliseYear(String(form.get("admission_year") ?? ""));
  if (open && !year) return { error: "Type the academic year as 2027–28 (first year, then the next year's last two digits)." };
  const row: Record<string, unknown> = { id: 1, published: true, admissions_open: open };
  if (year) row.admission_year = year;
  const { error } = await supabase.from("settings").upsert(row);
  if (error) {
    return { error: /admission_year/.test(error.message)
      ? "The database needs one update first: in Supabase → SQL Editor run  alter table public.settings add column if not exists admission_year text;"
      : error.message };
  }
  revalidatePath("/", "layout");
  redirect("/admin/mode?saved=1");
}

/** Page pictures: replace one slot's picture, or reset it to the original. */
export async function setPicture(key: string, url: string | null): Promise<{ error?: string }> {
  const { supabase } = await requireAdmin();
  if (!IMAGE_SLOTS.some((s) => s.key === key)) return { error: "Unknown picture." };
  const { error } = url
    ? await supabase.from("site_images").upsert({ key, url, published: true, updated_at: new Date().toISOString() })
    : await supabase.from("site_images").delete().eq("key", key);
  if (error) {
    return { error: /site_images/.test(error.message)
      ? "The database needs the pictures table first (see the note at the top of this page)."
      : error.message };
  }
  revalidatePath("/", "layout");
  revalidatePath("/admin/images");
  return {};
}
