import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PageClose from "@/components/PageClose";
import DocList from "@/components/DocList";
import { getDisclosures } from "@/lib/data";

export const metadata: Metadata = { title: "Mandatory public disclosure", description: "CBSE mandatory public disclosure documents of Hayagriva International School." };
export const revalidate = 300;

export default async function Disclosure() {
  const docs = await getDisclosures();
  return (
    <>
      <PageHero slot="page-disclosure" tone="deep" title="Mandatory public disclosure" intro="Documents and information published as required by the CBSE affiliation bye-laws (Appendix IX)." image="/brand/seal-with-motto.png" imageAlt="The Hayagriva International School seal" cutout />
      <section data-hdr="paper" className="chapter bg-paper">
        <div className="wrap"><DocList docs={docs} /></div>
      </section>
      <PageClose />
    </>
  );
}
