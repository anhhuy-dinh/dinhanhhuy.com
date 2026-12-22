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
export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto flex max-w-content flex-col justify-center px-6 py-16 md:min-h-[82vh] md:px-10 md:py-24">
      <h2 id={`${id}-title`} className="mb-8 text-h2 font-semibold text-title md:mb-12">{title}</h2>
      {children}
    </section>
  );
}

// Date on the left, content on the right
export function Row({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div className="grid gap-x-10 gap-y-1.5 border-t border-line py-7 first:border-t-0 first:pt-0 md:grid-cols-[215px_1fr]">
      <div className="text-[15px] leading-7 text-muted">{label}</div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
