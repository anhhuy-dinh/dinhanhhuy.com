"use client";
// Selected research. Published work sits in a frame with a cut-out corner; its round arrow opens the video and abstract
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { TitleLink } from "@/components/ui";
import VideoPlayer from "@/components/VideoPlayer";
import research, { featured } from "@/data/research";

export default function ResearchGallery() {
  const [open, setOpen] = useState(false);
  return (
    <ul className="grid gap-5 sm:grid-cols-6 lg:grid-cols-12">
      <li data-reveal className={open ? "sm:col-span-6 lg:col-span-12" : "sm:col-span-3"}>
        <article onClick={open ? undefined : () => setOpen(true)} className={`notch-card h-full ${open ? "p-6 sm:p-7" : "cursor-pointer p-6"}`}>
          <div className="notch-shape" aria-hidden />
          <button
            type="button"
            onClick={e => { e.stopPropagation(); setOpen(!open); }}
            aria-expanded={open}
            aria-controls="featured-abstract"
            aria-label={`${open ? "Show less" : "Show more"} about ${featured.title}`}
            className="notch-toggle"
          >
            <ArrowUpRight size={21} aria-hidden />
          </button>
          <div className={`relative ${open ? "grid gap-x-9 md:grid-cols-[46fr_54fr] md:grid-rows-[auto_1fr]" : "flex h-full flex-col"}`}>
            <div className={open ? "pr-14 md:col-start-2" : ""}>
              <h3 className={`font-semibold tracking-tight ${open ? "text-[22px] leading-8" : "pr-12 text-lg leading-7"}`}>
                {open ? <TitleLink href={featured.href}>{featured.title}</TitleLink> : featured.title}
              </h3>
              <p className={open ? "font-semibold leading-7" : "mt-2 leading-7"}>{featured.subtitle}</p>
            </div>
            {open && (
              <div className="card-details mt-5 md:col-start-1 md:row-span-2 md:row-start-1 md:mt-0 md:self-center">
                <VideoPlayer id={featured.videoId} title={`${featured.title}: ${featured.subtitle}`} cover={featured.cover} />
              </div>
            )}
            <div className={open ? "md:col-start-2" : "mt-auto"}>
              <p id="featured-abstract" hidden={!open} className="card-details mt-5 text-[15px] leading-[1.7] text-muted md:mt-3">{featured.abstract}</p>
              <p className={`text-[15px] leading-6 ${open ? "pt-4" : "pt-5"}`}>
                <a href={featured.href} onClick={e => e.stopPropagation()} aria-label={`${featured.status}: read the ${featured.title} paper`} className="link whitespace-nowrap">
                  {featured.status}<ArrowUpRight size={15} aria-hidden className="ml-0.5 inline-block align-[-2px]" />
                </a>
              </p>
            </div>
          </div>
        </article>
      </li>
      {research.map(r => (
        <li key={r.title} data-reveal className={open ? "sm:col-span-2 lg:col-span-4" : "sm:col-span-3"}>
          <article className="glass research-card flex h-full flex-col rounded-3xl p-6">
            <h3 className="text-lg font-semibold leading-7 tracking-tight">{r.title}</h3>
            <p className="mt-2 leading-7">{r.summary}</p>
            <p className="mt-auto pt-5 text-[15px] leading-6 text-muted">{r.status}</p>
          </article>
        </li>
      ))}
    </ul>
  );
}
