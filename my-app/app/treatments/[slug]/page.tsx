import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import MockBar from "@/components/site/MockBar";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import PriceList from "@/components/site/PriceList";
import { pageMeta, SITE_URL } from "@/lib/meta";
import { CLINIC, FOLLOW_UP, TREATMENTS, fresha, getTreatment } from "@/lib/tagged";

export function generateStaticParams() {
  return TREATMENTS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/treatments/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = getTreatment(slug);
  if (!t) return {};
  return pageMeta({ title: t.metaTitle, description: t.metaDescription, path: `/treatments/${t.slug}` });
}

export default async function TreatmentPage({ params }: PageProps<"/treatments/[slug]">) {
  const { slug } = await params;
  const t = getTreatment(slug);
  if (!t) notFound();

  const consult = t.prices[0];
  const others = TREATMENTS.filter((o) => o.slug !== t.slug);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: t.name,
      serviceType: t.name,
      description: t.metaDescription,
      url: `${SITE_URL}/treatments/${t.slug}`,
      areaServed: "London",
      provider: {
        "@type": "HealthAndBeautyBusiness",
        name: CLINIC.name,
        telephone: "+447715061470",
        address: { "@type": "PostalAddress", streetAddress: CLINIC.street, addressLocality: CLINIC.city, postalCode: CLINIC.postcode, addressCountry: "GB" },
      },
      offers: t.prices.map((p) => ({
        "@type": "Offer",
        name: p.name,
        price: p.price.replace("£", ""),
        priceCurrency: "GBP",
        url: p.book,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: t.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: t.name, item: `${SITE_URL}/treatments/${t.slug}` },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <MockBar />
      <SiteHeader />

      <main className="flex-1">
        <section className="grain relative isolate overflow-hidden bg-mesh-blush">
          <div aria-hidden className="bg-grid" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
            <div>
              <nav data-reveal aria-label="Breadcrumb" className="text-[13px] text-ink/60">
                <Link href="/" className="hover:underline">Home</Link> <span aria-hidden>/</span> <span>Treatments</span> <span aria-hidden>/</span>{" "}
                <span className="text-ink">{t.name}</span>
              </nav>
              <h1 data-reveal style={{ ["--d" as string]: "100ms" }} className="mt-5 font-display text-[40px] font-semibold leading-[1.02] tracking-[-0.03em] text-ink sm:text-[58px]">{t.title}</h1>
              <p data-reveal style={{ ["--d" as string]: "200ms" }} className="mt-6 max-w-xl text-[17.5px] leading-[1.75] text-ink/75">{t.short} Removed with advanced electrolysis at our private clinic on Crawford Street, W1.</p>
              <div data-reveal style={{ ["--d" as string]: "300ms" }} className="mt-9 flex flex-wrap items-center gap-3">
                <a href={consult.book} target="_blank" rel="noopener noreferrer" className="btn-shine rounded-[10px] bg-sage px-6 py-4 font-display text-[13px] font-bold uppercase tracking-[0.1em] text-white hover:bg-sage-deep">
                  Book a {consult.price} consultation
                </a>
                <a href="#prices" className="rounded-[10px] border border-sage/50 px-6 py-4 font-display text-[13px] font-bold uppercase tracking-[0.1em] text-sage hover:bg-white">
                  Prices from {t.from}
                </a>
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div data-reveal="clip" style={{ ["--d" as string]: "200ms" }} className="mx-auto w-full max-w-[460px] overflow-hidden rounded-t-[999px] rounded-b-[10px] shadow-[0_50px_90px_-40px_rgba(31,46,41,0.6)]"><img src={t.image} alt={t.imageAlt} className="kenburns aspect-[4/5] w-full object-cover" /></div>
          </div>
        </section>

        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.4fr_0.9fr] lg:py-28">
          <div className="space-y-16">
            <section data-reveal>
              <h2 className="font-display text-[30px] font-semibold tracking-[-0.02em] text-ink">What is it?</h2>
              {t.what.map((p) => (
                <p key={p} className="mt-3 text-[16px] leading-relaxed text-ink/80">{p}</p>
              ))}
            </section>

            <section data-reveal>
              <h2 className="font-display text-[30px] font-semibold tracking-[-0.02em] text-ink">Who is it for?</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink/80">{t.who}</p>
            </section>

            <section data-reveal>
              <h2 className="font-display text-[30px] font-semibold tracking-[-0.02em] text-ink">What to expect</h2>
              <ol className="mt-4 space-y-4">
                {t.expect.map((e, i) => (
                  <li key={e} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage font-display text-[13px] font-bold text-white">{i + 1}</span>
                    <p className="text-[16px] leading-relaxed text-ink/80">{e}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section data-reveal id="prices" className="scroll-mt-28">
              <h2 className="font-display text-[30px] font-semibold tracking-[-0.02em] text-ink">Prices</h2>
              <p className="mt-2 text-[15px] text-ink/70">Booked and paid on Fresha. Treatment is charged by time, not by the number of blemishes.</p>
              <div className="mt-5">
                <PriceList title={`${t.name} prices`} items={t.prices} />
              </div>
              <p className="mt-4 text-[14.5px] text-ink/75"><b className="font-display text-ink">{FOLLOW_UP.name}: {FOLLOW_UP.price}.</b> {FOLLOW_UP.detail}</p>
            </section>

            <section data-reveal>
              <h2 className="font-display text-[30px] font-semibold tracking-[-0.02em] text-ink">Questions</h2>
              <div className="mt-4 divide-y divide-line rounded-[10px] bg-cream ring-1 ring-line">
                {t.faqs.map((f) => (
                  <details key={f.q} className="group px-6 py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[16px] font-bold text-ink">
                      {f.q}
                      <span className="text-[22px] font-normal text-sage transition-transform group-open:rotate-45" aria-hidden>+</span>
                    </summary>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          <aside data-stagger className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[10px] bg-sage p-6 text-blush">
              <p className="font-display text-[12px] font-bold uppercase tracking-[0.18em] text-blush/75">Start here</p>
              <p className="mt-2 font-display text-[22px] font-extrabold leading-tight text-white">{consult.name}, {consult.price}</p>
              <p className="mt-2 text-[14.5px] leading-relaxed text-blush/85">{consult.detail}</p>
              <a href={consult.book} target="_blank" rel="noopener noreferrer" className="mt-5 block rounded-[10px] bg-blush px-5 py-3.5 text-center font-display text-[12.5px] font-bold uppercase tracking-[0.1em] text-sage-deep hover:bg-white">
                Book on Fresha
              </a>
              <a href={CLINIC.phoneHref} className="mt-3 block text-center text-[14px] text-blush underline underline-offset-4">or call {CLINIC.phoneDisplay}</a>
            </div>
            <div className="rounded-[10px] bg-cream p-6 ring-1 ring-line">
              <p className="font-display text-[15px] font-bold text-ink">{CLINIC.name}</p>
              <p className="mt-1 text-[14.5px] text-ink/75">{CLINIC.street}, {CLINIC.area}, {CLINIC.city} {CLINIC.postcode}</p>
              <ul className="mt-3 space-y-1 text-[14px] text-ink/75">
                {CLINIC.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4"><span>{h.days}</span><span>{h.time}</span></li>
                ))}
              </ul>
            </div>
            <div className="rounded-[10px] bg-blush-soft p-6 ring-1 ring-line">
              <p className="font-display text-[15px] font-bold text-ink">Other treatments</p>
              <ul className="mt-3 space-y-2 text-[14.5px]">
                {others.map((o) => (
                  <li key={o.slug}><Link href={`/treatments/${o.slug}`} className="text-sage underline-offset-4 hover:underline">{o.name}</Link> <span className="text-ink/60">from {o.from}</span></li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <section className="grain relative isolate overflow-hidden bg-mesh-dark">
          <div aria-hidden className="bg-grid light" />
          <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-5 py-20 sm:px-8">
            <h2 className="max-w-xl font-display text-[26px] font-extrabold leading-tight text-white">
              Not sure what you have? <span className="font-serif font-medium italic text-blush">A consultation will tell you.</span>
            </h2>
            <a href={fresha()} target="_blank" rel="noopener noreferrer" className="rounded-[10px] bg-blush px-7 py-4 font-display text-[13px] font-bold uppercase tracking-[0.1em] text-sage-deep hover:bg-white">
              See times on Fresha
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
