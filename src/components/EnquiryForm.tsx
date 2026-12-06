"use client";

import { useActionState, useEffect, useId, useRef, useState } from "react";
import { submitEnquiry, type EnquiryState } from "@/app/actions";
import { CLASSES } from "@/lib/site";
import { trackLead } from "@/components/GoogleAnalytics";

type Field = "parent_name" | "child_name" | "phone" | "class_applying" | "email" | "message";
const EMPTY: Record<Field, string> = { parent_name: "", child_name: "", phone: "", class_applying: "", email: "", message: "" };
const ORDER: Field[] = ["parent_name", "child_name", "phone", "class_applying", "email", "message"];

/** The form bar (parent · child · phone · class · send), with optional extra fields (email, message). */
/** `year`: admissions year for the class label; null while admissions are closed. */
/**
 * Every field is controlled, so a failed submit keeps what the parent typed (React 19 resets
 * uncontrolled forms after an action). Each field has a visible label; errors show under their
 * field, are linked with aria-describedby, and focus moves to the first one.
 */
export default function EnquiryForm({ full = false, tone = "saffron", year = null }: { full?: boolean; tone?: "saffron" | "teal"; year?: string | null }) {
  const classLabel = year ? `Class for ${year}` : "Class";
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, null);
  const [v, setV] = useState(EMPTY);
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId().replace(/:/g, "");

  useEffect(() => {
    const fromUrl = new URLSearchParams(location.search).get("class");
    if (fromUrl && (CLASSES as readonly string[]).includes(fromUrl)) setV((s) => ({ ...s, class_applying: fromUrl }));
    const onPick = (e: Event) => setV((s) => ({ ...s, class_applying: (e as CustomEvent<string>).detail }));
    window.addEventListener("pick-class", onPick);
    return () => window.removeEventListener("pick-class", onPick);
  }, []);

  // After a failed submit, take the keyboard and screen reader to the first field with a problem.
  useEffect(() => {
    if (!state || state.ok || !state.errors) return;
    const first = ORDER.find((k) => state.errors?.[k]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }, [state]);

  // Count a sent enquiry as a lead in Google Analytics (does nothing when GA is off).
  useEffect(() => {
    if (state?.ok) trackLead(v.class_applying);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  const saffron = tone === "saffron";
  const err = (k: Field) => state && !state.ok ? state.errors?.[k] : undefined;
  const set = (k: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setV((s) => ({ ...s, [k]: e.target.value }));

  if (state?.ok) {
    return (
      <div role="status" className="rounded-[24px] bg-paper p-8 text-(length:--t-card) font-semibold text-teal-deep">
        {state.message}
      </div>
    );
  }

  const cellBase = `flex h-full flex-col justify-center gap-0.5 rounded-[18px] px-5 py-2.5 transition-colors focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-2 ${saffron ? "focus-within:outline-teal-deep" : "focus-within:outline-saffron-light"} ${saffron ? "bg-saffron-light text-ink focus-within:bg-paper" : "bg-teal-dark text-paper focus-within:bg-teal-mid"}`;
  const invalid = saffron ? "ring-[3px] ring-[#8a1c1c]" : "ring-[3px] ring-saffron-light";
  const errText = saffron ? "text-[#8a1c1c]" : "text-saffron-light";
  const inputCls = "cell-input w-full bg-transparent text-(length:--t-body) font-semibold outline-none placeholder:font-normal placeholder:opacity-70";

  const cell = (k: Field, label: string, required: boolean, control: React.ReactNode, extra = "") => {
    const e = err(k);
    return (
      <div className={extra}>
        <label className={`${cellBase} min-h-[72px] md:min-h-[88px] ${e ? invalid : ""}`}>
          <span className="text-(length:--t-small) font-semibold">
            {label}
            {required ? <span aria-hidden="true"> *</span> : <span className="font-normal"> (optional)</span>}
          </span>
          {control}
        </label>
        {e && (
          <p id={`${uid}-${k}-err`} className={`mt-1.5 flex items-start gap-1.5 px-1 text-(length:--t-small) font-semibold ${errText}`}>
            <svg viewBox="0 0 16 16" className="mt-[3px] h-4 w-4 shrink-0" aria-hidden="true"><circle cx="8" cy="8" r="7.5" fill="currentColor" /><path d="M8 4v5M8 11.2v.6" stroke={saffron ? "#fde7a6" : "#00444d"} strokeWidth="1.8" strokeLinecap="round" /></svg>
            {e}
          </p>
        )}
      </div>
    );
  };

  const a11y = (k: Field, required = false) => ({
    name: k,
    value: v[k],
    onChange: set(k),
    required,
    "aria-required": required || undefined,
    "aria-invalid": err(k) ? true : undefined,
    "aria-describedby": err(k) ? `${uid}-${k}-err` : undefined,
  });

  return (
    <form ref={formRef} action={action} className="grid gap-3" noValidate>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {cell("parent_name", "Parent's name", true, <input {...a11y("parent_name", true)} autoComplete="name" className={inputCls} />)}
        {cell("child_name", "Child's name", true, <input {...a11y("child_name", true)} autoComplete="off" className={inputCls} />)}
        {cell("phone", "Phone number", true, <input {...a11y("phone", true)} type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" className={inputCls} />)}
        {cell("class_applying", classLabel, false, (
          <select {...a11y("class_applying")} className={`${inputCls} -ml-1 cursor-pointer`}>
            <option value="">Choose a class</option>
            {CLASSES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        ))}
        <button
          type="submit"
          disabled={pending}
          className={`min-h-[72px] rounded-[18px] text-(length:--t-body) font-bold transition-[transform,background-color] active:scale-[0.98] disabled:cursor-wait disabled:opacity-60 sm:col-span-2 md:min-h-[88px] lg:col-span-1 ${saffron ? "bg-ink text-paper hover:bg-teal-deep" : "bg-saffron text-ink hover:bg-saffron-light"}`}
        >
          {pending ? "Sending…" : "Send enquiry"}
        </button>
      </div>
      {full && (
        <div className="grid items-start gap-3 md:grid-cols-[1fr_2fr]">
          {cell("email", "Email", false, <input {...a11y("email")} type="email" inputMode="email" autoComplete="email" className={inputCls} />)}
          {cell("message", "Your area, or a question", false, <input {...a11y("message")} autoComplete="off" className={inputCls} />)}
        </div>
      )}
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-(length:--t-small)">
        <p aria-hidden="true">* required</p>
        <p role="alert" className={`font-semibold ${errText}`}>{state && !state.ok ? state.message : null}</p>
        <p>Or call <a className="link inline-block py-0.5" href="tel:+918122623546">+91 81226 23546</a></p>
      </div>
    </form>
  );
}
