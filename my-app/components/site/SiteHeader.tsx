"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CLINIC, TREATMENTS, fresha } from "@/lib/tagged";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40">
      <div className={`overflow-hidden bg-ink text-blush/90 transition-all duration-500 ${scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100"}`}>
        <div className="mx-auto flex max-w-7xl sm:px-8 items-center justify-between gap-4 px-5 py-2 text-[12.5px]">
          <span className="hidden sm:inline">Open Fri &amp; Sat 10:00 to 19:00 · Sun 10:00 to 17:00</span>
          <span className="sm:hidden">Fri to Sun, by appointment</span>
          <a href={CLINIC.phoneHref} className="font-semibold text-blush hover:underline">
            Call {CLINIC.phoneDisplay}
          </a>
        </div>
      </div>

      <div className={`transition-all duration-500 ${scrolled ? "bg-sage/90 shadow-[0_18px_40px_-24px_rgba(31,46,41,0.7)] backdrop-blur-xl" : "bg-sage"}`}>
        <div className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 transition-all duration-500 sm:px-8 ${scrolled ? "py-2" : "py-3"}`}>
          <Link href="/" aria-label="Tagged Skin Clinic, home" className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/tagged-skin-clinic/logo-wordmark-light.png" alt="Tagged Skin Clinic" width={441} height={156} className={`w-auto transition-all duration-500 ${scrolled ? "h-10 sm:h-11" : "h-12 sm:h-14"}`} />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 font-display text-[14px] font-semibold text-blush lg:flex">
            <div className="relative" onMouseLeave={() => setMenu(false)}>
              <button
                type="button"
                className="flex items-center gap-1.5 hover:text-white"
                aria-expanded={menu}
                onClick={() => setMenu((m) => !m)}
                onMouseEnter={() => setMenu(true)}
              >
                Treatments
                <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor" aria-hidden><path d="M5.2 7.5l4.8 4.8 4.8-4.8" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg>
              </button>
              {menu && (
                <div className="absolute left-0 top-full pt-3">
                  <div className="w-72 rounded-[10px] bg-cream p-2 text-ink shadow-xl ring-1 ring-line">
                    {TREATMENTS.map((t) => (
                      <Link key={t.slug} href={`/treatments/${t.slug}`} className="block rounded-[8px] px-3 py-2.5 hover:bg-blush">
                        <span className="block font-semibold">{t.name}</span>
                        <span className="block text-[12.5px] font-normal text-ink/70">From {t.from}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <Link href="/#prices" className="relative py-1 transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-blush after:transition-transform after:duration-500 hover:text-white hover:after:scale-x-100">Prices</Link>
            <Link href="/#about" className="relative py-1 transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-blush after:transition-transform after:duration-500 hover:text-white hover:after:scale-x-100">About Karla</Link>
            <Link href="/#faqs" className="relative py-1 transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-blush after:transition-transform after:duration-500 hover:text-white hover:after:scale-x-100">FAQs</Link>
            <Link href="/#visit" className="relative py-1 transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-blush after:transition-transform after:duration-500 hover:text-white hover:after:scale-x-100">Visit</Link>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={fresha()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine hidden rounded-[10px] bg-blush px-5 py-3 font-display text-[12.5px] font-bold uppercase tracking-[0.1em] text-sage-deep transition-colors hover:bg-white sm:inline-flex"
            >
              Book a consultation
            </a>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] text-blush ring-1 ring-blush/40 lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-blush/20 bg-sage px-5 pb-6 pt-2 lg:hidden">
            <p className="pt-3 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-blush/70">Treatments</p>
            {TREATMENTS.map((t) => (
              <Link key={t.slug} href={`/treatments/${t.slug}`} onClick={() => setOpen(false)} className="flex justify-between border-b border-blush/15 py-3 text-blush">
                <span className="font-semibold">{t.name}</span>
                <span className="text-blush/75">From {t.from}</span>
              </Link>
            ))}
            {[
              ["Prices", "/#prices"],
              ["About Karla", "/#about"],
              ["FAQs", "/#faqs"],
              ["Visit", "/#visit"],
            ].map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="block border-b border-blush/15 py-3 font-semibold text-blush">
                {label}
              </Link>
            ))}
            <a href={fresha()} target="_blank" rel="noopener noreferrer" className="mt-5 flex justify-center rounded-[10px] bg-blush py-3.5 font-display text-[13px] font-bold uppercase tracking-[0.1em] text-sage-deep">
              Book a consultation
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
