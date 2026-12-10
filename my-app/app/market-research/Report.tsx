"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Manrope, Nunito_Sans, Cormorant_Garamond, JetBrains_Mono } from "next/font/google";
import Spotlight from "@/components/Spotlight";
import Platform from "./Platform";
import { BOOK_A_CALL_URL } from "@/lib/hizmedia";
import "./report.css";

// Tagged Skin Clinic fonts (from the Squarespace site styles): Manrope headings, Nunito Sans body.
// Cormorant Garamond stands in for the serif "SKIN CLINIC" lettering in the logo.
const manropeDisplay = Manrope({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-report-display" });
const manropeLabel = Manrope({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-report-label" });
const nunitoSans = Nunito_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-report-body" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], style: ["italic"], variable: "--font-report-script" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-report-mono" });

function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}

function CountUp({ value, suffix = "", className, duration = 1200 }: { value: number; suffix?: string; className: string; duration?: number }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const [display, setDisplay] = useState(0);
  const [landed, setLanded] = useState(false);

  useEffect(() => {
    if (!inView) {
      setDisplay(0);
      setLanded(false);
      return;
    }

    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      setLanded(true);
      return;
    }

    let raf: number;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setLanded(true);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  return (
    <div className={`${className}${landed ? " landed" : ""}`} ref={ref}>
      {display.toLocaleString()}{suffix}
    </div>
  );
}

function RingGauge({ score, max = 5, color, duration = 1000 }: { score: number; max?: number; color: string; duration?: number }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const [deg, setDeg] = useState(0);
  const target = (score / max) * 360;

  useEffect(() => {
    if (!inView) {
      setDeg(0);
      return;
    }

    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDeg(target);
      return;
    }

    let raf: number;
    const startDelay = setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        setDeg(eased * target);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, 250);

    return () => {
      clearTimeout(startDelay);
      cancelAnimationFrame(raf);
    };
  }, [inView, target, duration]);

  return (
    <div
      className="pscore-ring"
      ref={ref}
      style={{ background: `conic-gradient(${color} ${deg}deg, rgba(29,39,39,0.1) 0)` }}
    >
      <div className="pscore-ring-inner">{score}<small>/{max}</small></div>
    </div>
  );
}

function DonutChart({ segments, duration = 1100 }: { segments: { pct: number; color: string }[]; duration?: number }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!inView) {
      setProgress(0);
      return;
    }

    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    let raf: number;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, duration]);

  const sweep = progress * 100;
  let acc = 0;
  let remaining = sweep;
  const stops = segments.map((seg) => {
    const len = Math.max(0, Math.min(seg.pct, remaining));
    const from = acc;
    const to = acc + len;
    acc = to;
    remaining -= len;
    return `${seg.color} ${from}% ${to}%`;
  });
  stops.push(`rgba(29, 39, 39, 0.06) ${acc}% 100%`);

  return <div className="donut" ref={ref} style={{ background: `conic-gradient(${stops.join(", ")})` }} />;
}

let mrRippleId = 0;

function MagneticLink({
  href,
  className = "",
  solid = true,
  onClick,
  children,
}: {
  href?: string;
  className?: string;
  solid?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number; size: number }[]>([]);

  const onMove = (e: React.MouseEvent<HTMLAnchorElement & HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    el.style.setProperty("--btn-gx", `${(px / rect.width) * 100}%`);
    el.style.setProperty("--btn-gy", `${(py / rect.height) * 100}%`);
    const mx = Math.max(-8, Math.min(8, (px / rect.width - 0.5) * 16));
    const my = Math.max(-9, Math.min(4, (py / rect.height - 0.5) * 16 - 2));
    el.style.setProperty("--btn-mx", `${mx}px`);
    el.style.setProperty("--btn-my", `${my}px`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--btn-mx", "0px");
    el.style.setProperty("--btn-my", "0px");
  };

  const onClickRipple = (e: React.MouseEvent<HTMLAnchorElement & HTMLButtonElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      const id = mrRippleId++;
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      setRipples((r) => [...r, { id, x, y, size }]);
      setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 650);
    }
    onClick?.();
  };

  const Tag = href ? "a" : "button";

  return (
    <Tag
      ref={ref as never}
      href={href}
      type={href ? undefined : "button"}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClickRipple}
      className={`btn-magnetic ${className}`}
      style={{ position: "relative", overflow: "hidden" }}
    >
      {children}
      {solid && <span className="btn-glow" aria-hidden />}
      {ripples.map((r) => (
        <span
          key={r.id}
          className={`ripple ${solid ? "ripple-light" : "ripple-dark"}`}
          style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
          aria-hidden
        />
      ))}
    </Tag>
  );
}


const FRESHA = "https://www.fresha.com/a/";

type TabId = "overview" | "reputation" | "audit" | "roadmap" | "platform" | "next" | "summary";

const TABS: { id: TabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "reputation", label: "Reputation & Rankings" },
  { id: "audit", label: "Site Audit" },
  { id: "roadmap", label: "Local SEO & Roadmap" },
  { id: "platform", label: "Your New Website" },
  { id: "next", label: "Next Steps" },
  { id: "summary", label: "Executive Summary" },
];

