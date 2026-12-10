import Link from "next/link";
import MockBar from "@/components/site/MockBar";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import PriceList from "@/components/site/PriceList";
import { SITE_URL } from "@/lib/meta";
import { BLEMISH_PRICES, CLINIC, DPN_PRICES, FOLLOW_UP, HOME_FAQS, TREATMENTS, fresha } from "@/lib/tagged";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["HealthAndBeautyBusiness", "BeautySalon"],
  name: CLINIC.name,
  url: "https://www.taggedskinclinic.com/",
  telephone: "+447715061470",
  email: CLINIC.email,
  image: `${SITE_URL}/clinic-images/karla-treating.jpg`,
  priceRange: "£30 to £220",
  address: { "@type": "PostalAddress", streetAddress: CLINIC.street, addressLocality: CLINIC.city, postalCode: CLINIC.postcode, addressCountry: "GB" },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Friday", "Saturday"], opens: "10:00", closes: "19:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday"], opens: "10:00", closes: "17:00" },
  ],
  sameAs: [CLINIC.instagram, CLINIC.tiktok, CLINIC.facebook, CLINIC.freshaProfile],
  founder: { "@type": "Person", name: CLINIC.founder },
};

const steps = [
  { n: "01", t: "Book a £30 consultation", d: "On Fresha, in under a minute. The fee comes off your treatment if you go ahead." },
  { n: "02", t: "Assessment and a test spot", d: "We check your skin, talk through your history and, where suitable, remove one small blemish so you know how it feels." },
  { n: "03", t: "Treatment, booked by time", d: "Sessions are charged by time, not by the number of spots, so we treat as many as is safe in your appointment." },
  { n: "04", t: "Free 6-week follow-up", d: "We check how your skin has healed and talk through anything you would like done next." },
];

const pillars = [
  { t: "A specialist, not a salon menu", d: "Blemish removal is all we do: DPN, skin tags, milia, blood spots and thread veins.", icon: "M12 3l2.4 5.6L20 9.3l-4.3 3.9 1.2 5.8L12 16.1 7.1 19l1.2-5.8L4 9.3l5.6-.7z" },
  { t: "Made for every skin tone", d: "Advanced electrolysis treats each spot individually, with no lasers, so it suits deeper skin tones.", icon: "M12 21a8 8 0 100-16 8 8 0 000 16zM12 5v16" },
  { t: "Charged by time, not by spot", d: "Clear prices from £30, booked on Fresha. No surprises at the end of your appointment.", icon: "M12 7v5l3 2M12 21a9 9 0 100-18 9 9 0 000 18z" },
];

const ribbon = ["DPN removal", "Skin tags", "Milia", "Blood spots", "Thread veins", "All skin tones", "Marylebone, W1"];

