import Image from "next/image";
import { EntryHead, RichText, Section, Timeline, TimelineItem } from "@/components/ui";
import { bio, education, experience, skillsGrouped } from "@/data/about";
import awards from "@/data/awards";
import patents from "@/data/patents";
import publications from "@/data/publications";
import research from "@/data/research";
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

// Full width, unlike the other sections: one column per topic
export function Research() {
  return (
    <section id="research" aria-labelledby="research-title" className="band">
      <div className="mx-auto max-w-content px-6 py-12 md:px-10">
        <h2 id="research-title" data-reveal className="title mb-8 text-h2 font-semibold">Selected research</h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {research.map(r => (
            <li key={r.title} data-reveal>
              <article className="glass research-card flex h-full flex-col rounded-3xl p-6">
                <h3 className="text-[17px] font-semibold leading-7 tracking-tight">
                  {/* The link covers the whole box */}
                  {r.href ? <a href={r.href} className="link before:absolute before:inset-0 before:rounded-3xl">{r.title}</a> : r.title}
                </h3>
                <p className="mt-2 leading-7">{r.summary}</p>
                {r.image && <Image src={r.image} alt={`Figure from the published paper: ${r.title}`} width={480} height={300} className="mt-4 h-auto w-full rounded-xl" />}
                <p className="mt-auto pt-5 text-[15px] leading-6 text-muted">{r.status}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <Timeline>
        {education.map(e => (
          <TimelineItem key={e.degree}>
            <EntryHead title={e.degree} date={e.period} />
            <div className="mt-2 flex flex-col-reverse gap-5 sm:flex-row sm:justify-between">
              <div>
                <p>{e.school}</p>
                <ul className="mt-2 space-y-1 text-[15px] text-muted">
                  {e.detail.map((line, i) => <li key={i}><RichText segments={line} /></li>)}
                </ul>
              </div>
              <div className="flex w-28 shrink-0 items-start sm:justify-end">
                <Image src={e.logo} alt={`${e.school} logo`} width={e.logoWidth} height={110} className={`h-auto ${e.logoDark ? "logo-light-on-dark" : ""}`} style={{ width: e.logoWidth * 0.86 }} />
              </div>
            </div>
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
            <EntryHead title={p.href ? <a href={p.href} className="link">{p.title}</a> : p.title} date={`${p.venueShort} ${p.year}`} />
            <p className="mt-1 text-[15px] leading-6 text-muted"><Authors names={p.authors} /></p>
            <p className="text-[15px] leading-6 text-muted">{p.venue}</p>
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
          <EntryHead title={p.title} date={p.status} />
          <p className="text-[15px] leading-7 text-muted">{p.type}</p>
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
          <TimelineItem key={e.role}>
            <EntryHead title={e.role} date={e.period} />
            <p className="text-[15px] leading-6 text-muted">{e.company}</p>
            {e.detail && <p className="mt-3 leading-7">{e.detail}</p>}
            {e.courses && (
              <ul className="mt-3 space-y-2">
                {e.courses.map(c => (
                  <li key={c.name} className="flex flex-wrap justify-between gap-x-6">
                    <span>{c.name}</span><span className="text-[15px] text-muted">{c.terms}</span>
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
        <li key={item.name + item.year} className="flex justify-between gap-8 leading-7">
          <span>{item.name}</span><span className="shrink-0 text-[15px] text-muted">{item.year}</span>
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

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-5 sm:grid-cols-2">
        {/* The first group is the longest, so it takes the full width */}
        {skillsGrouped.map((g, i) => (
          <div key={g.group} data-reveal className={i === 0 ? "sm:col-span-2" : ""}>
            <div className="glass frame h-full rounded-3xl p-6">
              <h3 className="mb-4 text-[17px] font-semibold leading-7 tracking-tight">{g.group}</h3>
              <ul className="flex flex-wrap gap-x-5 gap-y-3">
                {g.items.map(s => (
                  <li key={s.name} className="flex items-center gap-2 text-[15px]">
                    {/* White dot behind the icon keeps dark logos visible in dark mode */}
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.icon} alt="" width={18} height={18} className="h-[18px] w-[18px] object-contain" />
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
            <EntryHead title={a.href ? <a href={a.href} className="link">{a.title}</a> : a.title} date={a.year} />
            <p className="text-[15px] leading-7 text-muted">{a.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
