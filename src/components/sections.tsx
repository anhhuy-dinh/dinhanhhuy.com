import Image from "next/image";
import { RichText, Row, Section } from "@/components/ui";
import { bio, education, experience, skillsGrouped } from "@/data/about";
import awards from "@/data/awards";
import patents from "@/data/patents";
import publications from "@/data/publications";
import service from "@/data/service";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="space-y-5 leading-7">
        {bio.map((paragraph, i) => <p key={i} data-reveal><RichText segments={paragraph} /></p>)}
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <div>
        {education.map(e => (
          <div key={e.degree} data-reveal className="grid items-center gap-x-12 gap-y-5 border-t border-line py-9 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-[220px_1fr]">
            {/* White tile: both logos are drawn for a white background */}
            <div className="flex h-36 w-[220px] items-center justify-center rounded-2xl bg-white p-5">
              <Image src={e.logo} alt={`${e.school} logo`} width={180} height={104} className="h-auto max-h-full w-auto max-w-full object-contain" />
            </div>
            <div>
              <p className="text-[15px] text-muted">{e.period}</p>
              <h3 className="mt-1 text-xl font-semibold leading-snug tracking-tight">{e.degree}</h3>
              <p className="mt-1">{e.school}</p>
              <ul className="mt-3 space-y-1 text-[15px] text-muted">
                {e.detail.map((line, i) => <li key={i}><RichText segments={line} /></li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// Show Huy's own name in bold inside an author list
function Authors({ names }: { names: string }) {
  return <>{names.split(/(Huy Dinh)/).map((part, i) => part === "Huy Dinh" ? <strong key={i} className="font-semibold text-ink">{part}</strong> : part)}</>;
}

export function Publications() {
  return (
    <Section id="publications" title="Publications">
      <div>
        {publications.map(p => (
          <Row key={p.title} label={<><span className="font-semibold text-ink">{p.year}</span><br />{p.venueShort}</>}>
            <h3 className="text-lg font-semibold leading-snug tracking-tight">{p.title}</h3>
            <p className="mt-2 text-[15px] leading-7 text-muted"><Authors names={p.authors} /></p>
            <p className="mt-1 text-[15px] leading-7">{p.venue}</p>
            {p.href && <a href={p.href} aria-label={`Read the paper: ${p.title}`} className="link mt-1 inline-block py-2 text-[15px] font-semibold">Read paper</a>}
          </Row>
        ))}
      </div>
    </Section>
  );
}

export function Patents() {
  return (
    <Section id="patents" title="Patents" short>
      <div>
        {patents.map(p => (
          <Row key={p.title} label={p.status}>
            <h3 className="text-lg font-semibold leading-snug tracking-tight">{p.title}</h3>
            <p className="mt-1 text-[15px] leading-7">{p.type}</p>
          </Row>
        ))}
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div>
        {experience.map(e => (
          <Row key={e.role} label={e.period}>
            <h3 className="text-lg font-semibold leading-snug tracking-tight">{e.role}</h3>
            <p className="mt-1 text-[15px] text-muted">{e.company}</p>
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
          </Row>
        ))}
      </div>
    </Section>
  );
}

export function Service() {
  return (
    <Section id="service" title="Service">
      <div>
        {service.map(g => (
          <Row key={g.group} label={<h3 className="font-semibold text-ink">{g.group}</h3>}>
            <ul className="space-y-2.5">
              {g.items.map(item => (
                <li key={item.name + item.year} className="flex justify-between gap-6 leading-7">
                  <span>{item.name}</span><span className="shrink-0 text-[15px] text-muted">{item.year}</span>
                </li>
              ))}
            </ul>
          </Row>
        ))}
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="space-y-8">
        {skillsGrouped.map(g => (
          <div key={g.group} data-reveal>
            <h3 className="mb-3 border-b border-line pb-2 font-semibold">{g.group}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map(s => (
                <li key={s.name} className="flex items-center gap-2 glass-chip rounded-full py-1.5 pl-2 pr-4 text-[15px]">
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
        ))}
      </div>
    </Section>
  );
}

export function Awards() {
  return (
    <Section id="awards" title="Awards">
      <div>
        {awards.map(a => (
          <Row key={a.title} label={a.year}>
            <h3 className="text-lg font-semibold leading-snug tracking-tight">{a.title}</h3>
            <p className="mt-2 leading-7 text-muted">{a.desc}</p>
          </Row>
        ))}
      </div>
    </Section>
  );
}
