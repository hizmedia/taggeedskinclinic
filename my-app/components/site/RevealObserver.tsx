"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Adds .is-in to every [data-reveal] / [data-stagger] element as it scrolls into view (once).
// It is rendered at the end of each page (inside SiteFooter), so it only starts after that
// page has hydrated and never changes the DOM React is still hydrating.
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    const scan = () => document.querySelectorAll("[data-reveal]:not(.is-in), [data-stagger]:not(.is-in)").forEach((el) => io.observe(el));

    // Rendered as the last element of each page, so this effect runs once that page has hydrated.
    const raf = requestAnimationFrame(scan);
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
