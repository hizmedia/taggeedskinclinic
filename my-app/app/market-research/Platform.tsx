"use client";

import { useState } from "react";
import Link from "next/link";
import { Nunito_Sans, Cormorant_Garamond } from "next/font/google";
import { BLEMISH_PRICES, CLINIC, DPN_PRICES, HOME_FAQS, TREATMENTS, fresha } from "@/lib/tagged";
import "./platform.css";

// Tagged Skin Clinic's fonts: Nunito Sans body (from the Squarespace site styles),
// Cormorant Garamond for the serif accents that echo "SKIN CLINIC" in the logo.
const ncSans = Nunito_Sans({ subsets: ["latin"], weight: ["300", "400", "600", "700"], variable: "--font-nc-sans" });
const ncSerif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--font-nc-serif" });

const GROUPS = [
  { id: "dpn", label: "DPN", items: DPN_PRICES },
  { id: "blemish", label: "Skin tags & blemishes", items: BLEMISH_PRICES },
] as const;

// Prices and Fresha links exactly as published on Tagged's Fresha listing (December 2026).
function PricePicker() {
  const [group, setGroup] = useState<"dpn" | "blemish">("dpn");
  const [pick, setPick] = useState(0);
  const items = GROUPS.find((g) => g.id === group)!.items;
  const chosen = items[Math.min(pick, items.length - 1)];

  return (
    <div className="nc-booking">
      <div className="nc-booking-head">
        <div className="nc-kicker">Prices &amp; booking</div>
        <h4 className="nc-serif">Pick a treatment, <em>book it on Fresha.</em></h4>
      </div>

      <div className="nc-step">
        <div className="nc-step-label"><span>01</span> What would you like treated?</div>
        <div className="nc-seg" role="group" aria-label="Treatment group">
          {GROUPS.map((g) => (
            <button type="button" key={g.id} className={group === g.id ? "on" : ""} onClick={() => { setGroup(g.id); setPick(0); }}>{g.label}</button>
          ))}
        </div>
      </div>

      <div className="nc-step">
        <div className="nc-step-label"><span>02</span> Appointment</div>
        <div className="nc-svc-list">
          {items.map((s, i) => (
            <button type="button" key={s.name} className={`nc-svc${chosen.name === s.name ? " on" : ""}`} onClick={() => setPick(i)}>
              <span>{s.name}</span><b>{s.price}</b>
            </button>
          ))}
        </div>
      </div>

      <div className="nc-summary">
        <div>
          <div className="nc-summary-line">{chosen.name}</div>
          <div className="nc-summary-sub">{chosen.detail}</div>
        </div>
        <div className="nc-summary-price">{chosen.price}</div>
      </div>
      <a className="nc-btn nc-btn-full" href={chosen.book} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
        Choose a time on Fresha
      </a>
      <p className="nc-fine">This panel is live: the button opens this exact service on your Fresha page. Fresha keeps your diary, payments and reminders as they are today.</p>
    </div>
  );
}

const dpn = TREATMENTS.find((t) => t.slug === "dpn-removal")!;
const milia = TREATMENTS.find((t) => t.slug === "milia-removal")!;

