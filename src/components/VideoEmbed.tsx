"use client";
import { useState } from "react";
import { youtubeId } from "@/lib/format";

export default function VideoEmbed({ title, youtube_url, file_url }: { title: string; youtube_url?: string | null; file_url?: string | null }) {
  const [play, setPlay] = useState(false);
  const id = youtubeId(youtube_url);
  if (file_url && !id) {
    return <video src={file_url} controls preload="metadata" className="aspect-video w-full rounded-[24px] bg-ink" aria-label={title} />;
  }
  if (!id) return null;
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[24px] bg-ink">
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button onClick={() => setPlay(true)} className="group absolute inset-0" aria-label={`Play video: ${title}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" className="h-full w-full object-cover" loading="lazy" />
          <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-saffron text-ink transition-transform group-hover:scale-110 sm:h-20 sm:w-20">
            <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}
