import { FiFileText, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { SiGooglescholar } from "react-icons/si";
import { EMAIL } from "@/data/about";

const LINKS = [
  { label: "Email", href: `mailto:${EMAIL}`, Icon: FiMail },
  { label: "GitHub", href: "https://github.com/anhhuy-dinh", Icon: FiGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/anh-huy-dinh-534364250/", Icon: FiLinkedin },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=4biuKawAAAAJ", Icon: SiGooglescholar },
  { label: "CV", href: "/Huy_CV.pdf", Icon: FiFileText },
];

export default function SocialLinks() {
  const box = "flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-surface transition-opacity hover:opacity-80";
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
