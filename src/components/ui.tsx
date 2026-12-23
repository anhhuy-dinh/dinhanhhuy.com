// ─── Shared UI primitives ─────────────────────────────────────────────────────
import { ArrowUpRight } from "lucide-react";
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

// Title on the left (stays in view while its content scrolls), content on the right.
// wide: title on top, content across the full width.
export function Section({ id, title, wide = false, children }: { id: string; title: string; wide?: boolean; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="band">
      <div className={`mx-auto max-w-content px-6 py-12 md:px-10 ${wide ? "" : "grid gap-x-10 gap-y-7 md:grid-cols-[248px_1fr]"}`}>
        <div className={wide ? "mb-8" : "self-start md:sticky md:top-24"}>
          <h2 id={`${id}-title`} data-reveal className="title text-h2 font-semibold">{title}</h2>
        </div>
        <div className={`min-w-0 ${wide ? "" : "md:pt-1.5"}`}>{children}</div>
      </div>
    </section>
  );
}

// Linked title: normal text color, with a small colored arrow
export function TitleLink({ href, cover = false, children }: { href?: string; cover?: boolean; children: string }) {
  if (!href) return <>{children}</>;
  const cut = children.lastIndexOf(" ") + 1;
  return (
    <a href={href} className={`title-link ${cover ? "before:absolute before:inset-0 before:rounded-3xl" : ""}`}>
      {children.slice(0, cut)}
      {/* Keeps the arrow on the same line as the last word */}
      <span className="whitespace-nowrap">{children.slice(cut)}<ArrowUpRight size={18} aria-hidden className="title-arrow ml-0.5 inline-block align-[-3px]" /></span>
    </a>
  );
}

// Entry title with its date on the right (under the title on phones)
export function EntryHead({ title, date }: { title: ReactNode; date: string }) {
  return (
    <div className="flex flex-col justify-between gap-x-8 sm:flex-row">
      <h3 className="text-[17px] font-semibold leading-7 tracking-tight">{title}</h3>
      <p className="shrink-0 text-[15px] leading-7 text-muted">
        {date.endsWith("Present") ? <>{date.slice(0, -"Present".length)}<span className="font-semibold text-ink">Present</span></> : date}
      </p>
    </div>
  );
}

// Vertical line with a dot per entry
export function Timeline({ children }: { children: ReactNode }) {
  return <ol>{children}</ol>;
}

export function TimelineItem({ current = false, children }: { current?: boolean; children: ReactNode }) {
  return (
    <li data-reveal className="group relative pb-10 pl-9 last:pb-0">
      <span aria-hidden className="absolute -bottom-2 left-[5px] top-2 w-0.5 bg-line group-last:hidden" />
      <span aria-hidden data-current={current} className="timeline-dot absolute left-0 top-2 h-3 w-3 rounded-full" />
      {children}
    </li>
  );
}
