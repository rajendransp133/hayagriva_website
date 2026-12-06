"use client";

import { useActionState, useState } from "react";
import type { Field } from "@/lib/admin/resources";
import type { SaveState } from "@/app/admin/actions";
import { upload } from "./upload";

type Props = {
  fields: Field[];
  initial: Record<string, unknown>;
  action: (s: SaveState, f: FormData) => Promise<SaveState>;
  submitLabel: string;
};

const input = "mt-1 h-11 w-full rounded-[10px] border border-[#d9d0b3] bg-white px-3 outline-none focus:border-teal";

const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function ResourceForm({ fields, initial, action, submitLabel }: Props) {
  const [state, formAction, pending] = useActionState(action, null);
  const [values, setValues] = useState<Record<string, unknown>>(initial);
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.slug));
  const [busy, setBusy] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState("");

  const set = (name: string, v: unknown) => setValues((s) => ({ ...s, [name]: v }));

  async function onFiles(f: Field, files: FileList | null) {
    if (!files?.length) return;
    setUploadError("");
    try {
      if (f.type === "images") {
        const urls = [...((values[f.name] as string[]) ?? [])];
        let n = 0;
        for (const file of Array.from(files)) {
          setBusy(`Uploading ${++n} of ${files.length}…`);
          urls.push(await upload(file, "media"));
          set(f.name, [...urls]);
        }
      } else {
        setBusy("Uploading…");
        set(f.name, await upload(files[0], f.type === "file" ? "docs" : "media"));
      }
    } catch (e) {
      setUploadError(`Upload failed: ${(e as Error).message}`);
    } finally {
      setBusy(null);
    }
  }

  function move(name: string, i: number, d: number) {
    const arr = [...((values[name] as string[]) ?? [])];
    const j = i + d;
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    set(name, arr);
  }

  return (
    <form action={formAction} className="mt-6 space-y-6 rounded-[14px] border border-[#e4dcc2] bg-white p-5 sm:p-7">
      {fields.map((f) => {
        const v = values[f.name];
        const label = (
          <span className="text-[14px] font-semibold">
            {f.label}{f.required && <span className="text-[#b3261e]"> *</span>}
          </span>
        );
        const help = f.help && <span className="mt-1 block text-[13px] text-[#6b6455]">{f.help}</span>;

        switch (f.type) {
          case "textarea":
            return (
              <label key={f.name} className="block">{label}
                <textarea name={f.name} defaultValue={(v as string) ?? ""} rows={6} className="mt-1 w-full rounded-[10px] border border-[#d9d0b3] p-3 outline-none focus:border-teal" />
                {help}
              </label>
            );
          case "bool":
            return (
              <label key={f.name} className="flex items-start gap-3">
                <input type="checkbox" name={f.name} defaultChecked={Boolean(v)} className="mt-0.5 h-5 w-5 accent-[#005f6b]" />
                <span>{label}{help}</span>
              </label>
            );
          case "select":
            return (
              <label key={f.name} className="block">{label}
                <select name={f.name} defaultValue={(v as string) ?? f.options?.[0]?.value} className={input}>
                  {f.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                {help}
              </label>
            );
          case "slug":
            return (
              <label key={f.name} className="block">{label}
                <input
                  name={f.name}
                  value={slugTouched ? ((v as string) ?? "") : slugify(String(values[f.from ?? "title"] ?? ""))}
                  onChange={(e) => { setSlugTouched(true); set(f.name, e.target.value); }}
                  className={input}
                />
                {help}
              </label>
            );
          case "image":
          case "file": {
            const url = (v as string) ?? "";
            const isImg = /\.(webp|jpe?g|png|gif|avif)(\?|$)/i.test(url);
            return (
              <div key={f.name}>
                {label}
                <input type="hidden" name={f.name} value={url} />
                <div className="mt-2 flex flex-wrap items-center gap-4">
                  {url && (isImg ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={url} alt="" className="h-24 w-24 rounded-[10px] border border-[#e4dcc2] object-cover" />
                  ) : (
                    <a href={url} target="_blank" rel="noopener" className="link max-w-[320px] truncate text-[14px]">{url.split("/").pop()}</a>
                  ))}
                  <label className="inline-flex h-10 cursor-pointer items-center rounded-[10px] border border-[#d9d0b3] px-4 text-[14px] font-semibold hover:bg-[#fbf8ee]">
                    {url ? "Replace" : "Choose file"}
                    <input type="file" className="sr-only" accept={f.type === "image" ? "image/*" : "application/pdf,image/*,video/mp4"} onChange={(e) => onFiles(f, e.target.files)} />
                  </label>
                  {url && <button type="button" onClick={() => set(f.name, "")} className="text-[14px] font-semibold text-[#b3261e]">Remove</button>}
                </div>
                {help}
              </div>
            );
          }
          case "images": {
            const urls = (v as string[]) ?? [];
            return (
              <div key={f.name}>
                {label}
                <input type="hidden" name={f.name} value={JSON.stringify(urls)} />
                {urls.length > 0 && (
                  <ul className="mt-2 grid grid-cols-3 gap-3 sm:grid-cols-5">
                    {urls.map((u, i) => (
                      <li key={u + i} className="overflow-hidden rounded-[10px] border border-[#e4dcc2]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={u} alt={`Photo ${i + 1}`} className="aspect-square w-full object-cover" />
                        <div className="flex justify-between px-1 py-1 text-[13px]">
                          <button type="button" aria-label="Move earlier" onClick={() => move(f.name, i, -1)} className="px-2 font-bold">←</button>
                          <button type="button" onClick={() => set(f.name, urls.filter((_, k) => k !== i))} className="px-1 font-semibold text-[#b3261e]">Remove</button>
                          <button type="button" aria-label="Move later" onClick={() => move(f.name, i, 1)} className="px-2 font-bold">→</button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
                <label className="mt-3 inline-flex h-10 cursor-pointer items-center rounded-[10px] border border-[#d9d0b3] px-4 text-[14px] font-semibold hover:bg-[#fbf8ee]">
                  Add photos
                  <input type="file" multiple accept="image/*" className="sr-only" onChange={(e) => onFiles(f, e.target.files)} />
                </label>
                <span className="ml-3 text-[14px]">{urls.length} {urls.length === 1 ? "photo" : "photos"}</span>
                {help}
              </div>
            );
          }
          default:
            return (
              <label key={f.name} className="block">{label}
                <input
                  name={f.name}
                  type={f.type === "date" ? "date" : f.type === "number" ? "number" : f.type === "url" ? "url" : "text"}
                  defaultValue={(v as string) ?? ""}
                  onChange={f.name === "title" ? (e) => set("title", e.target.value) : undefined}
                  className={input}
                />
                {help}
              </label>
            );
        }
      })}

      {(busy || uploadError || state?.error) && (
        <p role="status" className={`rounded-[10px] px-4 py-3 text-[14px] font-semibold ${busy ? "bg-[#fdf3d6]" : "bg-[#fbeceb] text-[#b3261e]"}`}>
          {busy || uploadError || state?.error}
        </p>
      )}
      <div className="flex gap-3">
        <button disabled={pending || !!busy} className="h-11 rounded-[10px] bg-teal px-5 font-semibold text-white hover:bg-teal-dark disabled:opacity-60">
          {pending ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
