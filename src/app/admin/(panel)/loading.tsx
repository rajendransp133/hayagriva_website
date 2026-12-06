/** Shown instantly while an admin screen loads (the sidebar stays in place). */
export default function Loading() {
  return (
    <div className="max-w-[1100px]" role="status" aria-live="polite">
      <span className="sr-only">Loading…</span>
      <div className="flex items-center gap-3 text-[14px] font-semibold text-teal-deep">
        <span className="h-5 w-5 animate-spin rounded-full border-[3px] border-teal/25 border-t-teal" aria-hidden="true" />
        Loading…
      </div>
      <div className="mt-5 animate-pulse" aria-hidden="true">
        <div className="h-7 w-56 rounded-[8px] bg-[#ece5cf]" />
        <div className="mt-3 h-4 w-96 max-w-full rounded-[6px] bg-[#f1ebd8]" />
        <div className="mt-8 overflow-hidden rounded-[14px] border border-[#e4dcc2] bg-white">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="flex gap-6 border-b border-[#f2ecd9] px-5 py-4 last:border-0">
              <div className="h-4 w-1/3 rounded-[6px] bg-[#f1ebd8]" />
              <div className="h-4 w-1/5 rounded-[6px] bg-[#f5f0e1]" />
              <div className="h-4 w-1/6 rounded-[6px] bg-[#f5f0e1]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
