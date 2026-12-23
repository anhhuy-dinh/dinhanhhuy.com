"use client";
import { useEffect } from "react";

// Fades in [data-reveal] elements as they scroll into view, once each.
// Everything is visible in the HTML; only parts still below the screen get hidden here,
// so the page stays readable without JavaScript or with reduced motion.
export default function RevealOnScroll() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))
      .filter(el => el.getBoundingClientRect().top > window.innerHeight);
    waiting.forEach(el => { el.dataset.reveal = "waiting"; });

    const observer = new IntersectionObserver(entries => {
      entries.filter(e => e.isIntersecting).forEach((entry, i) => {
        const el = entry.target as HTMLElement;
        el.style.transitionDelay = `${Math.min(i, 4) * 70}ms`;
        el.dataset.reveal = "shown";
        observer.unobserve(el);
      });
    }, { rootMargin: "0px 0px -6% 0px" });
    waiting.forEach(el => observer.observe(el));

    return () => {
      observer.disconnect();
      waiting.forEach(el => { el.dataset.reveal = ""; });
    };
  }, []);
  return null;
}
