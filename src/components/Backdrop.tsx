import Img from "@/components/Img";
import type { Background } from "@/lib/types";

const PATTERN = {
  light: "/media/bg/doodles-light.svg",
  ink: "/media/bg/doodles-ink.svg",
  teal: "/media/bg/doodles-teal.svg",
};

/**
 * Background picture for a section (uploadable in /admin → Background pictures).
 * A photo sits under a flat wash of the section's own colour; with no photo the
 * drawn doodle pattern is used at 50% strength (user: full pattern was too much). The parent section must be `relative isolate`.
 */
export default function Backdrop({ bg, color, pattern }: { bg?: Background; color: string; pattern: keyof typeof PATTERN }) {
  const photo = bg?.image_url;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {photo ? (
        <>
          <Img sizes="100vw" src={photo} alt="" className="bg-drift absolute inset-0 h-full w-full object-cover" loading="lazy" />
          <div className="absolute inset-0" style={{ backgroundColor: color, opacity: Math.min(95, Math.max(0, bg?.overlay ?? 70)) / 100 }} />
        </>
      ) : (
        <div className="absolute inset-0 opacity-50" style={{ backgroundImage: `url(${PATTERN[pattern]})`, backgroundSize: "480px 480px" }} />
      )}
    </div>
  );
}
