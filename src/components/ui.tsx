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

// Title on the left (stays in view while its content scrolls), content on the right
export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-content px-6 pb-14 md:px-10">
      <div className="grid gap-x-12 gap-y-7 border-t border-line pt-12 md:grid-cols-[220px_1fr]">
        <div className="self-start md:sticky md:top-24">
          <h2 id={`${id}-title`} data-reveal className="title text-h2 font-semibold">{title}</h2>
        </div>
        <div className="min-w-0 md:pt-1">{children}</div>
      </div>
    </section>
  );
}

// Entry title with its date on the right (under the title on phones)
export function EntryHead({ title, date }: { title: ReactNode; date: string }) {
  return (
    <div className="flex flex-col justify-between gap-x-8 sm:flex-row">
      <h3 className="text-[17px] font-semibold leading-7 tracking-tight">{title}</h3>
      <p className="shrink-0 text-[15px] leading-7 text-muted">{date}</p>
    </div>
  );
}

// Vertical line with a dot per entry
export function Timeline({ children }: { children: ReactNode }) {
  return <ol>{children}</ol>;
}

export function TimelineItem({ children }: { children: ReactNode }) {
  return (
    <li data-reveal className="group relative pb-10 pl-9 last:pb-0">
      <span aria-hidden className="absolute -bottom-2 left-[5px] top-2 w-0.5 bg-line group-last:hidden" />
      <span aria-hidden className="timeline-dot absolute left-0 top-2 h-3 w-3 rounded-full" />
      {children}
    </li>
  );
}
