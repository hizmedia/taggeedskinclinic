import RevealObserver from "@/components/site/RevealObserver";
import Link from "next/link";
import { CLINIC, TREATMENTS, fresha } from "@/lib/tagged";

export default function SiteFooter() {
  return (
    <footer className="bg-ink text-blush/85">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:grid-cols-2 sm:px-8 lg:grid-cols-4" data-stagger>
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/tagged-skin-clinic/logo-wordmark-light.png" alt="Tagged Skin Clinic" width={441} height={156} className="h-14 w-auto" />
          <p className="mt-4 text-[14px] leading-relaxed">
            Specialist DPN, skin tag and blemish removal in Marylebone, London. Black-owned and woman-owned.
          </p>
          <div className="mt-4 flex gap-4 text-[13.5px] font-semibold text-blush">
            <a href={CLINIC.instagram} target="_blank" rel="noopener noreferrer" className="hover:underline">Instagram</a>
            <a href={CLINIC.tiktok} target="_blank" rel="noopener noreferrer" className="hover:underline">TikTok</a>
            <a href={CLINIC.facebook} target="_blank" rel="noopener noreferrer" className="hover:underline">Facebook</a>
          </div>
        </div>
        <div>
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-blush">Treatments</p>
          <ul className="mt-4 space-y-2 text-[14px]">
            {TREATMENTS.map((t) => (
              <li key={t.slug}><Link href={`/treatments/${t.slug}`} className="hover:text-white hover:underline">{t.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-blush">Visit</p>
          <address className="mt-4 text-[14px] not-italic leading-relaxed">
            {CLINIC.name}<br />{CLINIC.street}<br />{CLINIC.city} {CLINIC.postcode}
          </address>
          <ul className="mt-3 space-y-1 text-[14px]">
            {CLINIC.hours.map((h) => (
              <li key={h.days}><span className="text-blush">{h.days}</span>: {h.time}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-blush">Contact</p>
          <ul className="mt-4 space-y-2 text-[14px]">
            <li><a href={CLINIC.phoneHref} className="hover:underline">{CLINIC.phoneDisplay}</a></li>
            <li><a href={`mailto:${CLINIC.email}`} className="hover:underline">{CLINIC.email}</a></li>
          </ul>
          <a href={fresha()} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex rounded-[10px] bg-blush px-5 py-3 font-display text-[12.5px] font-bold uppercase tracking-[0.1em] text-sage-deep hover:bg-white">
            Book on Fresha
          </a>
        </div>
      </div>
      <div className="border-t border-blush/15">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-5 py-5 sm:px-8 text-[12.5px] text-blush/70">
          <span>© 2026 Tagged Skin Clinic. Cosmetic treatments by a VTCT-qualified practitioner.</span>
          <span>Site by <a href="https://hizmedia.com" className="underline">Hizmedia</a></span>
        </div>
      </div>
    <RevealObserver />
    </footer>
  );
}
