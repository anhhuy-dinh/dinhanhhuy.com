"use client";
// Research cards; the round arrow opens a card to show its details, one card at a time
import { ArrowDown } from "lucide-react";
import { useState, type ReactNode } from "react";
import { TitleLink } from "@/components/ui";
import VideoPlayer from "@/components/VideoPlayer";
import research, { featured } from "@/data/research";

function Card({ id, title, open, onToggle, status, published = false, heading, media, children }: {
  id: string; title: string; open: boolean; onToggle: () => void; status: string; published?: boolean;
  heading: ReactNode; media?: ReactNode; children: ReactNode;
}) {
  return (
    <article className={`glass research-card relative h-full rounded-3xl p-6 ${media ? "grid gap-x-9 gap-y-6 sm:p-7 md:grid-cols-[46fr_54fr] md:items-center" : ""}`}>
      {media && <div className="card-details">{media}</div>}
      <div className="flex h-full flex-col">
        {heading}
        <div id={id} hidden={!open} className="card-details">{children}</div>
        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <p className={`text-[15px] leading-6 ${published ? "text-link" : "text-muted"}`}>{status}</p>
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            aria-controls={id}
            aria-label={`${open ? "Show less" : "Show more"} about ${title}`}
            className={`card-toggle ${open ? "" : "before:absolute before:inset-0 before:rounded-3xl"}`}
          >
            <ArrowDown size={19} aria-hidden />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function ResearchGallery() {
  const [openCard, setOpenCard] = useState<string | null>(null);
  const toggle = (title: string) => setOpenCard(current => (current === title ? null : title));
  const big = openCard === featured.title;
  return (
    <ul className="grid gap-5 sm:grid-cols-6 lg:grid-cols-12">
      <li data-reveal className={big ? "sm:col-span-6 lg:col-span-12" : "sm:col-span-3"}>
        <Card
          id="research-0"
          title={featured.title}
          open={big}
          onToggle={() => toggle(featured.title)}
          status={featured.status}
          published
          media={big && <VideoPlayer id={featured.videoId} title={`${featured.title}: ${featured.subtitle}`} cover={featured.cover} />}
          heading={
            <>
              <h3 className={`font-semibold tracking-tight ${big ? "text-[22px] leading-8" : "text-lg leading-7"}`}>
                {big ? <TitleLink href={featured.href}>{featured.title}</TitleLink> : featured.title}
              </h3>
              <p className={big ? "font-semibold leading-7" : "mt-2 leading-7"}>{featured.subtitle}</p>
            </>
          }
        >
          <p className="mt-3 text-[15px] leading-[1.7] text-muted">{featured.abstract}</p>
        </Card>
      </li>
      {research.map((r, i) => (
        <li key={r.title} data-reveal className={big ? "sm:col-span-2 lg:col-span-4" : "sm:col-span-3"}>
          <Card
            id={`research-${i + 1}`}
            title={r.title}
            open={openCard === r.title}
            onToggle={() => toggle(r.title)}
            status={r.status}
            heading={<h3 className="text-lg font-semibold leading-7 tracking-tight">{r.title}</h3>}
          >
            <p className="mt-2 leading-7">{r.summary}</p>
          </Card>
        </li>
      ))}
    </ul>
  );
}
