import Image from "next/image";
import portrait from "../../public/images/portrait-cutout.png";
import SocialLinks from "@/components/SocialLinks";
import { RichText } from "@/components/ui";
import { tagline } from "@/data/about";
import updates from "@/data/updates";
import type { Update } from "@/types";

const VISIBLE_UPDATES = 4;

function UpdateRow({ update }: { update: Update }) {
  return (
    <li className="grid gap-x-8 border-t border-line py-4 md:grid-cols-[110px_1fr]">
      <span className="text-[15px] leading-7 text-muted">{update.date}</span>
      <p className="leading-7"><RichText segments={update.desc} /></p>
    </li>
  );
}

export default function Hero() {
  return (
    <section id="top" className="mx-auto scroll-mt-28 max-w-content px-4 pb-10 pt-6 md:px-10 md:pb-14">
      <div className="grid overflow-hidden glass rounded-[28px] md:grid-cols-[58%_42%]">
        <div className="self-center px-6 py-9 md:py-12 md:pl-14 md:pr-4">
          <h1 className="text-hero font-semibold">Hi, I&apos;m <span className="title inline-block">Huy!</span></h1>
          <p className="mb-3 mt-4 text-balance text-lg font-semibold leading-snug">{tagline.role}</p>
          <p className="mb-7 max-w-[32em] leading-7">{tagline.summary}</p>
          <SocialLinks />
        </div>
        <div className="flex w-4/5 items-end justify-self-end rounded-tl-[100%] shape pt-3 md:w-full">
          <Image src={portrait} alt="Portrait of Huy Dinh, smiling and wearing amber glasses" priority sizes="(min-width: 768px) 490px, 80vw" className="h-auto w-full" />
        </div>
      </div>

      <h2 data-reveal className="title mb-5 mt-10 w-max text-[clamp(1.5rem,2.2vw,1.9rem)] font-semibold tracking-[-0.035em]">Latest updates</h2>
      <div data-reveal className="glass rounded-[28px] px-6 py-2 md:px-10">
      <ul className="[&>li:first-child]:border-t-0">{updates.slice(0, VISIBLE_UPDATES).map(u => <UpdateRow key={u.date} update={u} />)}</ul>
      <details className="group border-t border-line">
        <summary className="link w-max cursor-pointer list-none py-4 text-[15px] font-semibold group-open:hidden [&::-webkit-details-marker]:hidden">Earlier updates</summary>
        <ul className="[&>li:first-child]:border-t-0">{updates.slice(VISIBLE_UPDATES).map(u => <UpdateRow key={u.date} update={u} />)}</ul>
      </details>
      </div>
    </section>
  );
}
