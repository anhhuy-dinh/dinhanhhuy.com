// ─── Shared UI primitives ─────────────────────────────────────────────────────
import type { ReactNode } from "react";
import type { TextSegment } from "@/types";

// Text made of plain strings, bold parts and links (see src/data)
export function RichText({ segments }: { segments: TextSegment[] }) {
  return (
    <>
      {segments.map((seg, i) => {
        if (typeof seg === "string") return <span key={i}>{seg}</span>;
        if (seg.href) return <a key={i} href={seg.href} className="link">{seg.text}</a>;
        return <strong key={i} className="font-semibold">{seg.text}</strong>;
      })}
    </>
  );
}

// One topic, roughly one screen tall. Longer content simply scrolls.
export function Section({ id, title, short = false, children }: { id: string; title: string; short?: boolean; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`mx-auto flex max-w-content flex-col justify-center px-6 py-16 md:px-10 md:py-20 ${short ? "" : "md:min-h-[82vh]"}`}>
      <h2 id={`${id}-title`} data-reveal className="title mb-8 w-max max-w-full text-h2 font-semibold md:mb-12">{title}</h2>
      {children}
    </section>
  );
}

// Date on the left, content on the right
export function Row({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div data-reveal className="grid gap-x-10 gap-y-1.5 border-t border-line py-7 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-[215px_1fr]">
      <div className="text-[15px] leading-7 text-muted">{label}</div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

// Vertical line with a dot per entry. Date on the left (above the content on phones).
export function Timeline({ children }: { children: ReactNode }) {
  return <ol>{children}</ol>;
}

export function TimelineItem({ date, children }: { date: string; children: ReactNode }) {
  return (
    <li data-reveal className="group relative pb-12 pl-9 last:pb-0 md:grid md:grid-cols-[160px_1fr] md:gap-x-20 md:pl-0">
      <span aria-hidden className="absolute -bottom-2 left-[5px] top-2 w-0.5 bg-line group-last:hidden md:left-[199px]" />
      <span aria-hidden className="timeline-dot absolute left-0 top-2 h-3 w-3 rounded-full md:left-[194px]" />
      <p className="text-[15px] leading-7 text-muted">{date}</p>
      <div className="min-w-0">{children}</div>
    </li>
  );
}
