import Image from "next/image";
import { EntryHead, RichText, Section, Timeline, TimelineItem } from "@/components/ui";
import { bio, education, experience } from "@/data/about";
import awards from "@/data/awards";
import patents from "@/data/patents";
import publications from "@/data/publications";
import research, { type ResearchProject } from "@/data/research";
import service from "@/data/service";
import skills from "@/data/skills";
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

// MOCK ONLY: an empty space marks where the real picture goes
function ProjectFigure({ project, large = false }: { project: ResearchProject; large?: boolean }) {
  return (
    <article data-reveal className={large ? "flex flex-col md:row-span-2" : ""}>
      <div className={`flex items-center justify-center rounded-2xl bg-photo p-6 text-center text-[15px] text-muted ${large ? "aspect-[4/3] md:aspect-auto md:flex-1" : "aspect-[16/9]"}`}>
        <span className="max-w-[17em]">{project.photo}</span>
      </div>
      <h3 className={`mt-4 font-semibold tracking-tight ${large ? "text-xl" : "text-[17px]"}`}>
        {project.href ? <a href={project.href} className="link">{project.title}</a> : project.title}
      </h3>
      <p className="mt-1 leading-7 text-muted">{project.summary}</p>
    </article>
  );
}

// Full width, unlike the other sections, so the pictures lead
export function Research() {
  return (
    <section id="research" aria-labelledby="research-title" className="mx-auto max-w-content px-6 pb-14 md:px-10">
      <div className="border-t border-line pt-12">
        <h2 id="research-title" data-reveal className="title mb-8 text-h2 font-semibold">Research</h2>
        <div className="grid gap-x-8 gap-y-9 md:grid-cols-[1.65fr_1fr]">
          {research.map((p, i) => <ProjectFigure key={p.title} project={p} large={i === 0} />)}
        </div>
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
      <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
        {skills.map(s => (
          <div key={s.group} data-reveal>
            <dt className="text-[17px] font-semibold leading-7 tracking-tight">{s.group}</dt>
            <dd className="mt-1 text-[15px] leading-7 text-muted">{s.items}</dd>
          </div>
        ))}
      </dl>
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
