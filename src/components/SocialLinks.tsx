import { FiFileText, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { GraduationCap } from "lucide-react";
import { EMAIL } from "@/data/about";

const LINKS = [
  { label: "Email", href: `mailto:${EMAIL}`, Icon: FiMail },
  { label: "GitHub", href: "https://github.com/anhhuy-dinh", Icon: FiGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/huy-dinh-534364250/", Icon: FiLinkedin },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=4biuKawAAAAJ", Icon: GraduationCap },
  { label: "CV", href: "/Huy_CV.pdf", Icon: FiFileText },
];

export default function SocialLinks() {
  const box = "flex h-11 w-11 items-center justify-center rounded-full bg-[var(--title-a)] text-white transition-transform hover:-translate-y-0.5";
  return (
    <div className="flex flex-wrap gap-2">
      {LINKS.map(({ label, href, Icon }) => (
        <a key={label} href={href} aria-label={label} title={label} className={box}>
          <Icon size={19} aria-hidden />
        </a>
      ))}
    </div>
  );
}
