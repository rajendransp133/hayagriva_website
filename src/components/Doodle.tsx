/** A large hand-drawn sticker (pencil, star, plane, book, squiggle, ABC) that floats gently. */
export default function Doodle({ name, className = "", delay = 0 }: { name: "pencil" | "star" | "plane" | "book" | "squiggle" | "abc"; className?: string; delay?: number }) {
  return (
    <span aria-hidden="true" className={`doodle pointer-events-none absolute ${className}`} style={{ animationDelay: `${delay}s` }}>
      <svg viewBox="-30 -30 60 60" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        {name === "pencil" && <path d="M-20 14 L10 -16 L18 -8 L-12 22 Z M10 -16 L14 -20 L22 -12 L18 -8 M-20 14 L-24 26 L-12 22 M-16 10 L14 -20" />}
        {name === "star" && <path d="M0 -20 L6 -6 L21 -6 L9 3 L13 18 L0 9 L-13 18 L-9 3 L-21 -6 L-6 -6 Z" />}
        {name === "plane" && <path d="M-22 2 L22 -16 L8 18 L0 6 Z M0 6 L22 -16 M0 6 L-2 16 L4 10" />}
        {name === "book" && <path d="M0 -10 C-8 -16 -18 -16 -24 -12 L-24 16 C-18 12 -8 12 0 18 C8 12 18 12 24 16 L24 -12 C18 -16 8 -16 0 -10 Z M0 -10 L0 18" />}
        {name === "squiggle" && <path d="M-26 0 C-20 -12 -14 -12 -8 0 S4 12 10 0 S22 -12 26 0" />}
        {name === "abc" && <text x="0" y="9" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="700" fontSize="24" stroke="none" fill="currentColor">ABC</text>}
      </svg>
    </span>
  );
}
