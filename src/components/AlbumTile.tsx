import Img from "@/components/Img";
import Link from "next/link";
import type { Album } from "@/lib/types";
import { fmtDate } from "@/lib/format";

const KIND: Record<Album["category"], string> = { gallery: "School life", sports: "Sports", facilities: "Facilities" };

/** A photograph with its label strip attached, like a print with a swing tag. */
export default function AlbumTile({ album }: { album: Album; i?: number }) {
  return (
    <Link href={`/gallery/${album.slug}`} className="lift group flex h-full flex-col">
      <div className="aspect-square overflow-hidden rounded-t-[24px] bg-teal-dark">
        <Img sizes="(min-width: 768px) 25vw, 50vw"
          src={album.cover_url || album.photos[0]}
          alt={album.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between gap-2 rounded-b-[24px] bg-teal-deep px-4 py-3 text-paper">
        <p className="text-(length:--t-body) font-bold leading-[1.25]">{album.title}</p>
        {/* One line of facts, separated by dots, so every tile's strip reads the same way. */}
        <p className="tabular text-(length:--t-small) leading-[1.35] text-paper/90">
          <span className="hidden sm:inline">{KIND[album.category]} · </span>
          {album.photos.length} {album.photos.length === 1 ? "photo" : "photos"}
          <span className="hidden lg:inline"> · {fmtDate(album.date, { month: "short", year: "numeric" })}</span>
        </p>
      </div>
    </Link>
  );
}