export default function Platform() {
  return (
    <div className={`nc-root ${ncSans.variable} ${ncSerif.variable}`}>
      {/* ---------- BEFORE / AFTER: HOMEPAGE ---------- */}
      <section style={{ borderTop: "none" }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Current site vs. your new website</div>
            <h2>The same clinic, with a website that says what you do.</h2>
            <p>Everything on this tab uses Tagged&apos;s own logo, photos, sage and blush colours and Manrope and Nunito Sans type. The new homepage is already built as a working mock: <Link href="/">open it here</Link>.</p>
          </div>

          <div className="nc-compare">
            <div className="nc-panel nc-before">
              <div className="nc-panel-tag">Today · taggedskinclinic.com</div>
              <div className="nc-browser">
                <div className="nc-browser-bar"><i /><i /><i /><span>taggedskinclinic.com/milia-removal</span></div>
                <div className="nc-before-body">
                  <div className="nc-before-h1">Dermatosis Papulosa Nigra (DPN)</div>
                  <div className="nc-before-h2">Skin tags · Moles</div>
                  <div className="nc-before-h1 dim">Looking to removal (DPN)</div>
                  <div className="nc-before-h2 dim">Milia £0.00 · Add to cart</div>
                  <div className="nc-before-btn">Book <span>→ page not found</span></div>
                </div>
              </div>
              <ul className="nc-facts">
                <li><b>44</b> scripts on the homepage, up to <b>51</b> on other pages</li>
                <li><b>Up to 2.3s</b> before the first byte arrives on inner pages (homepage 0.21s)</li>
                <li><b>7 H1 headings</b> on the homepage; the milia page is headed &ldquo;DPN&rdquo;</li>
                <li><b>Book</b> goes to a 404 on three treatment pages</li>
                <li><b>No address</b> anywhere; three different areas named</li>
              </ul>
            </div>

            <div className="nc-panel nc-after">
              <div className="nc-panel-tag gold">After · new taggedskinclinic.com</div>
              <div className="nc-hero" style={{ backgroundImage: "url(/clinic-images/karla-treating.jpg)" }}>
                <div className="nc-hero-shade" />
                <div className="nc-hero-nav">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/tagged-skin-clinic/logo-wordmark-light.png" alt="Tagged Skin Clinic" className="nc-wordmark-img" />
                  <div className="nc-hero-links"><span>Treatments</span><span>Prices</span><span>About</span><span className="nc-hero-acc">Book</span></div>
                </div>
                <div className="nc-hero-copy">
                  <div className="nc-kicker light">Specialist blemish removal · Marylebone, W1</div>
                  <h3 className="nc-serif">DPN and skin tag removal, <em>from someone who&apos;s been there.</em></h3>
                  <div className="nc-hero-ctas">
                    <a className="nc-btn" href={fresha("s:25787232")} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>Book a £30 consultation</a>
                    <Link className="nc-btn ghost" href="/" style={{ textDecoration: "none" }}>Open the homepage mock</Link>
                  </div>
                  <div className="nc-hero-trust">VTCT-qualified · Advanced electrolysis · All skin tones · Free 6-week follow-up</div>
                </div>
              </div>
              <ul className="nc-facts gold">
                <li><b>Server-rendered pages</b> with only the code each page needs</li>
                <li><b>One H1 per page</b>, naming that page&apos;s treatment</li>
                <li><b>Every Book button</b> opens the right service on Fresha</li>
                <li><b>One address, phone and price list</b>, matching Fresha</li>
                <li><b>Photos resized</b> and described, instead of a 2500 × 3333 original</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SYSTEM MAP ---------- */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">How the pieces connect</div>
            <h2>From a patchwork to one website, with Fresha behind it.</h2>
            <p>Today a client can find three prices, three areas and two email addresses before they book. After the rebuild, the website and Fresha say the same thing, and Fresha keeps doing what it already does well.</p>
          </div>

          <div className="nc-map">
            <div className="nc-map-col">
              <div className="nc-map-title">Today</div>
              <div className="nc-node"><b>Squarespace website</b><span>27 pages, near-identical titles, lorem ipsum FAQ page</span></div>
              <div className="nc-node"><b>Squarespace store</b><span>Milia, blood spots and thread veins at £0.00; skin tags £300</span></div>
              <div className="nc-node"><b>Fresha</b><span>Real prices, £30 to £220, and the booking that works</span></div>
              <div className="nc-node"><b>Blemish Removal Connect pages</b><span>Privacy policy, terms, /forclinics, /appointments-1</span></div>
              <div className="nc-node"><b>Phone and email</b><span>{CLINIC.phoneDisplay} (not tap-to-call), a Gmail address, and hello@themformula.com on one page</span></div>
              <div className="nc-node"><b>Instagram and TikTok</b><span>@skintag.free</span></div>
            </div>
            <div className="nc-map-arrow" aria-hidden="true"><span>→</span></div>
            <div className="nc-map-col after">
              <div className="nc-map-title">With Hizmedia</div>
              <div className="nc-hub">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/tagged-skin-clinic/logo-wordmark-sage.png" alt="" className="nc-wordmark-img" style={{ margin: "0 auto" }} />
                <div className="nc-hub-sub">One website, booking on Fresha</div>
                <div className="nc-hub-grid">
                  <span>Homepage</span>
                  <span>Treatment pages</span>
                  <span>Prices from Fresha</span>
                  <span>Real FAQs</span>
                  <span>About Karla</span>
                  <span>Visit us &amp; map</span>
                  <span>Schema for Google</span>
                  <span>Instagram &amp; TikTok links</span>
                </div>
                <div className="nc-hub-foot">Same name, address, phone and prices on the website, Fresha and your socials</div>
              </div>
            </div>
          </div>

          <table className="data nc-journey">
            <thead>
              <tr><th>Client step</th><th>Today</th><th>With the new website</th></tr>
            </thead>
            <tbody>
              <tr><td>Find the treatment</td><td>Milia, thread vein and blood spot pages are copies of the DPN page</td><td>A page per treatment, with photos, what to expect and FAQs</td></tr>
              <tr><td>Check the price</td><td>£0.00 or £300 in the store, &ldquo;from £150&rdquo; in the FAQ, £30 to £220 on Fresha</td><td>One price list, matching Fresha, on every page</td></tr>
              <tr><td>Book</td><td>Three Book buttons lead to &ldquo;page not found&rdquo;</td><td>Each price opens its exact Fresha service</td></tr>
              <tr><td>Find the clinic</td><td>&ldquo;Marylebone &amp; Bond Street&rdquo;, or &ldquo;Notting Hill&rdquo;; no street address</td><td>98 Crawford Street, W1H 2HL, with map, hours and directions</td></tr>
              <tr><td>Ask a question</td><td>The FAQ page is lorem ipsum; the contact page has 9 words</td><td>Real answers on pain, healing, scarring and skin tone; tap-to-call phone</td></tr>
              <tr><td>Check it&apos;s safe for my skin</td><td>Titles advertise moles; one page lists surgical excision</td><td>Clear wording on what&apos;s treated, and when to see a GP first</td></tr>
              <tr><td>A price changes</td><td>Update Squarespace pages, the store and Fresha separately</td><td>One price list feeds every page, so a change is made once</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ---------- EXAMPLE COMPONENTS ---------- */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Example components, in your brand</div>
            <h2>What your clients would actually see.</h2>
            <p>Try the price panel: it&apos;s live, and every button opens the matching service on your Fresha page. Prices are the ones on Fresha today.</p>
          </div>

          <div className="nc-showcase">
            <div className="nc-frame nc-frame-booking">
              <div className="nc-frame-label">Prices &amp; booking · links straight to Fresha</div>
              <PricePicker />
            </div>

            <div className="nc-stack">
              <div className="nc-frame">
                <div className="nc-frame-label">Treatment page · one per treatment (SEO pages level)</div>
                <div className="nc-video" style={{ backgroundImage: `url(${dpn.image})` }}>
                  <div className="nc-video-shade" />
                  <div className="nc-video-top"><span className="nc-live"><i />Example page built</span><span>From {dpn.from}</span></div>
                  <div className="nc-video-body">
                    <div className="nc-kicker light">Marylebone, W1</div>
                    <div className="nc-serif nc-video-title">{dpn.name}</div>
                    <div className="nc-video-meta">What it is · Who it&apos;s for · What to expect · Prices · FAQs</div>
                    <div className="nc-video-ctas">
                      <Link className="nc-btn" href={`/treatments/${dpn.slug}`} style={{ textDecoration: "none" }}>Open the example page</Link>
                      <Link className="nc-btn ghost" href={`/treatments/${milia.slug}`} style={{ textDecoration: "none" }}>Milia page</Link>
                    </div>
                    <div className="nc-video-fine">All five treatment pages are built in this mock.</div>
                  </div>
                </div>
              </div>

              <div className="nc-frame">
                <div className="nc-frame-label">FAQs · replaces the lorem ipsum page</div>
                <div className="nc-thread">
                  <div className="nc-thread-head">
                    <div><b>Before you book</b><span>Answers on every treatment page</span></div>
                    <span className="nc-lock">FAQ schema</span>
                  </div>
                  <div className="nc-msg me">
                    <p>{HOME_FAQS[0].q}</p>
                    <span>Client question</span>
                  </div>
                  <div className="nc-msg them">
                    <p>{HOME_FAQS[0].a}</p>
                    <span>Tagged Skin Clinic</span>
                  </div>
                  <div className="nc-msg me">
                    <p>{HOME_FAQS[3].q}</p>
                    <span>Client question</span>
                  </div>
                  <div className="nc-msg them">
                    <p>{HOME_FAQS[3].a}</p>
                    <span>Tagged Skin Clinic</span>
                  </div>
                  <div className="nc-reply"><span>Still unsure? Call {CLINIC.phoneDisplay}</span><a className="nc-btn small" href={CLINIC.phoneHref} style={{ textDecoration: "none" }}>Call</a></div>
                </div>
              </div>
            </div>
          </div>

          <div className="nc-showcase two">
            <div className="nc-frame">
              <div className="nc-frame-label">Visit us · on every page</div>
              <div className="nc-account">
                <div className="nc-account-side" style={{ backgroundImage: "url(/clinic-images/treatment-room.jpg)" }}>
                  <div className="nc-account-shade" />
                </div>
                <div className="nc-account-main">
                  <div className="nc-kicker">Visit us</div>
                  <div className="nc-serif nc-account-name">{CLINIC.street}</div>
                  <div className="nc-acc-card">
                    <div className="nc-acc-label">Address</div>
                    <b>{CLINIC.name}</b>
                    <span>{CLINIC.street}, {CLINIC.area}, {CLINIC.city} {CLINIC.postcode}</span>
                  </div>
                  {CLINIC.hours.map((h) => (
                    <div className="nc-acc-row" key={h.days}><span>{h.days}</span><b>{h.time}</b></div>
                  ))}
                  <div className="nc-acc-row"><span>Phone</span><b>{CLINIC.phoneDisplay} · tap to call</b></div>
                </div>
              </div>
            </div>

            <div className="nc-frame">
              <div className="nc-frame-label">Page titles · rewritten for every page</div>
              <div className="nc-cms">
                <div className="nc-cms-side">
                  <div className="nc-cms-brand">Your pages</div>
                  <span>Home</span><span>DPN removal</span><span>Skin tag removal</span><span className="on">Milia removal</span><span>Blood spot removal</span><span>Thread vein removal</span><span>Prices</span><span>About Karla</span><span>FAQs</span><span>Visit us</span>
                </div>
                <div className="nc-cms-main">
                  <div className="nc-cms-title">Titles &amp; descriptions</div>
                  <div className="nc-cms-row"><span>Home</span><b>DPN &amp; skin tags</b><em>New</em></div>
                  <div className="nc-cms-row"><span>DPN removal</span><b>From £140</b><em>New</em></div>
                  <div className="nc-cms-row active"><span>Milia removal</span><b>From £60</b><em>Shown below</em></div>
                  <div className="nc-cms-row"><span>FAQs</span><b>Was lorem ipsum</b><em>New</em></div>
                  <div className="nc-cms-serp">
                    <div className="nc-serp-label">Today in Google</div>
                    <div className="nc-serp-url">taggedskinclinic.com › milia-removal</div>
                    <div className="nc-serp-title">Dermatosis Papulosa Nigra (DPN), Skin Tags, Moles Removal Services</div>
                    <div className="nc-serp-desc">No description: Google picks a snippet from the copied DPN text.</div>
                  </div>
                  <div className="nc-cms-serp">
                    <div className="nc-serp-label">After the rebuild</div>
                    <div className="nc-serp-url">taggedskinclinic.com › treatments › milia-removal</div>
                    <div className="nc-serp-title">{milia.metaTitle}</div>
                    <div className="nc-serp-desc">{milia.metaDescription}</div>
                  </div>
                  <div className="nc-cms-note">All 27 old addresses redirect to their new page, so existing links keep working.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- WHAT EACH LEVEL INCLUDES ---------- */}
      <section style={{ borderBottom: "none" }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Basic pages or SEO pages</div>
            <h2>The page map for each level.</h2>
            <p>Both levels are the same new website in your brand, with booking on Fresha. SEO pages adds a page for each treatment, the pages people land on when they search for that treatment.</p>
          </div>
          <div className="nc-proof">
            <div className="nc-proof-img" style={{ backgroundImage: "url(/clinic-images/karla-clinic.jpg)" }} />
            <ul className="fix-list in-view nc-proof-list">
              <li><b>Basic pages, £1,000:</b> Home, About Karla, Prices, FAQs and Visit us, plus a privacy policy and terms page in the clinic&apos;s name</li>
              <li><b>SEO pages, £1,500:</b> all of that, plus DPN, skin tag, milia, blood spot and thread vein removal pages, each with prices, FAQs and its own schema</li>
              <li><b>Both:</b> every Book button opens the right Fresha service; nothing to migrate</li>
              <li><b>Both:</b> all 27 old addresses redirected, and the lead-generation and store pages retired</li>
              <li><b>Both:</b> unique titles and descriptions, LocalBusiness schema, tap-to-call phone and your logo as the site icon</li>
              <li><b>Both:</b> fast, server-rendered pages with resized photos and real alt text</li>
            </ul>
          </div>
          <div className="scope-note">To confirm at scoping: which before and after photos you have client consent to use; where the domain is managed today; whether you&apos;d like the optional £100 a month maintenance; whether you&apos;d like an email address on your own domain in place of Gmail; and your licence details for the footer, if you&apos;d like them shown.</div>
        </div>
      </section>
    </div>
  );
}
