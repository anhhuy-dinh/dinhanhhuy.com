import Image from "next/image";
import portrait from "../../public/images/portrait-cutout.png";
import SocialLinks from "@/components/SocialLinks";
import { RichText } from "@/components/ui";
import { tagline } from "@/data/about";
import updates from "@/data/updates";
import type { Update } from "@/types";

const VISIBLE_UPDATES = 5;

function UpdateRow({ update }: { update: Update }) {
  return (
    <li className="grid gap-x-6 md:grid-cols-[80px_1fr]">
      <span className="text-[15px] leading-7 text-muted">{update.date}</span>
      <p className="leading-7"><RichText segments={update.desc} /></p>
    </li>
  );
}

export default function Hero() {
  return (
    <section id="top" className="mx-auto scroll-mt-28 max-w-content px-6 pb-12 pt-8 md:px-10">
      <div className="grid gap-y-8 md:grid-cols-[48%_52%]">
        <div className="self-center md:py-6 md:pr-8">
          <h1 className="text-hero font-semibold">Hi, I&apos;m <span className="title inline-block">Huy!</span></h1>
          <p className="mb-3 mt-6 text-balance text-xl font-semibold leading-snug">{tagline.role}</p>
          <p className="mb-7 max-w-[32em] leading-7">{tagline.summary}</p>
          <SocialLinks />
        </div>
        {/* The portrait sits on top of the soft shape, so the head can rise above it */}
        <div className="relative w-4/5 justify-self-end md:w-full">
          <div aria-hidden className="shape absolute inset-x-0 bottom-0 top-[13%] rounded-[36px] rounded-tl-[100%]" />
          <Image src={portrait} alt="Portrait of Huy Dinh, smiling and wearing amber glasses" priority sizes="(min-width: 768px) 580px, 80vw" className="portrait relative h-auto w-full" />
        </div>
      </div>

      <div className="mt-14 grid gap-x-10 gap-y-6 md:grid-cols-[248px_1fr]">
        <h2 data-reveal className="title text-h2 font-semibold">Latest updates</h2>
        <div data-reveal>
          <ul className="space-y-3">{updates.slice(0, VISIBLE_UPDATES).map(u => <UpdateRow key={u.date} update={u} />)}</ul>
          <details className="group mt-3">
            <summary className="link w-max cursor-pointer list-none py-1.5 text-[15px] group-open:hidden [&::-webkit-details-marker]:hidden">Earlier updates</summary>
            <ul className="space-y-3">{updates.slice(VISIBLE_UPDATES).map(u => <UpdateRow key={u.date} update={u} />)}</ul>
          </details>
        </div>
      </div>
    </section>
  );
}
