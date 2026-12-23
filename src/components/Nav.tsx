"use client";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";

const SECTIONS = ["About", "Research", "Education", "Publications", "Patents", "Experience", "Service", "Skills", "Awards"].map(label => ({
  label,
  id: label.toLowerCase(),
}));

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch { /* private browsing: keep it for this visit only */ }
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Highlight the section the reader is in
  useEffect(() => {
    const update = () => {
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const top = (id: string) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
      const passed = SECTIONS.filter(s => top(s.id) < 140); // just below the floating menu
      // The last sections can't scroll up to the menu: at the page end, keep the one that was clicked
      const clicked = SECTIONS.find(s => `#${s.id}` === window.location.hash && top(s.id) >= 0);
      setActive(atEnd ? (clicked ?? SECTIONS[SECTIONS.length - 1]).id : passed[passed.length - 1]?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const iconButton = "flex h-11 w-11 items-center justify-center rounded-full hover:bg-panel";

  return (
    <header className="sticky top-3 z-10 px-4 md:px-10">
      <div className="glass relative mx-auto flex h-16 max-w-[1080px] items-center gap-2 rounded-full pl-6 pr-3">
        <a href="#top" className="mr-auto flex min-h-11 items-center gap-2.5 text-lg font-semibold tracking-tight">
          <span className="logo-mark" aria-hidden /> Huy Dinh
        </a>
        <nav
          id="site-nav"
          aria-label="Sections"
          className={`${open ? "grid" : "hidden"} absolute inset-x-0 top-[calc(100%+8px)] grid-cols-2 gap-x-6 rounded-3xl border border-line bg-surface px-6 py-3 lg:static lg:mr-2 lg:flex lg:gap-5 lg:border-0 lg:bg-transparent lg:p-0`}
        >
          {SECTIONS.map(s => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={() => setOpen(false)}
              aria-current={active === s.id ? "location" : undefined}
              className={`py-3 lg:text-sm ${active === s.id ? "link" : "text-muted hover:text-ink"}`}
            >
              {s.label}
            </a>
          ))}
        </nav>
        <button type="button" onClick={toggleTheme} aria-label="Switch between light and dark" title="Switch between light and dark" className={iconButton}>
          <Moon size={20} className="icon-moon" aria-hidden />
          <Sun size={20} className="icon-sun" aria-hidden />
        </button>
        <button type="button" onClick={() => setOpen(v => !v)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-nav" className={`${iconButton} lg:hidden`}>
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </div>
    </header>
  );
}
