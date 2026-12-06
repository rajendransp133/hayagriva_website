import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { IMAGE_SLOTS, PAGES } from "@/lib/images";
import PicturesManager from "@/components/admin/PicturesManager";

export default async function PagePictures() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("site_images").select("key,url");
  const current = Object.fromEntries((data ?? []).map((r) => [r.key, r.url]));
  return (
    <div className="max-w-[1100px]">
      <h1 className="text-[24px] font-bold">Page pictures</h1>
      <p className="mt-1 max-w-[75ch]">
        Every picture on the website, page by page. Click <strong>Replace</strong> to upload a new one; it appears on the website straight away.{" "}
        <strong>Reset to original</strong> brings the first picture back. Section background pictures are under{" "}
        <Link className="link" href="/admin/backgrounds">Background pictures</Link>; albums, events, posters and the popup have their own screens.
      </p>
      {error && (
        <p role="alert" className="mt-5 rounded-[10px] bg-[#fbe9e7] px-4 py-3 text-[14px] font-semibold text-[#b3261e]">
          The database needs one update before pictures can be replaced: in Supabase → SQL Editor, run the “site_images” part of supabase/schema.sql.
        </p>
      )}
      <PicturesManager slots={IMAGE_SLOTS} pages={PAGES} current={current} />
    </div>
  );
}
