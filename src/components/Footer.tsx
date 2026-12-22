import SocialLinks from "@/components/SocialLinks";
import { EMAIL } from "@/data/about";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-content px-6 pb-10 md:px-10">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t border-line pt-8">
        <div>
          <a href={`mailto:${EMAIL}`} className="link text-lg font-semibold [overflow-wrap:anywhere]">{EMAIL}</a>
          <p className="mt-3 text-sm text-muted">© 2026 Huy Dinh</p>
        </div>
        <SocialLinks />
      </div>
    </footer>
  );
}
