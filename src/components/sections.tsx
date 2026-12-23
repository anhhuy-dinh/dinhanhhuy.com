import { PlayCircle } from "lucide-react";
import Image from "next/image";
import VideoPlayer from "@/components/VideoPlayer";
import { DATE_GRID, Entry, RichText, Section, Timeline, TimelineItem, TitleLink } from "@/components/ui";
import { bio, education, experience, skillsGrouped } from "@/data/about";
import awards from "@/data/awards";
import patents from "@/data/patents";
import publications from "@/data/publications";
import research, { featured } from "@/data/research";
import service from "@/data/service";
import type { ServiceGroup } from "@/types";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="space-y-5 leading-7">
        {bio.map((paragraph, i) => <p key={i} data-reveal><RichText segments={paragraph} /></p>)}
      </div>
    </Section>
  );
}

export function Research() {
  return (
    <Section id="research" title="Selected research" wide>
      <article data-reveal className="mb-5">
        <div className="glass research-card grid items-center gap-x-9 gap-y-6 rounded-3xl p-5 sm:p-7 md:grid-cols-[46fr_54fr]">
          <VideoPlayer id={featured.videoId} title={`${featured.title}: ${featured.subtitle}`} cover={featured.cover} />
          <div>
            <h3 className="text-[22px] font-semibold leading-8 tracking-tight"><TitleLink href={featured.href}>{featured.title}</TitleLink></h3>
            <p className="font-semibold leading-7">{featured.subtitle}</p>
            <p className="mt-3 text-[15px] leading-[1.7] text-muted">{featured.abstract}</p>
            <p className="mt-4 text-[15px] leading-6 text-link">{featured.status}</p>
          </div>
        </div>
      </article>
      <ul className="grid gap-5 md:grid-cols-3">
        {research.map(r => (
          <li key={r.title} data-reveal>
            <article className="glass research-card flex h-full flex-col rounded-3xl p-6">
              <h3 className="text-lg font-semibold leading-7 tracking-tight">{r.title}</h3>
              <p className="mt-2 leading-7">{r.summary}</p>
              <p className="mt-auto pt-5 text-[15px] leading-6 text-muted">{r.status}</p>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <Timeline>
        {education.map(e => (
          <TimelineItem key={e.degree} current={e.period.endsWith("Present")}>
            <Entry
              title={e.degree}
              date={e.period}
              aside={<Image src={e.logo} alt={`${e.school} logo`} width={e.logoWidth} height={110} className={`h-auto self-start ${e.logoDark ? "logo-light-on-dark" : ""}`} style={{ width: e.logoWidth * 0.86 }} />}
            >
              <p className="mt-2">{e.school}</p>
              <ul className="mt-2 space-y-1 text-[15px] text-muted">
                {e.detail.map((line, i) => <li key={i}><RichText segments={line} /></li>)}
              </ul>
            </Entry>
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  );
}

// Show Huy's own name in bold inside an author list
function Authors({ names }: { names: string }) {
  return <>{names.split(/(H\. Dinh)/).map((part, i) => part === "H. Dinh" ? <strong key={i} className="font-semibold text-ink">{part}</strong> : part)}</>;
}

export function Publications() {
  return (
    <Section id="publications" title="Publications">
      <div className="space-y-8">
        {publications.map(p => (
          <div key={p.title} data-reveal>
            <Entry title={<TitleLink href={p.href}>{p.title}</TitleLink>} date={p.year}>
              <p className="mt-1 text-[15px] leading-6 text-muted"><Authors names={p.authors} /></p>
              <p className="text-[15px] leading-6 text-muted">{p.venue}</p>
              {p.video && (
                <a href={p.video} aria-label={`Watch the video: ${p.title}`} className="link mt-1 inline-flex items-center gap-1.5 text-[15px] leading-7">
                  <PlayCircle size={17} aria-hidden /> Watch video
                </a>
              )}
            </Entry>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Patents() {
  return (
    <Section id="patents" title="Patents">
      {patents.map(p => (
        <div key={p.title} data-reveal>
          <Entry title={p.title} date={p.status}>
            <p className="text-[15px] leading-7 text-muted">{p.type}</p>
          </Entry>
        </div>
      ))}
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <Timeline>
        {experience.map(e => (
          <TimelineItem key={e.role} current={e.period.endsWith("Present")}>
            <Entry title={e.role} date={e.period}>
              <p className="text-[15px] leading-6 text-muted">{e.company}</p>
              {e.detail && <p className="mt-3 leading-7">{e.detail}</p>}
            </Entry>
            {e.courses && (
              <ul className="mt-3 space-y-2">
                {e.courses.map(c => (
                  <li key={c.name} className={DATE_GRID}>
                    <span>{c.name}</span><span className="block text-[15px] text-muted sm:text-right">{c.terms}</span>
                  </li>
                ))}
              </ul>
            )}
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  );
}

function ServiceItems({ items }: { items: ServiceGroup["items"] }) {
  return (
    <ul className="space-y-2">
      {items.map(item => (
        <li key={item.name + item.year} className={`flex justify-between gap-8 leading-7 ${DATE_GRID}`}>
          <span>{item.name}</span><span className="shrink-0 text-[15px] text-muted sm:text-right">{item.year}</span>
        </li>
      ))}
    </ul>
  );
}

const LATEST_YEAR = "2026";

export function Service() {
  return (
    <Section id="service" title="Service">
      <div className="space-y-9">
        {service.map(g => {
          const earlier = g.items.filter(item => !item.year.includes(LATEST_YEAR));
          return (
            <div key={g.group} data-reveal>
              <h3 className="mb-2 text-[17px] font-semibold leading-7 tracking-tight">{g.group}</h3>
              <ServiceItems items={g.items.filter(item => item.year.includes(LATEST_YEAR))} />
              {earlier.length > 0 && (
                <details className="group mt-2">
                  <summary className="link w-max cursor-pointer list-none py-1.5 text-[15px] group-open:hidden [&::-webkit-details-marker]:hidden">Show {earlier.length} more</summary>
                  <ServiceItems items={earlier} />
                </details>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}

// On a computer, boxes in a row have the same number of icon rows, so none looks half empty
const SKILL_LAYOUT = [
  { box: "lg:col-span-5", icons: "sm:grid-cols-3 lg:grid-cols-5" },
  { box: "lg:col-span-3", icons: "sm:grid-cols-3" },
  { box: "lg:col-span-2", icons: "sm:grid-cols-3 lg:grid-cols-2" },
  { box: "lg:col-span-3", icons: "sm:grid-cols-3 lg:grid-cols-2" },
  { box: "lg:col-span-2", icons: "sm:grid-cols-3 lg:grid-cols-2" },
];

export function Skills() {
  return (
    <Section id="skills" title="Skills" wide>
      <div className="grid gap-5 lg:grid-cols-5">
        {skillsGrouped.map((g, i) => (
          <div key={g.group} data-reveal className={SKILL_LAYOUT[i]?.box}>
            <div className="glass frame h-full rounded-3xl p-6">
              <h3 className="mb-4 text-lg font-semibold leading-7 tracking-tight">{g.group}</h3>
              <ul className={`grid grid-cols-2 gap-x-3 gap-y-3 sm:gap-x-4 ${SKILL_LAYOUT[i]?.icons ?? ""}`}>
                {g.items.map(s => (
                  <li key={s.name} className="flex items-center gap-2 text-sm leading-5 sm:gap-2.5 sm:text-[15px]">
                    {/* White dot behind the icon keeps dark logos visible in dark mode */}
                    <span className="flex h-7 w-7 shrink-0 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.icon} alt="" width={20} height={20} className="h-5 w-5 object-contain" />
                    </span>
                    {s.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Awards() {
  return (
    <Section id="awards" title="Awards">
      <div className="space-y-7">
        {awards.map(a => (
          <div key={a.title} data-reveal>
            <Entry title={<TitleLink href={a.href}>{a.title}</TitleLink>} date={a.year}>
              <p className="text-[15px] leading-7 text-muted">{a.desc}</p>
            </Entry>
          </div>
        ))}
      </div>
    </Section>
  );
}
