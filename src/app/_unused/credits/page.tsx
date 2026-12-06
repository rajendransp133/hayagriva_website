import type { Metadata } from "next";
import { CREDITS } from "@/lib/site";

export const metadata: Metadata = { title: "Photo credits", robots: { index: false } };

export default function Credits() {
  return (
    <section data-hdr="paper" className="chapter bg-paper">
      <div className="wrap max-w-[1100px]">
        <h1 className="t-h2 text-teal-deep">Photo credits</h1>
        <p className="mt-4 max-w-[60ch] text-[18px]">
          Campus, uniform and leadership photographs belong to Hayagriva International School. The following pictures are used
          under open licences.
        </p>
        <table className="mt-10 w-full text-left text-[16px]">
          <thead><tr className="border-b-2 border-ink"><th className="py-2 pr-4">Used for</th><th className="py-2 pr-4">Picture</th><th className="py-2 pr-4">Creator</th><th className="py-2">Licence</th></tr></thead>
          <tbody>
            {CREDITS.map((c) => (
              <tr key={c.what} className="border-b border-ink/20 align-top">
                <td className="py-2 pr-4 font-semibold">{c.what}</td>
                <td className="py-2 pr-4"><a className="link" href={c.page} target="_blank" rel="noopener">{c.title}</a></td>
                <td className="py-2 pr-4">{c.creator}</td>
                <td className="py-2">{c.license}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
