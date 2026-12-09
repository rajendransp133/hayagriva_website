"use client";

import Img from "@/components/Img";
import Link from "next/link";
import { useState } from "react";
import { CLASSES, CLASS_MIN_AGE, STAGES as BASE_STAGES } from "@/lib/site";
import Grades from "@/components/Grades";
import type { Background } from "@/lib/types";
import type { Mode } from "@/lib/mode";
import Backdrop from "./Backdrop";

const FILLS = [
  "bg-teal-deep text-paper",
  "bg-teal text-paper",
  "bg-teal-mid text-paper",
  "bg-teal-light text-teal-deep",
];

function classFor(dob: string, mode: Mode): { cls?: string; note: string } {
  const b = new Date(dob + "T00:00:00");
  if (isNaN(b.getTime())) return { note: "" };
  const ref = new Date(mode.cutoffISO + "T00:00:00");
  let age = ref.getFullYear() - b.getFullYear();
  if (ref.getMonth() < b.getMonth() || (ref.getMonth() === b.getMonth() && ref.getDate() < b.getDate())) age--;
  if (age < CLASS_MIN_AGE.LKG) return { note: `Your child will be ${Math.max(age, 0)} on ${mode.cutoff}. LKG starts at age 4 — we would love to meet you for ${mode.nextYear}.` };
  const cls = CLASSES.find((c) => CLASS_MIN_AGE[c] === age);
  if (!cls) return { note: `Your child will be ${age} on ${mode.cutoff}. Our classes run up to Grade VIII — please call us to talk it through.` };
  return { cls, note: `Your child will be ${age} on ${mode.cutoff}.` };
}

/** Stages accordion; while admissions are open it also carries the date-of-birth class finder. */
export default function Journey({ bg, mode, stages: STAGES }: { bg?: Background; mode: Mode; stages: typeof BASE_STAGES }) {
  const [open, setOpen] = useState(0);
  const [dob, setDob] = useState("");
  const result = dob && mode.open ? classFor(dob, mode) : null;

  const onDob = (v: string) => {
    setDob(v);
    const r = classFor(v, mode);
    if (r.cls) {
      const i = STAGES.findIndex((s) => s.members.includes(r.cls!));
      if (i >= 0) setOpen(i);
      window.dispatchEvent(new CustomEvent("pick-class", { detail: r.cls }));
    }
  };

  return (
    <section id="classes" data-hdr="paper" className="chapter isolate bg-paper">
      <Backdrop bg={bg} color="#fbf6e1" pattern="teal" />
      
      <div className="wrap">
        <div className="grid12 gap-y-8" data-reveal>
          <h2 className="t-h2 col-span-12 text-teal-deep lg:col-span-5">LKG to Grade VIII, one campus</h2>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <p className="text-(length:--t-body)">
              {mode.open
                ? <>Three stages, one CBSE curriculum. Enter your child&apos;s date of birth to see the class they join in the {mode.year} year, based on age on {mode.cutoff}.</>
                : <>Three stages, one CBSE curriculum, from the first day of LKG to Grade VIII, all on one campus.</>}
            </p>
            {mode.open && (<>
            <label className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <span className="font-semibold">Child&apos;s Date of Birth</span>
              <input
                type="date"
                value={dob}
                min="2010-01-01"
                max="2026-12-31"
                onChange={(e) => onDob(e.target.value)}
                className="h-[52px] rounded-full bg-saffron-pale px-6 text-(length:--t-body) font-semibold text-ink outline-none focus:bg-saffron-light"
              />
            </label>
            <div aria-live="polite" className="mt-4 empty:mt-0 sm:min-h-[56px]">
              {result?.cls ? (
                <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-(length:--t-body)">
                  <span>
                    {result.note} <strong className="font-display text-(length:--t-h3) text-teal">Joins {result.cls}</strong>
                  </span>
                  <Link href={`/?class=${encodeURIComponent(result.cls)}#enquire`} className="btn">Enquire for {result.cls}</Link>
                </p>
              ) : (
                result?.note && <p className="text-(length:--t-body)">{result.note}</p>
              )}
            </div>
            </>)}
          </div>
        </div>

        <div className="acc mt-10 md:mt-14" role="tablist" aria-label="School Stages">
          {STAGES.map((s, i) => (
            <div
              key={s.id}
              className={`acc-panel ${FILLS[i]}`}
              data-open={open === i}
              onClick={() => setOpen(i)}
            >
              <button
                role="tab"
                aria-selected={open === i}
                aria-controls={`stage-${s.id}`}
                className="acc-sliver-label text-left"
                onClick={() => setOpen(i)}
              >
                <span className="uppercase tracking-[0.06em]">{s.name}</span> <span className="font-normal opacity-90">· {s.classes}</span>
              </button>
              <div id={`stage-${s.id}`} role="tabpanel" className="acc-body">
                <div className="flex h-full">
                  <div className="flex w-full flex-col justify-between gap-6 p-6 md:w-[45%] md:p-9">
                    <div>
                      <h3 className="font-display text-(length:--t-h3) font-extrabold uppercase leading-none tracking-[0.04em]">{s.name}</h3>
                      <p className="mt-3 text-(length:--t-body) font-semibold"><Grades grades={s.grades} /></p>
                    </div>
                    <p className="max-w-[36ch] text-(length:--t-body)">{s.text}</p>
                  </div>
                  <div className="relative hidden w-[55%] md:block">
                    <Img sizes="(min-width: 1024px) 25vw, 60vw" src={s.image} alt={s.alt} className="hop absolute bottom-0 left-1/2 h-[92%] w-[96%] -translate-x-1/2 object-contain object-bottom" style={{ animationDelay: `${i * 0.4}s` }} loading="lazy" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <noscript>
          <ul className="mt-6 space-y-2">
            {STAGES.map((s) => <li key={s.id}><strong className="uppercase">{s.name}</strong> ({s.classes}): {s.text}</li>)}
          </ul>
        </noscript>
      </div>
    </section>
  );
}
