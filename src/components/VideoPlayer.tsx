"use client";
// Shows a cover first; YouTube only loads when the visitor presses play
import Image from "next/image";
import { Play } from "lucide-react";
import { useState } from "react";

export default function VideoPlayer({ id, title, cover }: { id: string; title: string; cover: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`} className="group/play absolute inset-0 h-full w-full">
          <Image src={cover} alt="" fill sizes="(min-width: 768px) 500px, 90vw" className="object-cover" />
          <span className="absolute bottom-[8%] left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#111217] px-3 py-1 text-xs lg:bottom-[9%] lg:gap-2 lg:px-4 lg:py-2 lg:text-sm font-semibold text-white shadow-lg transition-transform group-hover/play:scale-105">
            <Play size={15} fill="currentColor" aria-hidden /> Play video
          </span>
        </button>
      )}
    </div>
  );
}
