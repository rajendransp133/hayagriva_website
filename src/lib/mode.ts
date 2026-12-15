// Website mode, switched from /admin/mode:
//  • open   — admissions are open for `year` (hero "Admissions open", enquiry calls to action, class finder)
//  • closed — school in session (hero carries the motto, calls to action go to the school office)
import type { Settings } from "./types";

export type Mode = {
  open: boolean;
  /** Academic year admissions are for, e.g. "2027–28". */
  year: string;
  /** Age cut-off for that year (31 March of its first year), e.g. "31 March 2027" and "2027-03-31". */
  cutoff: string;
  cutoffISO: string;
  /** The year after, for children too young this time, e.g. "2028–29". */
  nextYear: string;
};

/** "2027-28", "2027 – 28", "2027–2028" → "2027–28". Returns null when it isn't a year pair. */
export function normaliseYear(raw: string | null | undefined): string | null {
  const m = String(raw ?? "")
    .trim()
    .match(/^(\d{4})\s*[-–—/]\s*(\d{2}|\d{4})$/);
  if (!m) return null;
  const start = Number(m[1]);
  const end = Number(
    m[2].length === 4 ? m[2] : String(start).slice(0, 2) + m[2],
  );
  if (end !== start + 1) return null;
  return `${start}–${String(end).slice(2)}`;
}

export function modeFrom(
  s: Pick<Settings, "admissions_open" | "admission_year">,
): Mode {
  const year = normaliseYear(s.admission_year) ?? "2027–28";
  const start = Number(year.slice(0, 4));
  return {
    open: s.admissions_open !== false,
    year,
    cutoff: `31 March ${start}`,
    cutoffISO: `${start}-03-31`,
    nextYear: `${start + 1}–${String(start + 2).slice(2)}`,
  };
}
