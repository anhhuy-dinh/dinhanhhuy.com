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
    <section id={id} aria-labelledby={`${id}-title`} className={`mx-auto flex max-w-content flex-col justify-center px-4 py-14 md:px-10 md:py-16 ${short ? "" : "md:min-h-[82vh]"}`}>
      <h2 id={`${id}-title`} data-reveal className="title mb-6 w-max max-w-full text-h2 font-semibold md:mb-8">{title}</h2>
      <div data-reveal className="glass rounded-[28px] p-6 md:p-10">{children}</div>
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