const eyebrow = "eyebrow-line font-display text-[11.5px] font-bold uppercase tracking-[0.24em]";
const h2 = "font-display text-[34px] font-semibold leading-[1.05] tracking-[-0.02em] text-ink sm:text-[46px]";
const btnSage = "btn-shine inline-flex items-center gap-3 rounded-[10px] bg-sage px-7 py-4 font-display text-[12.5px] font-bold uppercase tracking-[0.14em] text-white shadow-[0_18px_36px_-16px_rgba(70,110,97,0.85)] transition-all duration-500 hover:-translate-y-0.5 hover:bg-sage-deep";
const btnGhost = "inline-flex items-center gap-3 rounded-[10px] border border-ink/15 bg-white/40 px-7 py-4 font-display text-[12.5px] font-bold uppercase tracking-[0.14em] text-ink backdrop-blur transition-all duration-500 hover:-translate-y-0.5 hover:border-sage hover:text-sage";
const arrow = <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M4 10h12M11 5l5 5-5 5" /></svg>;
const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <MockBar />
      <SiteHeader />

      <main className="flex-1 overflow-x-clip">
        {/* HERO */}
        <section className="grain relative isolate overflow-hidden bg-mesh-dark text-blush">
          <div aria-hidden className="bg-grid light" />
          <div aria-hidden className="drift pointer-events-none absolute -left-32 top-1/3 h-[460px] w-[460px] rounded-full bg-sage/50 blur-[110px]" />
          <div aria-hidden className="drift pointer-events-none absolute right-[-120px] top-[-80px] h-[420px] w-[420px] rounded-full bg-rose/35 blur-[120px]" style={{ animationDelay: "-6s" }} />
          <div aria-hidden className="watermark light pointer-events-none absolute -bottom-6 left-[-2vw] select-none">Tagged</div>

          <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 pb-24 pt-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pb-32 lg:pt-24">
            <div>
              <p data-reveal className={`${eyebrow} text-blush/70`}>Specialist blemish removal · Marylebone, W1</p>
              <h1 data-reveal style={d(120)} className="mt-7 font-display text-[44px] font-semibold leading-[0.98] tracking-[-0.035em] text-white sm:text-[64px] lg:text-[76px]">
                DPN &amp; skin tag removal in London,
                <span className="mt-3 block bg-gradient-to-r from-blush via-[#e9c9cf] to-[#b9d3c8] bg-clip-text font-serif text-[1.04em] font-medium italic tracking-[-0.01em] text-transparent">from someone who&apos;s been there.</span>
              </h1>
              <p data-reveal style={d(240)} className="mt-8 max-w-xl text-[17.5px] leading-[1.8] text-blush/75">
                Safe, non-surgical removal of DPN, skin tags, milia, blood spots and thread veins with advanced electrolysis, suitable for all skin tones. Founded by Karla, who started her own DPN journey as a client.
              </p>
              <div data-reveal style={d(360)} className="mt-10 flex flex-wrap gap-3">
                <a href={fresha("s:25787232")} target="_blank" rel="noopener noreferrer" className="btn-shine inline-flex items-center gap-3 rounded-[10px] bg-blush px-7 py-4 font-display text-[12.5px] font-bold uppercase tracking-[0.14em] text-sage-deep shadow-[0_20px_40px_-18px_rgba(246,232,234,0.5)] transition-all duration-500 hover:-translate-y-0.5 hover:bg-white">Book a £30 consultation {arrow}</a>
                <a href="#prices" className="inline-flex items-center gap-3 rounded-[10px] border border-blush/30 bg-white/5 px-7 py-4 font-display text-[12.5px] font-bold uppercase tracking-[0.14em] text-blush backdrop-blur transition-all duration-500 hover:-translate-y-0.5 hover:border-blush hover:bg-white/10">See prices</a>
              </div>
              <dl data-stagger className="mt-14 grid max-w-xl grid-cols-3 divide-x divide-blush/15 border-t border-blush/15 pt-7">
                {[
                  ["£30", "Consultation, off your treatment"],
                  ["5.0★", "Rated on Fresha"],
                  ["6 wks", "Free follow-up included"],
                ].map(([k, v]) => (
                  <div key={k} className="px-4 first:pl-0">
                    <dt className="font-serif text-[34px] font-medium leading-none text-white sm:text-[42px]">{k}</dt>
                    <dd className="mt-2 text-[12.5px] leading-snug text-blush/60">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative mx-auto w-full max-w-[480px]">
              <div aria-hidden className="absolute -inset-4 rounded-t-[999px] rounded-b-[14px] border border-blush/25" />
              <div aria-hidden className="absolute -inset-9 rounded-t-[999px] rounded-b-[18px] border border-blush/10" />
              <div data-reveal="clip" style={d(200)} className="relative overflow-hidden rounded-t-[999px] rounded-b-[10px] shadow-[0_60px_100px_-40px_rgba(0,0,0,0.7)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/clinic-images/karla-treating.jpg" alt="Karla treating a client at Tagged Skin Clinic" width={909} height={515} className="kenburns aspect-[4/5] w-full object-cover object-[35%_50%]" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
              </div>
              <div data-reveal="left" style={d(700)} className="absolute -left-4 bottom-12 sm:-left-14">
                <div className="float-y w-[260px] rounded-[10px] bg-cream/90 p-5 text-ink shadow-[0_24px_50px_-24px_rgba(0,0,0,0.55)] ring-1 ring-white/60 backdrop-blur-md">
                  <p className="text-[13px] tracking-[0.2em] text-rose">★★★★★</p>
                  <p className="mt-2 font-serif text-[20px] italic leading-snug">&ldquo;{CLINIC.review.quote}&rdquo;</p>
                  <p className="mt-2 text-[12px] uppercase tracking-[0.14em] text-ink/55">{CLINIC.review.author} · Fresha</p>
                </div>
              </div>
              <div data-reveal="right" style={d(900)} className="absolute -right-3 top-[22%] sm:-right-8">
                <div className="float-y rounded-full bg-sage px-5 py-3 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-blush shadow-xl ring-1 ring-blush/30" style={{ animationDelay: "1.5s" }}>
                  VTCT qualified
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RIBBON */}
        <div className="marquee overflow-hidden border-y border-sage-deep bg-sage py-5 text-blush" aria-hidden>
          <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
            {[...ribbon, ...ribbon, ...ribbon, ...ribbon].map((r, i) => (
              <span key={i} className="flex items-center gap-10 font-serif text-[26px] italic">
                {r}<span className="text-[14px] not-italic text-blush/50">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* TREATMENTS */}
        <section id="treatments" className="grain relative isolate overflow-hidden bg-mesh-blush">
          <div aria-hidden className="bg-grid" />
          <div aria-hidden className="watermark pointer-events-none absolute -right-10 top-6 select-none">Treatments</div>
          <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p data-reveal className={`${eyebrow} text-rose`}>Treatments</p>
                <h2 data-reveal style={d(100)} className={`mt-5 ${h2}`}>What we remove</h2>
              </div>
              <p data-reveal style={d(200)} className="max-w-sm text-[16px] leading-relaxed text-ink/65">Blemish removal isn&apos;t an add-on here. It&apos;s all we do.</p>
            </div>
            <div data-stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TREATMENTS.map((t, i) => (
                <Link key={t.slug} href={`/treatments/${t.slug}`} className={`group relative block overflow-hidden rounded-[10px] bg-ink ${i === 0 ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.image} alt={t.imageAlt} className={`w-full object-cover opacity-90 transition-all duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] group-hover:opacity-100 ${i === 0 ? "aspect-[4/3] lg:aspect-auto lg:h-full" : "aspect-[4/3]"}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <p className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-blush/85">From {t.from}</p>
                    <h3 className={`mt-2 font-display font-semibold text-white ${i === 0 ? "text-[28px] sm:text-[34px]" : "text-[22px]"}`}>{t.name}</h3>
                    <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-white/80">{t.short}</p>
                    <span className="mt-4 inline-flex items-center gap-2 font-display text-[11.5px] font-bold uppercase tracking-[0.16em] text-blush transition-all duration-500 group-hover:gap-3">Learn more {arrow}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* PILLARS */}
        <section className="relative overflow-hidden bg-mesh-cream">
          <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:py-32">
            <div className="relative h-[460px] sm:h-[560px]">
              <div data-reveal="clip" className="absolute left-0 top-0 h-[78%] w-[68%] overflow-hidden rounded-t-[999px] rounded-b-[10px] shadow-[0_40px_80px_-40px_rgba(31,46,41,0.55)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/clinic-images/treatment-probe.jpg" alt="Advanced electrolysis probe used for blemish removal" className="h-full w-full object-cover" />
              </div>
              <div data-reveal="clip" style={d(250)} className="absolute bottom-0 right-0 h-[58%] w-[52%] overflow-hidden rounded-[10px] ring-8 ring-cream shadow-[0_40px_80px_-40px_rgba(31,46,41,0.55)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/clinic-images/clinic-chair.jpg" alt="The treatment chair at Tagged Skin Clinic" className="h-full w-full object-cover" />
              </div>
              <div data-reveal="zoom" style={d(500)} className="absolute right-[8%] top-[10%] flex h-28 w-28 flex-col items-center justify-center rounded-full bg-sage text-center text-blush shadow-xl">
                <span className="font-serif text-[30px] italic leading-none">5</span>
                <span className="mt-1 font-display text-[9.5px] font-bold uppercase tracking-[0.16em]">treatments,<br />one focus</span>
              </div>
            </div>
            <div>
              <p data-reveal className={`${eyebrow} text-rose`}>Why Tagged</p>
              <h2 data-reveal style={d(100)} className={`mt-5 ${h2}`}>Calm, precise care for the marks <span className="font-serif font-medium italic text-sage">that bother you.</span></h2>
              <p data-reveal style={d(200)} className="mt-6 max-w-xl text-[17px] leading-[1.8] text-ink/70">
                A private treatment room on Crawford Street, one practitioner who has been in your chair, and a method chosen for its precision on every skin tone.
              </p>
              <ol data-stagger className="mt-10 space-y-4">
                {pillars.map((p, i) => (
                  <li key={p.t} className="group flex gap-5 rounded-[10px] bg-white/70 p-6 ring-1 ring-line backdrop-blur transition-all duration-500 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_30px_60px_-40px_rgba(31,46,41,0.5)]">
                    <span className="font-serif text-[34px] italic leading-none text-sage/60 transition-colors group-hover:text-sage">0{i + 1}</span>
                    <div>
                      <h3 className="font-display text-[18px] font-semibold text-ink">{p.t}</h3>
                      <p className="mt-2 text-[15px] leading-[1.7] text-ink/65">{p.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* STATEMENT */}
        <section className="parallax-photo relative isolate" style={{ backgroundImage: "url(/clinic-images/in-treatment.jpg)" }}>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/30" />
          <div className="relative mx-auto flex min-h-[460px] max-w-7xl items-center px-5 py-24 sm:px-8 lg:min-h-[560px]">
            <div className="max-w-2xl">
              <p data-reveal className={`${eyebrow} text-blush/70`}>Advanced electrolysis</p>
              <p data-reveal style={d(120)} className="mt-6 font-serif text-[40px] italic leading-[1.1] text-white sm:text-[60px]">Precision, one spot at a time.</p>
              <p data-reveal style={d(240)} className="mt-6 max-w-lg text-[16.5px] leading-[1.8] text-blush/80">A fine probe and a short burst of heat treat each blemish individually: no cutting, no stitches, no lasers.</p>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="grain relative isolate overflow-hidden bg-mesh-sage text-blush">
          <div aria-hidden className="bg-grid light" />
          <div aria-hidden className="drift pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-blush/15 blur-[120px]" />
          <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
            <p data-reveal className={`${eyebrow} text-blush/75`}>How it works</p>
            <h2 data-reveal style={d(100)} className="mt-5 max-w-2xl font-display text-[34px] font-semibold leading-[1.05] tracking-[-0.02em] text-white sm:text-[46px]">
              Four steps, <span className="font-serif font-medium italic text-blush">no surprises.</span>
            </h2>
            <div data-reveal="fade" className="relative mt-16">
              <div aria-hidden className="draw-line absolute left-0 right-0 top-[27px] hidden h-px bg-blush/30 lg:block" />
              <ol data-stagger className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                {steps.map((s) => (
                  <li key={s.n}>
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#3d6155] font-serif text-[24px] italic text-blush ring-1 ring-blush/40 shadow-[0_0_0_8px_rgba(246,232,234,0.06)]">{s.n}</span>
                    <h3 className="mt-6 font-display text-[18px] font-semibold text-white">{s.t}</h3>
                    <p className="mt-3 text-[15px] leading-[1.75] text-blush/80">{s.d}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* PRICES */}
        <section id="prices" className="relative isolate scroll-mt-24 overflow-hidden bg-mesh-cream">
          <div aria-hidden className="bg-grid" />
          <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <p data-reveal className={`${eyebrow} text-rose`}>Prices</p>
                <h2 data-reveal style={d(100)} className={`mt-5 ${h2}`}>Clear prices, <span className="font-serif font-medium italic text-sage">booked on Fresha.</span></h2>
              </div>
              <p data-reveal style={d(200)} className="max-w-xl text-[16.5px] leading-[1.8] text-ink/70 lg:justify-self-end">Every new client starts with a consultation. Treatments are charged by time, so you pay for the session, not per spot.</p>
            </div>
            <div data-stagger className="mt-14 grid gap-6 lg:grid-cols-2">
              <PriceList title="DPN removal" items={DPN_PRICES} />
              <PriceList title="Skin tags, milia, blood spots and thread veins" items={BLEMISH_PRICES} />
            </div>
            <div data-reveal className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[10px] bg-blush px-7 py-6">
              <p className="text-[15px] text-ink"><b className="font-display">{FOLLOW_UP.name}: {FOLLOW_UP.price}.</b> {FOLLOW_UP.detail}</p>
              <a href={fresha()} target="_blank" rel="noopener noreferrer" className={btnSage}>See all times {arrow}</a>
            </div>
          </div>
        </section>

        {/* IS IT DPN */}
        <section className="grain relative isolate overflow-hidden bg-mesh-blush">
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
            <div data-reveal="clip" className="mx-auto w-full max-w-[520px] overflow-hidden rounded-t-[999px] rounded-b-[10px] shadow-[0_40px_80px_-40px_rgba(31,46,41,0.55)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/clinic-images/dpn-temple.jpg" alt="DPN spots around the temple and ear on deeper skin" className="aspect-[4/5] w-full object-cover transition-transform duration-[2000ms] hover:scale-105" />
            </div>
            <div>
              <p data-reveal className={`${eyebrow} text-rose`}>Not sure what you have?</p>
              <h2 data-reveal style={d(100)} className={`mt-5 ${h2}`}>DPN, skin tag or mole?</h2>
              <dl data-stagger className="mt-9 divide-y divide-line border-y border-line">
                {[
                  ["DPN", "Small, dark, raised spots on the face, neck and chest. Common in medium to deep skin tones and often runs in families."],
                  ["Skin tags", "Soft, flesh-coloured or brown growths on a small stalk, where skin rubs: neck, underarms, eyelids."],
                  ["Moles", "Any mole that is new, changing, itchy or bleeding should be checked by your GP first. Some marks need a short GP note before we treat them, and we'll tell you at your consultation."],
                ].map(([k, v]) => (
                  <div key={k} className="grid gap-2 py-5 sm:grid-cols-[120px_1fr]">
                    <dt className="font-serif text-[22px] italic text-sage">{k}</dt>
                    <dd className="text-[15px] leading-[1.75] text-ink/70">{v}</dd>
                  </div>
                ))}
              </dl>
              <a data-reveal href={`mailto:${CLINIC.email}?subject=Photo%20for%20a%20quote`} className={`mt-9 ${btnGhost}`}>Send us a photo for a quote</a>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="grain relative isolate scroll-mt-24 overflow-hidden bg-mesh-cream">
          <div aria-hidden className="watermark pointer-events-none absolute -bottom-8 right-[-2vw] select-none">Karla</div>
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:py-32">
            <div data-reveal="left" className="relative">
              <div aria-hidden className="absolute -bottom-5 -left-5 hidden h-full w-full rounded-[10px] border border-sage/40 sm:block" />
              <div className="relative overflow-hidden rounded-[10px] shadow-[0_40px_80px_-40px_rgba(31,46,41,0.6)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/clinic-images/karla-clinic.jpg" alt="Karla, founder of Tagged Skin Clinic, in the treatment room" width={909} height={515} className="aspect-[4/5] w-full object-cover object-left sm:aspect-[4/3] lg:aspect-[4/5]" />
              </div>
            </div>
            <div>
              <p data-reveal className={`${eyebrow} text-rose`}>Meet the founder</p>
              <h2 data-reveal style={d(100)} className={`mt-5 ${h2}`}>Hi, I&apos;m Karla. <span className="font-serif font-medium italic text-sage">I&apos;ve been exactly where you are.</span></h2>
              <blockquote data-reveal style={d(200)} className="mt-8 border-l-2 border-sage pl-6 font-serif text-[26px] italic leading-snug text-ink sm:text-[30px]">
                &ldquo;I&apos;ve been the client, and now I&apos;m the fully qualified practitioner.&rdquo;
              </blockquote>
              <p data-reveal style={d(300)} className="mt-7 text-[16.5px] leading-[1.85] text-ink/75">
                For years I dealt with blemishes like DPN and struggled to find accessible, high-quality care. My own transformation as a client changed my career path: I went from client to certified practitioner, mastering advanced electrolysis for skin tags, milia, blood spots, thread veins and DPN. I treat every client with the patience, safety and attention to detail I once needed myself.
              </p>
              <a data-reveal style={d(400)} href={fresha()} target="_blank" rel="noopener noreferrer" className={`mt-9 ${btnSage}`}>Book with Karla {arrow}</a>
            </div>
          </div>
        </section>

        {/* IN THE CLINIC */}
        <section className="relative isolate overflow-hidden bg-mesh-blush">
          <div aria-hidden className="bg-grid" />
          <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <p data-reveal className={`${eyebrow} text-rose`}>Inside the clinic</p>
          <h2 data-reveal style={d(100)} className={`mt-5 ${h2}`}>A calm, private room in Marylebone.</h2>
          <div data-stagger className="mt-14 grid gap-5 sm:grid-cols-3">
            {[
              ["/clinic-images/treatment-room.jpg", "The treatment room at 98 Crawford Street", "sm:mt-0"],
              ["/clinic-images/in-treatment.jpg", "Advanced electrolysis treatment on the neck", "sm:mt-16"],
              ["/clinic-images/clinic-chair.jpg", "The treatment chair", "sm:mt-8"],
            ].map(([src, alt, offset]) => (
              <div key={src} className={`group overflow-hidden rounded-[10px] ${offset}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={alt} className="aspect-[3/4] w-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
              </div>
            ))}
          </div>
          <p data-reveal className="mt-8 text-[13.5px] text-ink/60">Before and after photos are shared with each client&apos;s consent. More results on Instagram <a href={CLINIC.instagram} className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">@skintag.free</a>.</p>
          </div>
        </section>

        {/* FAQS */}
        <section id="faqs" className="scroll-mt-24 bg-mesh-cream">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:py-32">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <p data-reveal className={`${eyebrow} text-rose`}>FAQs</p>
              <h2 data-reveal style={d(100)} className={`mt-5 ${h2}`}>Before you book.</h2>
              <p data-reveal style={d(200)} className="mt-5 text-[16px] leading-relaxed text-ink/70">Anything else, just ask at your consultation or call <a className="font-semibold text-sage underline underline-offset-4" href={CLINIC.phoneHref}>{CLINIC.phoneDisplay}</a>.</p>
            </div>
            <div data-stagger className="border-t border-line">
              {HOME_FAQS.map((f) => (
                <details key={f.q} className="group border-b border-line py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-[18px] font-semibold text-ink transition-colors hover:text-sage">
                    {f.q}
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sage ring-1 ring-sage/30 transition-all duration-500 group-open:rotate-45 group-open:bg-sage group-open:text-white" aria-hidden>+</span>
                  </summary>
                  <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.8] text-ink/70">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* VISIT */}
        <section id="visit" className="scroll-mt-24 bg-mesh-blush">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:py-32">
            <div>
              <p data-reveal className={`${eyebrow} text-rose`}>Visit us</p>
              <h2 data-reveal style={d(100)} className={`mt-5 ${h2}`}>98 Crawford Street, <span className="font-serif font-medium italic text-sage">Marylebone.</span></h2>
              <address data-reveal className="mt-6 text-[16px] not-italic leading-relaxed text-ink/75">{CLINIC.name}, {CLINIC.street}, {CLINIC.city} {CLINIC.postcode}</address>
              <table data-reveal className="mt-8 w-full max-w-md text-[15px]">
                <tbody>
                  {CLINIC.hours.map((h) => (
                    <tr key={h.days} className="border-b border-line">
                      <td className="py-3.5 font-semibold text-ink">{h.days}</td>
                      <td className="py-3.5 text-right text-ink/70">{h.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div data-reveal className="mt-9 flex flex-wrap gap-3">
                <a href={fresha()} target="_blank" rel="noopener noreferrer" className={btnSage}>Book on Fresha {arrow}</a>
                <a href={CLINIC.phoneHref} className={btnGhost}>Call {CLINIC.phoneDisplay}</a>
                <a href={CLINIC.mapLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-2 py-4 font-display text-[12.5px] font-bold uppercase tracking-[0.14em] text-sage underline underline-offset-4">Directions</a>
              </div>
            </div>
            <div data-reveal="clip" className="overflow-hidden rounded-[10px] shadow-[0_40px_80px_-50px_rgba(31,46,41,0.6)] ring-1 ring-line">
              <iframe
                title="Map showing Tagged Skin Clinic at 98 Crawford Street, London W1H 2HL"
                src={CLINIC.mapEmbed}
                className="h-[420px] w-full grayscale-[35%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        {/* CLOSING CTA */}
        <section className="grain relative isolate overflow-hidden bg-mesh-dark">
          <div aria-hidden className="bg-grid light" />
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sage/35 blur-3xl" />
          <div className="relative mx-auto max-w-4xl px-5 py-28 text-center sm:px-8 lg:py-36">
            <p data-reveal className={`${eyebrow} justify-center text-blush/75`}>Your first step</p>
            <h2 data-reveal style={d(100)} className="mt-6 font-display text-[38px] font-semibold leading-[1.05] tracking-[-0.025em] text-white sm:text-[56px]">
              Ready for clearer skin? <span className="block font-serif font-medium italic text-blush">Start with a £30 consultation.</span>
            </h2>
            <div data-reveal style={d(200)} className="mt-10 flex justify-center">
              <a href={fresha("s:25786866")} target="_blank" rel="noopener noreferrer" className="btn-shine inline-flex items-center gap-3 rounded-[10px] bg-blush px-8 py-5 font-display text-[13px] font-bold uppercase tracking-[0.14em] text-sage-deep transition-all duration-500 hover:-translate-y-0.5 hover:bg-white">
                Book your consultation {arrow}
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
