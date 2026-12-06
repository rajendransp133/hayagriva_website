import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PageClose from "@/components/PageClose";
import Backdrop from "@/components/Backdrop";
import DocList from "@/components/DocList";
import { getResources } from "@/lib/data";

export const metadata: Metadata = { title: "CBSE resources", description: "Official CBSE portals, syllabus documents and free NCERT textbooks." };
export const revalidate = 300;

export default async function Resources() {
  const docs = await getResources();
  return (
    <>
      <PageHero slot="page-resources" tone="mint" title="CBSE resources" intro="Official portals, syllabus documents and free textbooks for parents and students." image="/media/library.jpg" imageAlt="A school library" />
      <section data-hdr="paper" className="chapter isolate bg-paper">
        <Backdrop color="#fbf6e1" pattern="teal" />
        <div className="wrap" data-reveal><DocList docs={docs} empty="Resources will be added here soon." /></div>
      </section>
      <PageClose />
    </>
  );
}
