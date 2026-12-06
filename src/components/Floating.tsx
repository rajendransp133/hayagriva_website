"use client";
import { useEffect, useState } from "react";
import type { Mode } from "@/lib/mode";

export default function Floating({ phone, whatsapp, mode }: { phone: string; whatsapp: string; mode: Mode }) {
  // On phones the buttons wait until the first screen is scrolled past, so they never cover the hero's own buttons.
  const [show, setShow] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    // ...and step aside once the footer (which has its own call and WhatsApp buttons) comes into view.
    const update = () => {
      const foot = document.querySelector("footer");
      const footerIn = !!foot && foot.getBoundingClientRect().top < window.innerHeight - 80;
      setShow(!footerIn && (!mq.matches || window.scrollY > window.innerHeight * 0.6));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    mq.addEventListener("change", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); mq.removeEventListener("change", update); };
  }, []);
  const msg = encodeURIComponent(mode.open
    ? `Hello, I would like to know about admissions for ${mode.year} at Hayagriva International School.`
    : "Hello, I would like to know more about Hayagriva International School.");
  return (
    <div className={`fixed bottom-4 right-4 z-40 flex flex-col gap-3 transition-all duration-300 sm:bottom-6 sm:right-6 ${show ? "opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>
      <a
        href={`https://wa.me/${whatsapp}?text=${msg}`}
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
        className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_24px_rgba(0,0,0,0.25)] transition-transform hover:scale-110 active:scale-95"
      >
        <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">
          <path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.7c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7Zm5.9-8c-.3-.2-1.9-1-2.2-1-.3-.1-.5-.2-.7.1l-1 1.3c-.2.2-.4.3-.7.1a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.5 5.6 4.9 2.1.9 2.9 1 4 .8.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4Z" />
        </svg>
      </a>
      <a
        href={"tel:" + phone.replace(/[^\d+]/g, "")}
        aria-label={`Call ${phone}`}
        className="grid h-14 w-14 place-items-center rounded-full bg-saffron text-ink shadow-[0_10px_24px_rgba(0,0,0,0.25)] transition-transform hover:scale-110 active:scale-95"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" />
        </svg>
      </a>
    </div>
  );
}