export default function Report() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [menuOpen, setMenuOpen] = useState(false);

  const chartReveal = useInView<HTMLDivElement>();
  const splitReveal = useInView<HTMLDivElement>();
  const packReveal = useInView<HTMLDivElement>();
  const profilesReveal = useInView<HTMLDivElement>();
  const timelineReveal = useInView<HTMLDivElement>();
  const donutRowReveal = useInView<HTMLDivElement>();
  const issueListReveal = useInView<HTMLDivElement>();
  const tileGridReveal = useInView<HTMLDivElement>();
  const techSeoReveal = useInView<HTMLDivElement>();
  const napReveal = useInView<HTMLDivElement>();
  const compareReveal = useInView<HTMLTableElement>();
  const fixListReveal = useInView<HTMLUListElement>();
  const pkgGridReveal = useInView<HTMLDivElement>();
  const ctaReveal = useInView<HTMLDivElement>();
  const transformReveal = useInView<HTMLDivElement>();
  const faqReveal = useInView<HTMLDivElement>();
  const execHeroReveal = useInView<HTMLDivElement>();
  const execFindingsReveal = useInView<HTMLDivElement>();
  const execPathReveal = useInView<HTMLDivElement>();
  const execFeatureReveal = useInView<HTMLDivElement>();

  const selectTab = (id: TabId) => {
    setActiveTab(id);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  useEffect(() => {
    const els = document.querySelectorAll(".sec-head, .hz-sec-head, .a11y-table, .scope-note");
    if (!els.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("in-view", entry.isIntersecting);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    els.forEach((el) => observer.observe(el));

    // Content blocks without their own animation rise into view once, with a small stagger.
    const rise = document.querySelectorAll<HTMLElement>(
      ".page.active .findings > *, .page.active .fa-flat > *, .page.active details.acc, .page.active .quick-checks, .page.active table.data:not(.a11y-table), .page.active .chart-note, .page.active .nc-compare > *, .page.active .nc-map, .page.active .nc-showcase > *, .page.active .nc-proof, .page.active .hz-findings > *"
    );
    rise.forEach((el, i) => {
      el.classList.add("mr-rise");
      el.style.setProperty("--mr-d", `${(i % 4) * 90}ms`);
    });
    const riser = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("mr-in"); riser.unobserve(e.target); } }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    rise.forEach((el) => riser.observe(el));
    return () => { observer.disconnect(); riser.disconnect(); };
  }, [activeTab]);

  return (
    <div className={`mr-report ${manropeDisplay.variable} ${manropeLabel.variable} ${nunitoSans.variable} ${cormorant.variable} ${jetbrainsMono.variable}`}>
      <div className="topbar">
        <div className="wrap">
          <div className="nav">
            <img className="brand-logo" src="/hizmedia-assets/hizmedia-logo.png" alt="Hizmedia" />
            <Link href="/" className="back-link">
              <span aria-hidden="true">←</span> Tagged Skin Clinic homepage mock
            </Link>
            <div className="tag">Market Research &amp; Audit · Tagged Skin Clinic · Dec 2026</div>
          </div>
          <div className="prepared-for">
            <span className="meta-chip client-chip"><img src="/tagged-skin-clinic/logo-square.png" alt="" className="client-mark" /><b>Prepared for</b> Karla, Tagged Skin Clinic</span>
            <span className="meta-chip"><b>Scope</b> SEO audit, reputation &amp; website rebuild</span>
            <span className="meta-chip"><b>Date</b> December 2026</span>
          </div>
        </div>
      </div>
      <nav className="tabs" aria-label="Report sections">
        <div className="wrap tabs-row">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={`tab-btn${t.id === "summary" ? " tab-hiz" : ""}${activeTab === t.id ? " active" : ""}`}
              onClick={() => selectTab(t.id)}
              aria-current={activeTab === t.id ? "page" : undefined}
            >
              {t.label}
            </button>
          ))}
        </div>
        {/* Mobile navbar: current section, progress, and a menu of every section */}
        <div className="tabs-mobile">
          <button type="button" className="tabs-mobile-bar" aria-expanded={menuOpen} aria-controls="mr-section-menu" onClick={() => setMenuOpen((o) => !o)}>
            <span className="tabs-mobile-count">{TABS.findIndex((t) => t.id === activeTab) + 1}/{TABS.length}</span>
            <span className="tabs-mobile-label">{TABS.find((t) => t.id === activeTab)?.label}</span>
            <span className="tabs-mobile-icon" aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
          </button>
          <div className="tabs-mobile-progress" aria-hidden="true"><span style={{ width: `${((TABS.findIndex((t) => t.id === activeTab) + 1) / TABS.length) * 100}%` }} /></div>
          <div id="mr-section-menu" className={`tabs-mobile-menu${menuOpen ? " open" : ""}`}>
            {TABS.map((t, i) => (
              <button key={t.id} type="button" className={`tabs-mobile-item${activeTab === t.id ? " active" : ""}`} onClick={() => selectTab(t.id)}>
                <span>{String(i + 1).padStart(2, "0")}</span>{t.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ============ PAGE 1: OVERVIEW ============ */}
      <div className={`page${activeTab === "overview" ? " active" : ""}`} id="overview">
        <div className="hero">
          <div className="wrap">
            <div className="eyebrow">The opportunity, Marylebone W1</div>
            <h1>Your market, mapped<br />before we spend <em>a pound.</em></h1>
            <p className="lede">Before any proposal, we read every page of taggedskinclinic.com the way Google does, checked your Fresha listing against the venues it&apos;s ranked beside, and looked at what London clinics charge for DPN removal. Here&apos;s where you stand today, and where the quickest wins are.</p>
            <div className="hero-cta">
              <MagneticLink className="btn" onClick={() => selectTab("next")}>See the plan &amp; pricing</MagneticLink>
              <span className="hero-cta-note">Two levels from £1,000, booking stays on Fresha</span>
            </div>
            <div className="stat-bar">
              <div className="stat"><CountUp value={27} className="num" /><div className="label">Pages crawled</div><div className="foot">Every URL in your sitemap, read as raw HTML</div></div>
              <div className="stat"><CountUp value={26} className="num" /><div className="label">Near-identical page titles</div><div className="foot">21 of them word for word the same</div></div>
              <div className="stat"><CountUp value={3} className="num" /><div className="label">Book buttons to a 404</div><div className="foot">Milia, thread vein and blood spot pages</div></div>
              <div className="stat"><CountUp value={1} className="num" /><div className="label">Review on Fresha</div><div className="foot">Listed first of 22 for skin tags in Marylebone</div></div>
            </div>
          </div>
        </div>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Four findings that shape the whole plan</div>
              <h2>The clinic is real and well priced. The website doesn&apos;t show it yet.</h2>
            </div>
            <div className="findings">
              <div className="finding">
                <div className="who">On-page SEO</div>
                <span className="finding-stat">26 of 27 titles near-identical</span>
                <h3>Google sees one page, 26 times.</h3>
                <p>Your milia page and your terms of service share the same title.</p>
                <button type="button" className="finding-link" onClick={() => selectTab("audit")}>See the full audit <span aria-hidden="true">→</span></button>
              </div>
              <div className="finding">
                <div className="who">Trust</div>
                <span className="finding-stat">Lorem ipsum on /faqs</span>
                <h3>Your FAQ page is placeholder text.</h3>
                <p>And the privacy policy is written for Blemish Removal Connect, not Tagged.</p>
                <button type="button" className="finding-link" onClick={() => selectTab("audit")}>See what visitors see <span aria-hidden="true">→</span></button>
              </div>
              <div className="finding">
                <div className="who">Booking</div>
                <span className="finding-stat">3 Book buttons go to a 404</span>
                <h3>Three treatment pages send bookers to a dead end.</h3>
                <p>The store also lists three treatments at £0.00.</p>
                <button type="button" className="finding-link" onClick={() => selectTab("audit")}>See the broken links <span aria-hidden="true">→</span></button>
              </div>
              <div className="finding">
                <div className="who">Local search</div>
                <span className="finding-stat">#1 on Fresha, 1 review</span>
                <h3>First on Fresha. Missing from search.</h3>
                <p>We couldn&apos;t find you for your own name, or for &ldquo;DPN removal London&rdquo;.</p>
                <button type="button" className="finding-link" onClick={() => selectTab("reputation")}>See the rankings <span aria-hidden="true">→</span></button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ============ PAGE 2: REPUTATION & RANKINGS ============ */}
      <div className={`page${activeTab === "reputation" ? " active" : ""}`} id="reputation">
        <section style={{borderTop: 'none'}}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">The review gap</div>
              <h2>Listed first. Reviewed least.</h2>
            </div>
            <div className={`chart${chartReveal.inView ? " in-view" : ""}`} ref={chartReveal.ref}>
              <div className="bar-row"><div className="rank-badge">1</div><div className="name">The Chelsea Spa<a className="gmap-link" href={`${FRESHA}the-chelsea-spa-london-hollywood-road-mz0qzlr0`} target="_blank" rel="noopener">View live ↗</a></div><div className="bar-track"><div className="bar-fill" style={{width: '100%'}}></div></div><div className="val">1,533</div></div>
              <div className="bar-row"><div className="rank-badge">2</div><div className="name">Chantelle and Lewis Beauty<a className="gmap-link" href={`${FRESHA}chantelle-and-lewis-beauty-london-1-kilburn-lane-q44onsbg`} target="_blank" rel="noopener">View live ↗</a></div><div className="bar-track"><div className="bar-fill" style={{width: '36.5%'}}></div></div><div className="val">560</div></div>
              <div className="bar-row"><div className="rank-badge">3</div><div className="name">Victoria Hair &amp; Tara&apos;s Beauty<a className="gmap-link" href={`${FRESHA}victoria-hair-taras-beauty-salon-london-320a-vauxhall-bridge-road-djqujx65`} target="_blank" rel="noopener">View live ↗</a></div><div className="bar-track"><div className="bar-fill" style={{width: '35.6%'}}></div></div><div className="val">546</div></div>
              <div className="bar-row"><div className="rank-badge">4</div><div className="name">Pebble Beauty London<a className="gmap-link" href={`${FRESHA}pebble-beauty-london-london-luca-hair-and-beauty-107-chamberlayne-road-mo8424m2`} target="_blank" rel="noopener">View live ↗</a></div><div className="bar-track"><div className="bar-fill" style={{width: '25.5%'}}></div></div><div className="val">391</div></div>
              <div className="bar-row"><div className="rank-badge">5</div><div className="name">Taya Amber London<a className="gmap-link" href={`${FRESHA}taya-amber-london-london-97-mortimer-street-xvyz3vuy`} target="_blank" rel="noopener">View live ↗</a></div><div className="bar-track"><div className="bar-fill" style={{width: '22.6%'}}></div></div><div className="val">346</div></div>
              <div className="bar-row"><div className="rank-badge">6</div><div className="name">Masha Beauty London<a className="gmap-link" href={`${FRESHA}masha-beauty-london-london-house-of-coco-v81eqly8`} target="_blank" rel="noopener">View live ↗</a></div><div className="bar-track"><div className="bar-fill" style={{width: '5.1%'}}></div></div><div className="val">78</div></div>
              <div className="bar-row"><div className="rank-badge">7</div><div className="name">Skin Well Aesthetics Boutique<a className="gmap-link" href={`${FRESHA}skin-well-aesthetics-boutique-london-196f-campden-hill-road-first-floor-tmewtx4o`} target="_blank" rel="noopener">View live ↗</a></div><div className="bar-track"><div className="bar-fill" style={{width: '3.2%'}}></div></div><div className="val">49</div></div>
              <div className="bar-row hi"><div className="rank-badge">8</div><div className="name">Tagged Skin Clinic<span className="you-tag">You</span><a className="gmap-link" href={`${FRESHA}tagged-skin-clinic-central-london-w1-london-98-crawford-street-uryordv2`} target="_blank" rel="noopener">View live ↗</a></div><div className="bar-track"><div className="bar-fill" style={{width: '0.6%'}}></div></div><div className="val">1</div></div>
            </div>
            <p className="chart-note">Fresha review counts for venues on Fresha&apos;s &ldquo;skin tag removal in Marylebone&rdquo; page, December 2026. Fresha lists Tagged first of 22, but with 1 review (5.0) since joining in September 2024. Every venue above you is a general salon, spa or medspa, and none is in Marylebone: they&apos;re in Chelsea, Kilburn, Pimlico, Kensal Rise, Fitzrovia, Islington and Kensington.</p>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Where the reputation actually is</div>
              <h2>Your proof is in the treatment room. It isn&apos;t online yet.</h2>
            </div>
            <div className={`split${splitReveal.inView ? " in-view" : ""}`} ref={splitReveal.ref}>
              <div className="split-col">
                <div className="plat">Google Business Profile</div>
                <div className="split-bar-wrap"><div className="split-bar" style={{height: '4px'}}></div></div>
                <div className="num">0</div>
                <div className="cap">No Google profile found in this review</div>
              </div>
              <div className="split-col hi">
                <div className="plat">Fresha (where you take bookings)</div>
                <div className="split-bar-wrap"><div className="split-bar" style={{height: '60px'}}></div></div>
                <div className="num">1</div>
                <div className="cap">5.0, Teisha F, October 2026 · &ldquo;6 appointments completed&rdquo;</div>
              </div>
            </div>
            <table className="data">
              <thead>
                <tr><th>Platform</th><th>Reviews</th><th>Rating</th></tr>
              </thead>
              <tbody>
                <tr className="self"><td>Fresha</td><td>1</td><td>5.0</td></tr>
                <tr className="self"><td>Google Business Profile</td><td>Not found</td><td>Not confirmed in this review</td></tr>
                <tr><td>Treatwell</td><td>Not listed (98 Crawford Street shows as &ldquo;Skin Clinic Marylebone&rdquo;)</td><td>-</td></tr>
                <tr><td>Instagram @skintag.free</td><td>Not a review platform</td><td>-</td></tr>
                <tr><td>Facebook</td><td>Not confirmed in this review</td><td>-</td></tr>
              </tbody>
            </table>
            <p className="chart-note">Your name, address and contact details also vary from place to place: &ldquo;TAGGED SKIN CLINIC - Central London (W1)&rdquo; on Fresha, &ldquo;Blemish Removal Connect&rdquo; in your site&apos;s policies; 98 Crawford Street on Fresha, &ldquo;Marylebone &amp; Bond Street&rdquo; in your footer and &ldquo;Notting Hill, Portobello Road&rdquo; on /modelswanted. That kind of mismatch is what stops Google trusting a local listing.</p>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Live search positions</div>
              <h2>Where you actually show up right now.</h2>
            </div>
            <div className={`pack-grid${packReveal.inView ? " in-view" : ""}`} ref={packReveal.ref}>
              <div className="pack-card">
                <div className="pack-status good">Top result</div>
                <div className="kw">Fresha - &ldquo;skin tag removal, Marylebone&rdquo;</div>
                <div className="headline"><span className="rank">#1</span> - of 22 venues</div>
                <ul className="rank-list">
                  <li className="self">Tagged Skin Clinic</li>
                  <li>Maen Marylebone</li>
                  <li>The Chelsea Spa - 1,533 reviews</li>
                </ul>
              </div>
              <div className="pack-card">
                <div className="pack-status good">Top result</div>
                <div className="kw">Fresha - &ldquo;skin tag removal, Bryanston &amp; Dorset Square&rdquo;</div>
                <div className="headline"><span className="rank">#1</span> - of 19 venues</div>
                <ul className="rank-list">
                  <li className="self">Tagged Skin Clinic</li>
                  <li>The Chelsea Spa - 1,533 reviews</li>
                  <li>Victoria Hair &amp; Tara&apos;s Beauty - 546 reviews</li>
                </ul>
              </div>
              <div className="pack-card">
                <div className="pack-status gap">Not found</div>
                <div className="kw">Web search - &ldquo;DPN removal London&rdquo;</div>
                <div className="headline">Clinics with a real DPN page fill the results</div>
                <p className="miss">Colaz, Eden Skin Clinic and Adonia Medical Clinic publish DPN pages with prices. Your DPN page shares its title with 20 other pages.</p>
              </div>
              <div className="pack-card">
                <div className="pack-status gap">Not found</div>
                <div className="kw">Fresha - &ldquo;skin tag removal, Marylebone High Street&rdquo;</div>
                <div className="headline">Not in the first 12, half a mile from your door</div>
                <p className="miss">Maen Marylebone, The Chelsea Spa and Soto Aesthetics lead. Our web search for &ldquo;Tagged Skin Clinic&rdquo; didn&apos;t return your site either.</p>
              </div>
            </div>
          </div>
        </section>

        <section style={{borderBottom: 'none'}}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">We graded three Fresha listings</div>
              <h2>Your Fresha listing is strong. The website is what&apos;s holding you back.</h2>
            </div>
            <div className={`profiles${profilesReveal.inView ? " in-view" : ""}`} ref={profilesReveal.ref}>
              <div className="profile self">
                <span className="profile-tag">Your listing</span>
                <div className="pname">Tagged Skin Clinic<a className="gmap-link" href={`${FRESHA}tagged-skin-clinic-central-london-w1-london-98-crawford-street-uryordv2`} target="_blank" rel="noopener">View live ↗</a></div>
                <RingGauge score={3} max={5} color="var(--hz-teal)" />
                <div className="prating">5.0★ · 1 review</div>
                <h4>Ranks well</h4>
                <ul className="rank-well"><li>Listed first for skin tag removal in Marylebone and Bryanston</li><li>Every treatment priced, from a £30 consultation to £220</li><li>Full address, hours, photos, and Black-owned and woman-owned tags</li></ul>
                <h4>Needs work</h4>
                <ul className="needs-work"><li>One review in over two years on Fresha</li><li>Filed as &ldquo;Beauty Salon&rdquo;, the same as general salons</li></ul>
              </div>
              <div className="profile">
                <div className="pname">Taya Amber London<a className="gmap-link" href={`${FRESHA}taya-amber-london-london-97-mortimer-street-xvyz3vuy`} target="_blank" rel="noopener">View live ↗</a></div>
                <RingGauge score={4} max={5} color="var(--hz-teal)" />
                <div className="prating">5.0★ · 346 reviews</div>
                <h4>Ranks well</h4>
                <ul className="rank-well"><li>Nearest strong competitor: 97 Mortimer Street, W1W</li><li>Skin tag prices by number of tags, up to 30</li><li>Medspa category</li></ul>
                <h4>Needs work</h4>
                <ul className="needs-work"><li>Skin tags are one of 77 services, not a specialism</li><li>Higher price for a single tag: £75 against your £60</li></ul>
              </div>
              <div className="profile">
                <div className="pname">The Chelsea Spa<a className="gmap-link" href={`${FRESHA}the-chelsea-spa-london-hollywood-road-mz0qzlr0`} target="_blank" rel="noopener">View live ↗</a></div>
                <RingGauge score={3} max={5} color="var(--hz-teal)" />
                <div className="prating">4.8★ · 1,533 reviews</div>
                <h4>Ranks well</h4>
                <ul className="rank-well"><li>Most reviews of any venue on the list</li><li>Skin tag removal at £60 for 30 minutes</li></ul>
                <h4>Needs work</h4>
                <ul className="needs-work"><li>In Chelsea, not Marylebone</li><li>A general spa: skin tags are one of 72 services</li></ul>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ============ PAGE 3: SITE AUDIT ============ */}
      <div className={`page${activeTab === "audit" ? " active" : ""}`} id="audit">
        <section style={{borderTop: 'none'}}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Full website &amp; SEO audit</div>
              <h2>Priority summary.</h2>
              <p>SEO Health Score: 34/100. Twelve issues found. Two are critical because visitors can see them today, so fix those first.</p>
            </div>
            <div className={`donut-row${donutRowReveal.inView ? " in-view" : ""}`} ref={donutRowReveal.ref}>
              <div className="donut-wrap">
                <DonutChart segments={[
                  { pct: 16.7, color: "var(--hz-teal)" },
                  { pct: 50, color: "var(--hz-clay)" },
                  { pct: 33.3, color: "rgba(31, 46, 41, 0.2)" },
                ]} />
                <div className="donut-label"><CountUp value={12} className="n" /><div className="t">Issues found</div></div>
              </div>
              <div className="legend">
                <div className="li"><div className="dot critical"></div><div className="lbl">Critical</div><div className="cnt">2 issues</div></div>
                <div className="li"><div className="dot high"></div><div className="lbl">High priority</div><div className="cnt">6 issues</div></div>
                <div className="li"><div className="dot medium"></div><div className="lbl">Medium priority</div><div className="cnt">4 issues</div></div>
              </div>
            </div>
            <div className={`issue-list${issueListReveal.inView ? " in-view" : ""}`} ref={issueListReveal.ref}>
              <div className="issue-row"><div className="it">Placeholder text and another name&apos;s details are live (lorem ipsum FAQs, Blemish Removal Connect policies)</div><span className="pri critical">Critical</span></div>
              <div className="issue-row"><div className="it">Booking is broken: three Book buttons go to a 404, and the store sells treatments at £0.00</div><span className="pri critical">Critical</span></div>
              <div className="issue-row"><div className="it">Near-identical titles on 26 of 27 pages; 15 pages with no description</div><span className="pri high">High</span></div>
              <div className="issue-row"><div className="it">Milia, thread vein and blood spot pages are copies of the DPN page</div><span className="pri high">High</span></div>
              <div className="issue-row"><div className="it">Prices contradict each other: £300 in the store, &ldquo;from £150&rdquo; in the FAQ, £30 to £220 on Fresha</div><span className="pri high">High</span></div>
              <div className="issue-row"><div className="it">Three different locations, and no full address anywhere on the site</div><span className="pri high">High</span></div>
              <div className="issue-row"><div className="it">Old lead-generation pages still live (/forclinics, /appointments-1)</div><span className="pri high">High</span></div>
              <div className="issue-row"><div className="it">No local signals: no LocalBusiness schema, no Google profile found</div><span className="pri high">High</span></div>
              <div className="issue-row"><div className="it">Seven H1s on the homepage, seven pages with none, and a duplicate homepage at /home-1</div><span className="pri medium">Medium</span></div>
              <div className="issue-row"><div className="it">Phone isn&apos;t tap-to-call, Gmail address, default Squarespace icon, no logo or brand colours</div><span className="pri medium">Medium</span></div>
              <div className="issue-row"><div className="it">Heavy pages: up to 51 scripts, 707 KB of homepage HTML, responses up to 2.3 seconds</div><span className="pri medium">Medium</span></div>
              <div className="issue-row"><div className="it">All 127 images use file names as alt text; typos on the treatment pages</div><span className="pri medium">Medium</span></div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">1. Technical SEO</div>
              <h2>Google can read the site. It just can&apos;t tell the pages apart.</h2>
              <p>Squarespace serves real HTML, robots.txt lets search and AI crawlers in, and http and non-www both redirect properly. The problems are in what the pages say, and how much code comes with them.</p>
            </div>
            <div className={`tile-grid${tileGridReveal.inView ? " in-view" : ""}`} ref={tileGridReveal.ref}>
              <div className="tile"><div className="tl">Pages in sitemap</div><div className="tv">27</div></div>
              <div className="tile"><div className="tl">Scripts per page</div><div className="tv">Up to 51</div></div>
              <div className="tile"><div className="tl">Homepage HTML size</div><div className="tv">707 KB</div></div>
              <div className="tile"><div className="tl">Slowest server response</div><div className="tv">2.3 s</div></div>
              <div className="tile"><div className="tl">H1 tags on the homepage</div><div className="tv">7</div></div>
              <div className="tile"><div className="tl">Pages with no H1</div><div className="tv">7</div></div>
              <div className="tile"><div className="tl">Structured data</div><div className="tv">WebSite only</div></div>
              <div className="tile"><div className="tl">Duplicate homepage</div><div className="tv">/home-1</div></div>
            </div>

            <div className={`root-cause${techSeoReveal.inView ? " in-view" : ""}`} ref={techSeoReveal.ref}>
              <div className="rc-badge">!</div>
              <div className="rc-body">
                <div className="rc-title">Root cause: the site still carries an older business underneath it</div>
                <p className="rc-desc">The policies, About and Contact pages still belong to Blemish Removal Connect, a lead-generation service, and the newer treatment pages were made by copying the DPN page. Most of what follows traces back to that.</p>
                <ul className="rc-symptoms">
                  <li>Privacy policy, terms, About, Contact and thank-you pages name Blemish Removal Connect</li>
                  <li>Three treatment pages share the DPN page&apos;s text and H1</li>
                  <li>Lead-generation pages (/forclinics, /appointments-1) are still in the sitemap</li>
                </ul>
                <div className="rc-fix"><b>Fix</b>Rebuild with a page per treatment written from scratch, one price list that matches Fresha, and a redirect from every old address so nothing already shared or indexed breaks.</div>
              </div>
            </div>

            <div className="audit-sub">Also missing</div>
            <ul className="quick-checks">
              <li>No LocalBusiness schema: only WebSite, plus Product on the store pages</li>
              <li>Favicon is the Squarespace default, not your logo</li>
              <li>No llms.txt (optional, helps AI search tools summarise you)</li>
            </ul>
            <p className="quick-checks-note">Quick additions in the rebuild: schema and the favicon take minutes, not days.</p>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">2. On-page SEO</div>
              <h2>Titles, descriptions and page-by-page findings.</h2>
              <p>Page titles and descriptions are the first thing a searcher sees, and a direct ranking factor. On taggedskinclinic.com nearly every page has the same ones.</p>
            </div>
            <div className="fa-flat">
              <div className="fa-item"><div className="f-title">One title on almost every page</div><div className="f-ev"><b>Evidence</b>21 pages are titled exactly &ldquo;Dermatosis Papulosa Nigra (DPN), Skin Tags, Moles Removal Services&rdquo;; 26 of 27 are near-identical.</div><div className="f-rec"><b>Fix</b>One title per page, treatment plus place, e.g. &ldquo;Milia Removal London | From £60 | Tagged Skin Clinic&rdquo;. All 27 are written in your Fix Kit.</div></div>
              <div className="fa-item"><div className="f-title">15 pages have no description</div><div className="f-ev"><b>Evidence</b>15 of 27 pages have no meta description; the About and Contact descriptions mention Blemish Removal Connect.</div><div className="f-rec"><b>Fix</b>A unique description of about 150 characters per page, with the price where there is one.</div></div>
              <div className="fa-item"><div className="f-title">Headings don&apos;t match the page</div><div className="f-ev"><b>Evidence</b>The homepage has 7 H1s; /faqs, /contact and /store have none; milia, thread vein and blood spot pages are headed &ldquo;Dermatosis Papulosa Nigra (DPN) | Skin Tags | Moles&rdquo;.</div><div className="f-rec"><b>Fix</b>One H1 per page naming that page&apos;s treatment.</div></div>
            </div>

            <div className="audit-sub">Page-by-page review</div>
            <details className="acc">
              <summary>Homepage<span className="plus">+</span></summary>
              <div className="acc-body">
                <div className="fa-item"><div className="f-title">Seven H1 headings</div><div className="f-ev"><b>Evidence</b>7 separate H1s, so no single topic stands out to Google.</div><div className="f-rec"><b>Fix</b>One H1: &ldquo;DPN and skin tag removal in London&rdquo;, as in the homepage mock.</div></div>
                <div className="fa-item"><div className="f-title">The Google description is lead-generation copy</div><div className="f-ev"><b>Evidence</b>&ldquo;Connect with UK skin experts for safe DPN, mole &amp; skin tag removal... trusted clinics... book your free consultation now.&rdquo; Consultations are £30 on Fresha.</div><div className="f-rec"><b>Fix</b>A description that names the clinic, the area and the real £30 consultation.</div></div>
                <div className="fa-item"><div className="f-title">A duplicate at /home-1</div><div className="f-ev"><b>Evidence</b>/home-1 repeats the homepage and is in the sitemap.</div><div className="f-rec"><b>Fix</b>Remove it and redirect to /.</div></div>
                <div className="fa-item"><div className="f-title">Phone number isn&apos;t tap-to-call</div><div className="f-ev"><b>Evidence</b>07715 061470 isn&apos;t a tel: link, so mobile visitors have to copy it.</div><div className="f-rec"><b>Fix</b>Tap-to-call in the header and footer.</div></div>
                <div className="fa-item"><div className="f-title">Full-size hero photo</div><div className="f-ev"><b>Evidence</b>The hero image is served as a 2500 × 3333 original.</div><div className="f-rec"><b>Fix</b>Resized, modern-format images with real alt text.</div></div>
                <div className="fa-item"><div className="f-title">Typo in the first heading</div><div className="f-ev"><b>Evidence</b>&ldquo;Looking to removal (DPN)&rdquo;.</div><div className="f-rec"><b>Fix</b>Proofread copy across the new site.</div></div>
              </div>
            </details>
            <details className="acc">
              <summary>Milia, thread vein and blood spot pages<span className="plus">+</span></summary>
              <div className="acc-body">
                <div className="fa-item"><div className="f-title">Copies of the DPN page</div><div className="f-ev"><b>Evidence</b>All three carry the DPN page&apos;s body text and the H1 &ldquo;Dermatosis Papulosa Nigra (DPN) | Skin Tags | Moles&rdquo;.</div><div className="f-rec"><b>Fix</b>A page written for each treatment, like the examples linked from the homepage mock.</div></div>
                <div className="fa-item"><div className="f-title">Book buttons go to a 404</div><div className="f-ev"><b>Evidence</b>They link to /appointments, which returns &ldquo;page not found&rdquo;.</div><div className="f-rec"><b>Fix</b>Link each price to its exact Fresha service.</div></div>
                <div className="fa-item"><div className="f-title">Copy from the old lead-generation site</div><div className="f-ev"><b>Evidence</b>&ldquo;We connect you with trusted dermatologists and clinics&rdquo; (also on /dpn).</div><div className="f-rec"><b>Fix</b>Rewrite in Karla&apos;s voice: you treat clients yourself.</div></div>
              </div>
            </details>
            <details className="acc">
              <summary>Skin tag removal page<span className="plus">+</span></summary>
              <div className="acc-body">
                <div className="fa-item"><div className="f-title">Methods you don&apos;t offer</div><div className="f-ev"><b>Evidence</b>&ldquo;Removal Methods: Advanced Electrolysis (heat), Cryotherapy (freezing), or Surgical Excision.&rdquo;</div><div className="f-rec"><b>Fix</b>Describe only advanced electrolysis, the method you use.</div></div>
                <div className="fa-item"><div className="f-title">&ldquo;Zero downtime&rdquo; beside scabs and redness</div><div className="f-ev"><b>Evidence</b>The page promises zero downtime, then describes scabs that shed over the next few days.</div><div className="f-rec"><b>Fix</b>&ldquo;Back to your day straight away; small scabs settle in one to two weeks.&rdquo;</div></div>
                <div className="fa-item"><div className="f-title">Typos</div><div className="f-ev"><b>Evidence</b>&ldquo;qualified an electrologist&rdquo;, &ldquo;14 days after the remove&rdquo;; &ldquo;You probably seen someone&rdquo; appears on 6 treatment pages.</div><div className="f-rec"><b>Fix</b>Proofread copy across the new site.</div></div>
              </div>
            </details>
            <details className="acc">
              <summary>FAQ pages<span className="plus">+</span></summary>
              <div className="acc-body">
                <div className="fa-item"><div className="f-title">/faqs is lorem ipsum</div><div className="f-ev"><b>Evidence</b>The whole page is template placeholder text, with no H1.</div><div className="f-rec"><b>Fix</b>Replace with the real questions: pain, healing, scarring, skin tone, cost (in the homepage mock).</div></div>
                <div className="fa-item"><div className="f-title">The DPN FAQ quotes an old price</div><div className="f-ev"><b>Evidence</b>/dpnremoval-faq says &ldquo;from £150 per session&rdquo;; Fresha has a 40-minute DPN session at £140.</div><div className="f-rec"><b>Fix</b>Pull every price from one list that matches Fresha.</div></div>
              </div>
            </details>
            <details className="acc">
              <summary>Store<span className="plus">+</span></summary>
              <div className="acc-body">
                <div className="fa-item"><div className="f-title">Treatments at £0.00 with Add to Cart</div><div className="f-ev"><b>Evidence</b>Milia, Blood Spots and Thread Veins are £0.00; Skin Tag Removal is £300. No retail products are sold.</div><div className="f-rec"><b>Fix</b>Remove the store; booking and payment already happen on Fresha.</div></div>
              </div>
            </details>
            <details className="acc">
              <summary>Before &amp; After<span className="plus">+</span></summary>
              <div className="acc-body">
                <div className="fa-item"><div className="f-title">Contact details that aren&apos;t the clinic&apos;s</div><div className="f-ev"><b>Evidence</b>&ldquo;hello@themformula.com&rdquo; and &ldquo;(+44) 7565 857346&rdquo;, not your clinic phone or email.</div><div className="f-rec"><b>Fix</b>The clinic&apos;s own phone and email on every page.</div></div>
              </div>
            </details>
            <details className="acc">
              <summary>About, Contact and other pages<span className="plus">+</span></summary>
              <div className="acc-body">
                <div className="fa-item"><div className="f-title">Contact page is nearly empty</div><div className="f-ev"><b>Evidence</b>9 words, no address, no form, no H1.</div><div className="f-rec"><b>Fix</b>A Visit us section with the full address, map, hours, phone and Fresha link.</div></div>
                <div className="fa-item"><div className="f-title">A different area on /modelswanted</div><div className="f-ev"><b>Evidence</b>&ldquo;Notting Hill, Portobello Road&rdquo;; Fresha says 98 Crawford Street, W1H 2HL.</div><div className="f-rec"><b>Fix</b>One address everywhere.</div></div>
                <div className="fa-item"><div className="f-title">Thank-you page signs off as another team</div><div className="f-ev"><b>Evidence</b>&ldquo;The Blemish Removal Connect Team&rdquo;.</div><div className="f-rec"><b>Fix</b>Sign off as Tagged Skin Clinic.</div></div>
              </div>
            </details>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">3. Trust &amp; compliance</div>
              <h2>Worth checking before clients do.</h2>
              <p>These are trust signals, not legal advice. For skin treatments, they&apos;re often what a client looks for before booking.</p>
            </div>
            <div className="fa-flat">
              <div className="fa-item"><div className="f-title">The privacy policy is in another name</div><div className="f-ev"><b>Evidence</b>&ldquo;At Blemish Removal Connect, we value your privacy&rdquo;, with requests sent to hello@themformula.com. The terms describe &ldquo;lead generation and consultation coordination&rdquo;.</div><div className="f-rec"><b>Fix</b>Worth checking with your adviser: a privacy policy and terms in Tagged Skin Clinic&apos;s name, for the treatments you actually provide.</div></div>
              <div className="fa-item"><div className="f-title">&ldquo;Moles&rdquo; is in 26 page titles</div><div className="f-ev"><b>Evidence</b>Titles advertise mole removal; your Fresha listing says &ldquo;Certain blemishes may require a brief GP note first&rdquo;.</div><div className="f-rec"><b>Fix</b>Lead with DPN and skin tags, and say clearly that moles are checked first, as the homepage mock does.</div></div>
              <div className="fa-item"><div className="f-title">Surgical excision is listed as a method</div><div className="f-ev"><b>Evidence</b>The skin tag page lists &ldquo;Surgical Excision&rdquo; and cryotherapy; your qualification is VTCT advanced electrolysis.</div><div className="f-rec"><b>Fix</b>Only describe treatments you provide.</div></div>
              <div className="fa-item"><div className="f-title">Special treatment licence not shown</div><div className="f-ev"><b>Evidence</b>In London, electrolysis is usually licensed by the council (Westminster for W1H). The site doesn&apos;t mention one; not confirmed in this review.</div><div className="f-rec"><b>Fix</b>Worth confirming the licence for 98 Crawford Street covers your treatments, and showing it in the footer if it does.</div></div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">4. Content &amp; site structure</div>
              <h2>Five treatments, one real page.</h2>
              <p>People search by treatment and by question (&ldquo;DPN removal cost London&rdquo;, &ldquo;is DPN removal safe for dark skin&rdquo;). Right now only the DPN page answers anything, and the old lead-generation pages compete with it.</p>
            </div>
            <div className="fa-flat">
              <div className="fa-item"><div className="f-title">No page answers the questions clients ask</div><div className="f-ev"><b>Evidence</b>The FAQ page is placeholder text; treatment pages repeat one another.</div><div className="f-rec"><b>Fix</b>Each treatment page answers cost, pain, healing and skin tone, with FAQ schema. See the five example pages linked from the homepage mock.</div></div>
              <div className="fa-item"><div className="f-title">Lead-generation pages are still live</div><div className="f-ev"><b>Evidence</b>/forclinics: &ldquo;Partner with Us for Qualified DPN, Mole &amp; Skin Tag Leads&rdquo;; /appointments-1: &ldquo;connected with a trusted clinic&rdquo;.</div><div className="f-rec"><b>Fix</b>Remove both and redirect to the homepage.</div></div>
            </div>
          </div>
        </section>

        <section style={{borderBottom: 'none'}}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">5. Accessibility</div>
              <h2>Some visitors are being locked out without realising it.</h2>
              <p>These gaps make the site harder to use for visitors with visual, motor or cognitive impairments. All are fixed in the rebuild.</p>
            </div>
            <table className="data a11y-table">
              <thead>
                <tr><th>Area</th><th>Issue</th><th>Why it matters</th></tr>
              </thead>
              <tbody>
                <tr><td><span className="a11y-row"><span className="a11y-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg></span>Image alt text</span></td><td>All 127 images use their file name, e.g. &ldquo;image00004.jpg&rdquo;.</td><td>Screen reader users hear file names instead of what the before and after photos show.</td></tr>
                <tr><td><span className="a11y-row"><span className="a11y-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg></span>Heading structure</span></td><td>7 H1s on the homepage; 7 pages with none.</td><td>Screen reader users navigate by heading, so unclear structure slows them down.</td></tr>
                <tr><td><span className="a11y-row"><span className="a11y-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51z"/><path d="M13 13l6 6"/></svg></span>Clear buttons &amp; links</span></td><td>&ldquo;Book&rdquo; buttons on three pages lead to an error page.</td><td>Anyone who can&apos;t easily find another way to book simply leaves.</td></tr>
                <tr><td><span className="a11y-row"><span className="a11y-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="2" width="12" height="20" rx="2"/><line x1="11" y1="18" x2="13" y2="18"/></svg></span>Mobile accessibility</span></td><td>The phone number can&apos;t be tapped to call.</td><td>Most visitors are on mobile, and copying a number is a barrier for many of them.</td></tr>
              </tbody>
            </table>
            <div className="scope-note">Fixing these gaps means more visitors can independently <b>find their treatment, understand the price, learn about Karla, find the clinic and book on Fresha</b>.</div>
          </div>
        </section>
      </div>

      {/* ============ PAGE 4: LOCAL SEO & ROADMAP ============ */}
      <div className={`page${activeTab === "roadmap" ? " active" : ""}`} id="roadmap">
        <section style={{borderTop: 'none'}}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Local SEO</div>
              <h2>The fastest potential return.</h2>
              <p>Clients who already found you rate you 5.0, but the clinic appears under different names and three different areas, and we couldn&apos;t find a Google profile at all.</p>
            </div>
            <div className={`two-col${napReveal.inView ? " in-view" : ""}`} ref={napReveal.ref}>
              <div>
                <div className="audit-sub">Name, address &amp; phone don&apos;t match</div>
                <ul className="nap-issues">
                  <li>Name varies: &ldquo;Tagged Skin Clinic&rdquo; (site), &ldquo;TAGGED SKIN CLINIC - Central London (W1)&rdquo; (Fresha), &ldquo;Blemish Removal Connect&rdquo; (policies, About, Contact)</li>
                  <li>Area varies: 98 Crawford Street W1H 2HL (Fresha), &ldquo;Marylebone &amp; Bond Street&rdquo; (site footer), &ldquo;Notting Hill, Portobello Road&rdquo; (/modelswanted). No full address on the site</li>
                  <li>Contact varies: 07715 061470 and a Gmail address on most pages; hello@themformula.com and (+44) 7565 857346 on Before &amp; After</li>
                </ul>
              </div>
              <div>
                <div className="audit-sub">Recommendations</div>
                <ul className="recommend-list">
                  <li>Set up or claim a Google Business Profile at 98 Crawford Street (none found in this review), with the Fresha booking link</li>
                  <li>Use one name, address and phone on the website, Fresha, Instagram, TikTok and Facebook</li>
                  <li>Ask each client for a review at their free 6-week follow-up, when results are visible</li>
                  <li>Add LocalBusiness, Service and FAQ schema (drafts in the Fix Kit)</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Local market &amp; competitor comparison</div>
              <h2>Tagged vs. the nearest strong competitor.</h2>
              <p>Taya Amber London is the closest venue on Fresha&apos;s Marylebone skin tag list with a large review count. Both listings read the same way, from Fresha.</p>
            </div>
            <table className={`data wide${compareReveal.inView ? " in-view" : ""}`} ref={compareReveal.ref}>
              <thead>
                <tr><th>Business</th><th>Where</th><th>Fresha reviews</th><th>Skin tag prices</th><th>Focus</th></tr>
              </thead>
              <tbody>
                <tr className="self"><td>Tagged Skin Clinic<a className="gmap-link" href={`${FRESHA}tagged-skin-clinic-central-london-w1-london-98-crawford-street-uryordv2`} target="_blank" rel="noopener">↗</a></td><td>98 Crawford Street, W1H (Marylebone)</td><td>5.0 (1)</td><td>One tag £60; 15 min £140; 30 min £220</td><td>Blemish removal only</td></tr>
                <tr><td>Taya Amber London<a className="gmap-link" href={`${FRESHA}taya-amber-london-london-97-mortimer-street-xvyz3vuy`} target="_blank" rel="noopener">↗</a></td><td>97 Mortimer Street, W1W (Fitzrovia)</td><td>5.0 (346)</td><td>From £75; 11 to 15 tags £200; 15 to 30 tags £250</td><td>Medspa, 77 services</td></tr>
              </tbody>
            </table>
            <p className="chart-note">Tagged is the specialist and the cheaper of the two. The gap is reviews and search presence, not the offer. For DPN the gap is wider: published London prices we found run from £165 (JH Skincare, Croydon) to £250 (Colaz) for 15 minutes, and Eden Skin Clinic and Adonia Medical Clinic start from £135 and £150. Your 40-minute DPN session is £140.</p>
          </div>
        </section>

        <section style={{borderBottom: 'none'}}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Recommended roadmap</div>
              <h2>What happens, and in what order.</h2>
            </div>
            <div className={`timeline${timelineReveal.inView ? " in-view" : ""}`} ref={timelineReveal.ref}>
              <div className="tl-stage"><div className="tl-dot"></div><h5>Immediate - 0 to 2 weeks</h5>
                <ul>
                  <li>Replace the lorem ipsum on /faqs</li>
                  <li>Point the three /appointments Book buttons at Fresha</li>
                  <li>Take the £0.00 treatments out of the store</li>
                  <li>Remove the themformula.com details and Blemish Removal Connect wording</li>
                  <li>Show 98 Crawford Street, W1H 2HL everywhere</li>
                  <li>Check for an existing Google profile; set one up if there isn&apos;t one</li>
                </ul>
              </div>
              <div className="tl-stage"><div className="tl-dot"></div><h5>Short term - 2 to 6 weeks</h5>
                <ul>
                  <li>Launch the new site, starting from the homepage mock</li>
                  <li>A written page for each treatment (SEO pages level)</li>
                  <li>Unique titles and descriptions on every page</li>
                  <li>LocalBusiness, Service and FAQ schema</li>
                  <li>Redirect all 27 old addresses; remove the lead-generation pages</li>
                  <li>Resized images with real alt text</li>
                  <li>Privacy policy and terms in the clinic&apos;s name</li>
                </ul>
              </div>
              <div className="tl-stage"><div className="tl-dot"></div><h5>Ongoing</h5>
                <ul>
                  <li>Ask for a review at every 6-week follow-up</li>
                  <li>Check Search Console monthly</li>
                  <li>Add answers to new client questions to the treatment pages</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ============ PAGE 5: YOUR NEW WEBSITE ============ */}
      <div className={`page${activeTab === "platform" ? " active" : ""}`} id="platform">
        <Platform />
      </div>

      {/* ============ PAGE 6: NEXT STEPS ============ */}
      <div className={`page${activeTab === "next" ? " active" : ""}`} id="next">
        <section className="fix" style={{borderTop: 'none'}}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">The fix is a rebuild</div>
              <h2>What we&apos;d actually do.</h2>
            </div>
            <ul className={`fix-list${fixListReveal.inView ? " in-view" : ""}`} ref={fixListReveal.ref}>
              <li>Rebuild taggedskinclinic.com as a fast, server-rendered site in your brand, starting from the homepage mock</li>
              <li>Keep booking on Fresha: every price links to its exact Fresha service, so there&apos;s nothing new to learn and nothing to migrate</li>
              <li>Remove the placeholder, lead-generation and copied content, and redirect every old address</li>
              <li>One name, one address and one price list across the site, matching Fresha</li>
              <li>Unique titles, descriptions and schema on every page</li>
              <li>With SEO pages: a properly written page for each of your five treatments</li>
            </ul>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">What actually changes</div>
              <h2>Same clinic, a site that says what you do.</h2>
            </div>
            <div className={`transform-strip${transformReveal.inView ? " in-view" : ""}`} ref={transformReveal.ref}>
              <div className="transform-tile">
                <div className="transform-label">Near-identical page titles</div>
                <div className="transform-row"><span className="transform-before">26</span><span className="transform-arrow">→</span><span className="transform-after">0</span></div>
              </div>
              <div className="transform-tile">
                <div className="transform-label">Book buttons to a 404</div>
                <div className="transform-row"><span className="transform-before">3</span><span className="transform-arrow">→</span><span className="transform-after">0</span></div>
              </div>
              <div className="transform-tile">
                <div className="transform-label">H1s on the homepage</div>
                <div className="transform-row"><span className="transform-before">7</span><span className="transform-arrow">→</span><span className="transform-after">1</span></div>
              </div>
              <div className="transform-tile">
                <div className="transform-label">Structured data</div>
                <div className="transform-row"><span className="transform-before">WebSite only</span><span className="transform-arrow">→</span><span className="transform-after">Full schema</span></div>
              </div>
            </div>
          </div>
        </section>

        <section style={{borderTop: 'none'}}>
          <div className="wrap">
            <div className="pkg-head">
              <div className="sec-head">
                <div className="eyebrow">Pick your level</div>
                <h2>Two ways to rebuild.</h2>
                <p>A one-off price for the build, then optional maintenance at £100 a month. Booking stays on your Fresha, so there&apos;s no booking system to pay for.</p>
              </div>
            </div>

            <div className="scope-note">Both levels replace the current Squarespace site with a fast, server-rendered rebuild in your brand, fix every critical issue in this audit and link every price to Fresha. Maintenance after launch is optional, at £100 a month.</div>

            <div className={`pkg-grid${pkgGridReveal.inView ? " in-view" : ""}`} data-mode="monthly" ref={pkgGridReveal.ref}>
              <Spotlight className="pkg-card">
                <div className="pkg-tag subtle">Website</div>
                <div className="pkg-name">Basic pages</div>
                <div className="pkg-title">New website, core pages</div>
                <div className="pkg-desc">Your new homepage plus the pages every client needs, built in your brand, with the audit&apos;s critical fixes done.</div>
                <div className="pkg-price-block">
                  <div className="pkg-price-row">
                    <div className="pkg-price-label">One-off</div>
                    <div className="pkg-price-value">£1,000</div>
                  </div>
                  <div className="pkg-price-row">
                    <div className="pkg-price-label">Then, optional</div>
                    <div className="pkg-price-value accent">£100<small>/mo</small></div>
                    <div className="pkg-price-note">Maintenance after launch, only if you want it</div>
                  </div>
                </div>

                <div className="pkg-group">Design &amp; build</div>
                <ul className="pkg-check">
                  <li>New homepage, as in the mock</li>
                  <li>About, Prices, FAQs and Visit us pages</li>
                  <li>Your logo, colours and fonts throughout</li>
                  <li>A Fresha booking button on every price</li>
                </ul>
                <div className="pkg-group">Fixes from this audit</div>
                <ul className="pkg-check">
                  <li>Placeholder, lead-generation and copied content removed</li>
                  <li>Redirects from all 27 old addresses</li>
                  <li>One address, phone and price list everywhere</li>
                  <li>Titles, descriptions and LocalBusiness schema on every page</li>
                </ul>
                <div className="pkg-btn"><MagneticLink href={BOOK_A_CALL_URL} solid={false}>Choose Basic pages</MagneticLink></div>
              </Spotlight>

              <Spotlight className="pkg-card popular">
                <div className="pkg-tag">Recommended</div>
                <div className="pkg-name">SEO pages</div>
                <div className="pkg-title">Website + treatment pages</div>
                <div className="pkg-desc">Everything in Basic, plus a page for each treatment written to be found, like the five examples linked from the homepage mock.</div>
                <div className="pkg-price-block">
                  <div className="pkg-price-row">
                    <div className="pkg-price-label">One-off</div>
                    <div className="pkg-price-value">£1,500</div>
                  </div>
                  <div className="pkg-price-row">
                    <div className="pkg-price-label">Then, optional</div>
                    <div className="pkg-price-value accent">£100<small>/mo</small></div>
                    <div className="pkg-price-note">Maintenance after launch, only if you want it</div>
                  </div>
                </div>

                <div className="pkg-group">Everything in Basic, plus</div>
                <ul className="pkg-check">
                  <li>Five treatment pages: DPN, skin tags, milia, blood spots, thread veins</li>
                  <li>Each with its own title, prices, FAQs and Service + FAQ schema</li>
                  <li>Written for searches like &ldquo;DPN removal London&rdquo;</li>
                </ul>
                <div className="pkg-group">At launch</div>
                <ul className="pkg-check">
                  <li>Search Console set up and sitemap submitted</li>
                  <li>Resized images with real alt text</li>
                  <li>Google Business Profile edits ready to paste</li>
                </ul>
                <div className="pkg-btn"><MagneticLink href={BOOK_A_CALL_URL}>Choose SEO pages</MagneticLink></div>
              </Spotlight>
            </div>
          </div>
        </section>

        <section style={{borderTop: 'none'}}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Before you pick</div>
              <h2>FAQs</h2>
            </div>
            <div className={`faq-list${faqReveal.inView ? " in-view" : ""}`} ref={faqReveal.ref}>
              <details className="acc">
                <summary>Do we have to leave Fresha?<span className="plus">+</span></summary>
                <div className="acc-body">
                  <p>No. Booking, payments, reminders and your client list all stay on Fresha. The new site sends each Book button straight to the right Fresha service, so clients land on the exact treatment they chose.</p>
                </div>
              </details>
              <details className="acc">
                <summary>Do we have to pay monthly?<span className="plus">+</span></summary>
                <div className="acc-body">
                  <p>No. The build is a one-off price. Maintenance after launch is optional at £100 a month, so you only pay for ongoing care if you want it.</p>
                </div>
              </details>
              <details className="acc">
                <summary>Can we start with Basic and add SEO pages later?<span className="plus">+</span></summary>
                <div className="acc-body">
                  <p>Yes. You pay the £500 difference when you&apos;re ready, not a second build.</p>
                </div>
              </details>
              <details className="acc">
                <summary>What happens to the old Squarespace site and its links?<span className="plus">+</span></summary>
                <div className="acc-body">
                  <p>Every old address redirects to the right new page, so links already shared on Instagram or saved by Google keep working. The lead-generation pages are retired.</p>
                </div>
              </details>
              <details className="acc">
                <summary>How long does it actually take?<span className="plus">+</span></summary>
                <div className="acc-body">
                  <p>The urgent fixes (the lorem ipsum FAQ page, the three broken Book buttons, the £0.00 store items and the themformula.com details) can be done in the first two weeks, on the current site if you like. The new site follows in weeks 2 to 6. See the roadmap on the Local SEO &amp; Roadmap tab.</p>
                </div>
              </details>
              <details className="acc">
                <summary>What happens right after we say yes?<span className="plus">+</span></summary>
                <div className="acc-body">
                  <p>We&apos;ll confirm the level and the copy with you, then start on the urgent fixes while the site is built. No separate discovery call needed: this audit is the discovery.</p>
                </div>
              </details>
            </div>
          </div>
        </section>

        <div className={`cta${ctaReveal.inView ? " in-view" : ""}`} ref={ctaReveal.ref}>
          <div className="wrap">
            <div className="cta-flourish">Ready when you are.</div>
            <h2>Let&apos;s get Tagged found.</h2>
            <MagneticLink className="btn" href={BOOK_A_CALL_URL}>Book a call</MagneticLink>
            <div className="cta-note">Pick a level above, or book a call to talk it through.</div>
          </div>
          <div className="wrap">
            <footer className="meta">Methodology: we crawled all 27 URLs in taggedskinclinic.com&apos;s sitemap (December 2026), reading the raw HTML as Google receives it, and timed server responses with direct requests (Google PageSpeed was unavailable on the day). Review and listing data come from Fresha: the clinic&apos;s own listing and Fresha&apos;s skin tag removal pages for Marylebone, Marylebone High Street and Bryanston &amp; Dorset Square. No Google Business Profile was found and Google ratings were not confirmed. Search positions are a one-time snapshot from a web search tool, not Google rank tracking. Competitor DPN prices come from those clinics&apos; own websites. The SEO Health Score of 34/100 is Hizmedia&apos;s own weighting (content 23%, technical 22%, on-page 20%, schema, performance and AI readiness 10% each, images 5%), not a Google metric. Compliance points are things worth checking, not legal advice.</footer>
          </div>
        </div>
      </div>

      {/* ============ PAGE 7: EXECUTIVE SUMMARY ============ */}
      <div className={`page${activeTab === "summary" ? " active" : ""}`} id="summary">

        <div className="hz-header">
          <div className="wrap">
            <div className="hz-brand-row">
              <img className="hz-logo" src="/hizmedia-assets/hizmedia-logo.png" alt="Hizmedia" />
              <span className="hz-x" aria-hidden="true">×</span>
              <img className="hz-client-logo" src="/tagged-skin-clinic/logo-square.png" alt="Tagged Skin Clinic" />
            </div>
            <div className="hz-doc-tag">Executive Summary · Tagged Skin Clinic · Dec 2026</div>
          </div>
        </div>

        <section className="hz-hero" style={{borderTop: 'none'}}>
          <div className={`wrap${execHeroReveal.inView ? " in-view" : ""}`} ref={execHeroReveal.ref}>
            <div className="hz-eyebrow">The short version</div>
            <h2>You&apos;ve built the clinic. Now the website needs to catch up.</h2>
            <p className="hz-lede">Tagged Skin Clinic has a real specialism, prices below the other London clinics we checked, and the top spot on Fresha&apos;s Marylebone skin tag list. The website tells a different story: placeholder text, another business in its policies, three Book buttons that go nowhere and 26 pages with near-identical titles. This page is the short version of what we found and what we&apos;d do.</p>

            <div className="hz-stat-bar">
              <div className="hz-stat"><CountUp value={27} className="hz-num" /><div className="hz-label">Pages crawled</div><div className="hz-foot">Every URL in the sitemap</div></div>
              <div className="hz-stat"><CountUp value={26} className="hz-num" /><div className="hz-label">Near-identical titles</div><div className="hz-foot">So pages can&apos;t rank for their own treatment</div></div>
              <div className="hz-stat"><CountUp value={3} className="hz-num" /><div className="hz-label">Broken Book buttons</div><div className="hz-foot">Each one a client lost at the last step</div></div>
              <div className="hz-stat"><CountUp value={34} suffix="/100" className="hz-num" /><div className="hz-label">SEO Health Score</div><div className="hz-foot">Hizmedia&apos;s weighting, not a Google metric</div></div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="hz-sec-head">
              <div className="hz-eyebrow">Four findings</div>
              <h3>What is actually holding the clinic back.</h3>
              <p>Nothing here is a mystery. It is four specific, fixable gaps between the real clinic and what the website shows.</p>
            </div>
            <div className={`hz-findings${execFindingsReveal.inView ? " in-view" : ""}`} ref={execFindingsReveal.ref}>
              <div className="hz-finding">
                <span className="hz-finding-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></span>
                <div className="hz-who">On-page SEO</div>
                <h4>Every page has the same title.</h4>
                <p>21 pages are titled word for word the same, and the milia, thread vein and blood spot pages are copies of the DPN page. Google can&apos;t tell which page answers which search.</p>
              </div>
              <div className="hz-finding">
                <span className="hz-finding-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="15" x2="15" y2="15"/><line x1="9" y1="11" x2="12" y2="11"/></svg></span>
                <div className="hz-who">Trust</div>
                <h4>Placeholder text and another name.</h4>
                <p>The FAQ page is lorem ipsum, and the privacy policy and terms belong to Blemish Removal Connect, a lead-generation service, with a different email address.</p>
              </div>
              <div className="hz-finding">
                <span className="hz-finding-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></span>
                <div className="hz-who">Booking</div>
                <h4>Three Book buttons go nowhere.</h4>
                <p>They point to a page that doesn&apos;t exist, while the store lists treatments at £0.00 and £300. Fresha, where booking actually works, is the one place with the right prices.</p>
              </div>
              <div className="hz-finding">
                <span className="hz-finding-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg></span>
                <div className="hz-who">Local search</div>
                <h4>First on Fresha, missing from search.</h4>
                <p>Fresha lists you first in Marylebone, but with one review, no Google profile found and three different areas named across the web.</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="hz-sec-head">
              <div className="hz-eyebrow">The path</div>
              <h3>Three stages, in order.</h3>
              <p>Fix what visitors can see first. Everything else builds from there.</p>
            </div>
            <div className={`hz-path${execPathReveal.inView ? " in-view" : ""}`} ref={execPathReveal.ref}>
              <div className="hz-path-step">
                <div className="hz-path-dot"></div>
                <div className="hz-step-no">01 · 0 TO 2 WEEKS</div>
                <h5>Fix what clients see</h5>
                <p>Replace the placeholder FAQ, point every Book button at Fresha, clear the £0.00 store, and show one address everywhere.</p>
              </div>
              <div className="hz-path-step">
                <div className="hz-path-dot"></div>
                <div className="hz-step-no">02 · 2 TO 6 WEEKS</div>
                <h5>Launch the new site</h5>
                <p>The homepage from the mock, a page per treatment, unique titles, schema and redirects from every old address.</p>
              </div>
              <div className="hz-path-step">
                <div className="hz-path-dot"></div>
                <div className="hz-step-no">03 · ONGOING</div>
                <h5>Build the reviews</h5>
                <p>Set up the Google profile, and ask for a review at every 6-week follow-up, when clients can see their results.</p>
              </div>
            </div>
          </div>
        </section>

        <section style={{borderBottom: 'none'}}>
          <div className="wrap">
            <div className={`hz-feature${execFeatureReveal.inView ? " in-view" : ""}`} ref={execFeatureReveal.ref}>
              <div className="hz-grid-overlay"></div>
              <div className="hz-glow"></div>
              <div className="hz-feature-inner">
                <div className="hz-flourish">Let&apos;s make it official.</div>
                <h3>The recommended level is SEO pages.</h3>
                <p>People search for DPN and skin tag removal by name, and the pages that should win those searches are the copied ones. SEO pages gives each of your five treatments its own page, priced and answered, on top of the new homepage, with booking staying on Fresha. Basic pages is £1,000 if you&apos;d rather start smaller.</p>
                <div className="hz-price-row">
                  <div>
                    <div className="hz-price-tag">SEO pages, one-off</div>
                    <div className="hz-price">£1,500</div>
                  </div>
                  <div>
                    <div className="hz-price-tag">Optional maintenance</div>
                    <div className="hz-price">£100<small>/mo</small></div>
                  </div>
                </div>
                <button type="button" className="hz-btn" onClick={() => selectTab("next")}>See both levels</button>
              </div>
            </div>
          </div>
        </section>

        <div className="wrap">
          <p className="hz-foot">Methodology: findings drawn from a crawl of all 27 pages in taggedskinclinic.com&apos;s sitemap, the clinic&apos;s Fresha listing and Fresha&apos;s skin tag removal pages for Marylebone and nearby areas, and competitors&apos; published DPN prices (December 2026). Full detail across every finding sits in the other tabs of this report. Prepared by Hizmedia for Karla at Tagged Skin Clinic.</p>
        </div>

      </div>

      <footer className="mr-footer">
        <div className="wrap">
          <img className="mr-footer-logo" src="/hizmedia-assets/hizmedia-logo.png" alt="Hizmedia" />
          <div className="mr-footer-text">
            <div className="mr-footer-tagline">Market research &amp; audit, prepared by Hizmedia</div>
            <div className="mr-footer-copy">© 2026 Hizmedia. Findings based on live data pulled December 2026.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
