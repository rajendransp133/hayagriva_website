"use client";
import { useActionState, useState } from "react";
import { saveMode, type ModeState } from "@/app/admin/actions";

const OPTIONS = [
  {
    value: "open",
    title: "Admissions open",
    text: "Home page shows “Admissions open”, the class finder and enquiry buttons for the year below. The admissions page shows the posters.",
  },
  {
    value: "closed",
    title: "School in session (admissions closed)",
    text: "Home page shows the school’s motto instead. Buttons lead to the school office; admission posters and the class finder are hidden.",
  },
];

export default function ModeForm({
  open,
  year,
}: {
  open: boolean;
  year: string;
}) {
  const [state, action, pending] = useActionState<ModeState, FormData>(
    saveMode,
    null,
  );
  const [mode, setMode] = useState(open ? "open" : "closed");
  return (
    <form action={action} className="mt-6 space-y-5">
      <fieldset className="grid gap-3 md:grid-cols-2">
        <legend className="sr-only">Website mode</legend>
        {OPTIONS.map((o) => (
          <label
            key={o.value}
            className={`cursor-pointer rounded-[14px] border-2 bg-white p-5 transition-colors ${mode === o.value ? "border-teal bg-[#f1f8f8]" : "border-[#e4dcc2] hover:border-[#c9bf9f]"}`}
          >
            <span className="flex items-center gap-3">
              <input
                type="radio"
                name="mode"
                value={o.value}
                checked={mode === o.value}
                onChange={() => setMode(o.value)}
                className="h-5 w-5 accent-[#005f6b]"
              />
              <span className="text-[17px] font-bold">{o.title}</span>
            </span>
            <span className="mt-2 block text-[14px] leading-relaxed">
              {o.text}
            </span>
          </label>
        ))}
      </fieldset>

      <label
        className={`block max-w-[360px] ${mode === "open" ? "" : "opacity-60"}`}
      >
        <span className="font-semibold">
          Admissions are open for the academic year
        </span>
        <input
          name="admission_year"
          defaultValue={year}
          placeholder="2027–28"
          required={mode === "open"}
          className="mt-1 h-11 w-full rounded-[10px] border border-[#d9d0b3] bg-white px-3 text-[17px] outline-none focus:border-teal"
        />
        <span className="mt-1 block text-[13px]">
          For example 2028–29. The age cut-off (31 March of the first year)
          follows automatically.
        </span>
      </label>

      {state?.error && (
        <p
          role="alert"
          className="rounded-[10px] bg-[#fbe9e7] px-4 py-3 text-[14px] font-semibold text-[#b3261e]"
        >
          {state.error}
        </p>
      )}

      <button
        disabled={pending}
        className="inline-flex h-11 items-center rounded-[10px] bg-teal px-5 font-semibold text-white hover:bg-teal-dark disabled:opacity-60"
      >
        {pending ? "Saving…" : "Save website mode"}
      </button>
    </form>
  );
}
