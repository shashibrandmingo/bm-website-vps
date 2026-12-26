import React, { useEffect, useState } from "react";
import Swiper from "swiper";
import { Link } from "react-router-dom";
import SEO from "../../components/SEO/SEO";
import { APP_SUB_SERVICES } from "./appSubServicesData";
import d1 from "../../assets/images/resource/service-d1.jpg";
import d2 from "../../assets/images/resource/service-d2.jpg";
import RelatedServices from "../../components/RelatedServices/RelatedServices";
import ReactExpertiseDetails from "../../components/ReactExpertiseDetails/ReactExpertiseDetails";
import TechnologyStack from "../../components/TechnologyStack/TechnologyStack";
import WhyChooseBrandmingo from "../../servicespags/ReactComponents/WhyChooseBrandmingo";
import CtaBanner from "../../servicespags/ReactComponents/CtaBanner";
import EngagementModels from "../../servicespags/ReactComponents/EngagementModels";
import PricingSection from "../../servicespags/ReactComponents/PricingSection";
import ProcessSection from "../../servicespags/ReactComponents/ProcessSection";
import ModernDigital from "../../components/ReactExpertiseTabs/ModernDigital";
import Reactslider from "../../components/PortfolioSlider/Reactslider";

const ReactAtomSVG = () => (
  <svg
    viewBox="0 0 300 300"
    xmlns="http://www.w3.org/2000/svg"
    style={{ width: "100%", height: "100%" }}
  >
    <defs>
      <radialGradient id="rnCoreG" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FF5D00" />
        <stop offset="100%" stopColor="#ff8c42" />
      </radialGradient>
      <filter id="rnGlow">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <ellipse cx="150" cy="150" rx="135" ry="48" fill="none" stroke="#FF5D00" strokeWidth="2.5" opacity="0.9" filter="url(#rnGlow)" />
    <ellipse cx="150" cy="150" rx="135" ry="48" fill="none" stroke="#FF5D00" strokeWidth="2.5" opacity="0.9" transform="rotate(60 150 150)" filter="url(#rnGlow)" />
    <ellipse cx="150" cy="150" rx="135" ry="48" fill="none" stroke="#FF5D00" strokeWidth="2.5" opacity="0.9" transform="rotate(120 150 150)" filter="url(#rnGlow)" />
    <circle cx="150" cy="150" r="18" fill="url(#rnCoreG)" filter="url(#rnGlow)" />
    <circle cx="150" cy="150" r="10" fill="#fff" opacity="0.9" />
  </svg>
);

const FlutterHeroSVG = () => (
  <svg
    viewBox="0 0 300 300"
    xmlns="http://www.w3.org/2000/svg"
    style={{ width: "100%", height: "100%" }}
  >
    <defs>
      <linearGradient id="flGradTop" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffb37a" />
        <stop offset="100%" stopColor="#FF5D00" />
      </linearGradient>
      <linearGradient id="flGradBot" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FF5D00" />
        <stop offset="100%" stopColor="#c43e00" />
      </linearGradient>
      <filter id="flGlow">
        <feGaussianBlur stdDeviation="4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <circle
      cx="150"
      cy="150"
      r="125"
      fill="none"
      stroke="#FF5D00"
      strokeWidth="1.5"
      strokeDasharray="6 8"
      opacity="0.45"
    />
    <g filter="url(#flGlow)" transform="translate(14, 0)">
      {/* Top main Flutter wing */}
      <polygon points="154,54 74,134 99,159 204,54" fill="url(#flGradTop)" />
      {/* Middle Flutter wing */}
      <polygon points="154,126 111,169 136,194 204,126" fill="url(#flGradTop)" />
      {/* Bottom folded wing */}
      <polygon points="136,194 154,212 204,212 161,169" fill="url(#flGradBot)" />
      {/* Center fold shadow */}
      <polygon points="111,169 136,194 161,169 136,144" fill="#ff944d" opacity="0.92" />
    </g>
  </svg>
);

const CustomSaaSSVG = () => (
  <svg
    viewBox="0 0 300 300"
    xmlns="http://www.w3.org/2000/svg"
    style={{ width: "100%", height: "100%" }}
  >
    <defs>
      <linearGradient id="saasGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffb37a" />
        <stop offset="100%" stopColor="#FF5D00" />
      </linearGradient>
      <filter id="saasGlow">
        <feGaussianBlur stdDeviation="3.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <circle cx="150" cy="150" r="126" fill="none" stroke="#FF5D00" strokeWidth="1.5" strokeDasharray="6 8" opacity="0.45" />
    <g filter="url(#saasGlow)">
      {/* Isometric 3D SaaS Cube */}
      <polygon points="150,62 222,103 150,144 78,103" fill="url(#saasGrad)" opacity="0.95" />
      <polygon points="78,103 150,144 150,226 78,185" fill="#FF5D00" opacity="0.75" />
      <polygon points="222,103 150,144 150,226 222,185" fill="#c43e00" opacity="0.9" />
      {/* Orbiting API nodes */}
      <circle cx="150" cy="62" r="6" fill="#fff" />
      <circle cx="78" cy="185" r="5" fill="#ffb37a" />
      <circle cx="222" cy="185" r="5" fill="#ffb37a" />
    </g>
  </svg>
);

const AppUIUXSVG = () => (
  <svg
    viewBox="0 0 300 300"
    xmlns="http://www.w3.org/2000/svg"
    style={{ width: "100%", height: "100%" }}
  >
    <defs>
      <linearGradient id="uiuxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffb37a" />
        <stop offset="100%" stopColor="#FF5D00" />
      </linearGradient>
      <filter id="uiuxGlow">
        <feGaussianBlur stdDeviation="3.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <circle cx="150" cy="150" r="126" fill="none" stroke="#FF5D00" strokeWidth="1.5" strokeDasharray="6 8" opacity="0.45" />
    <g filter="url(#uiuxGlow)">
      {/* Phone Frame */}
      <rect x="96" y="64" width="108" height="172" rx="18" fill="#121212" stroke="url(#uiuxGrad)" strokeWidth="3.5" />
      <line x1="134" y1="78" x2="166" y2="78" stroke="#FF5D00" strokeWidth="3" strokeLinecap="round" />
      {/* UI Wireframe Cards Inside */}
      <rect x="112" y="96" width="76" height="44" rx="8" fill="url(#uiuxGrad)" opacity="0.9" />
      <rect x="112" y="150" width="34" height="34" rx="7" fill="#FF5D00" opacity="0.55" />
      <rect x="154" y="150" width="34" height="34" rx="7" fill="#FF5D00" opacity="0.35" />
      <rect x="112" y="194" width="76" height="16" rx="8" fill="#FF5D00" opacity="0.8" />
      {/* Pen / Gear Accent */}
      <circle cx="204" cy="92" r="18" fill="#151515" stroke="#FF5D00" strokeWidth="2.5" />
      <path d="M198 98 L210 86 M206 86 L210 86 L210 90" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </svg>
);

const GradientText = ({ text, fontFamily }) => (
  <>
    <style>{`
      @property --gt-bg1x { syntax: "<number>"; inherits: true; initial-value: 25; }
      @property --gt-bg2x { syntax: "<number>"; inherits: true; initial-value: 35; }
      @property --gt-bg2y { syntax: "<number>"; inherits: true; initial-value: 40; }
      @property --gt-bg3x { syntax: "<number>"; inherits: true; initial-value: 45; }
      @property --gt-bg3y { syntax: "<number>"; inherits: true; initial-value: 20; }
      .gt-text {
        font-family: ${fontFamily || "var(--heading-font-family)"};
        font-size: clamp(48px, 9vw, 92px);
        font-weight: 700;
        line-height: 1;
        letter-spacing: -0.02em;
        margin: 0;
        display: block;
        width: 100%;
        mix-blend-mode: lighten;
        background:
          url("data:image/svg+xml,%3Csvg viewBox='0 0 600 600' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"),
          conic-gradient(from 120deg at calc(var(--gt-bg1x) * 1%) 85%, hsl(15deg 100% 8%), hsl(20deg 100% 30%), hsl(25deg 100% 55%), hsl(30deg 100% 65%), hsl(35deg 95% 72%), hsl(40deg 100% 78%), hsl(45deg 100% 85%), hsl(38deg 100% 72%), hsl(28deg 100% 58%), hsl(20deg 100% 40%), hsl(15deg 100% 10%)),
          radial-gradient(ellipse at calc(var(--gt-bg2x) * 1%) calc(var(--gt-bg2y) * 1%), rgba(255,220,180,0.98) 10%, transparent 38%),
          radial-gradient(ellipse at calc(var(--gt-bg3x) * 1%) calc(var(--gt-bg3y) * 1%), hsl(30deg 100% 65%), transparent 38%);
        background-size: 500px, cover, cover, cover;
        background-blend-mode: color-burn;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        animation: gt-shift 18s linear infinite alternate;
      }
      @keyframes gt-shift {
        0%   { --gt-bg1x:25; --gt-bg2x:35; --gt-bg2y:40; --gt-bg3x:45; --gt-bg3y:20; }
        25%  { --gt-bg1x:15; --gt-bg2x:75; --gt-bg2y:25; --gt-bg3x:30; --gt-bg3y:10; }
        50%  { --gt-bg1x:8;  --gt-bg2x:20; --gt-bg2y:20; --gt-bg3x:40; --gt-bg3y:45; }
        75%  { --gt-bg1x:38; --gt-bg2x:55; --gt-bg2y:8;  --gt-bg3x:18; --gt-bg3y:15; }
        100% { --gt-bg1x:25; --gt-bg2x:35; --gt-bg2y:40; --gt-bg3x:45; --gt-bg3y:20; }
      }
    `}</style>
    <span className="gt-text">{text}</span>
  </>
);

const AppSubServicePage = ({ serviceKey, openPopup }) => {
  const data = APP_SUB_SERVICES[serviceKey];
  const [activeIndex, setActiveIndex] = useState(null);
  const [ff, setFf] = useState("var(--heading-font-family)");

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveIndex(null);

    const root = getComputedStyle(document.documentElement);
    const hff = root.getPropertyValue("--heading-font-family").trim();
    if (hff) setFf(hff);

    const swiper = new Swiper(".project-image-slider", {
      slidesPerView: 2,
      spaceBetween: 20,
      loop: true,
      autoHeight: false,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
      breakpoints: {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
      },
    });

    return () => {
      if (swiper && swiper.destroy) {
        swiper.destroy(true, true);
      }
    };
  }, [serviceKey]);

  if (!data) return null;

  return (
    <div className="page-wrapper">
      <SEO
        title={data.seoTitle}
        description={data.seoDescription}
        canonical={`https://brandmingo.com${data.slug}`}
        keywords={data.seoKeywords}
      />

      <style>{`
        .wd-outer { display: flex; align-items: flex-start; }
        .wd-content-col { flex: 1; min-width: 0; padding-left: 30px; }
        @media (max-width: 991px) { .wd-outer { flex-direction: column; } .wd-content-col { padding-left: 0; } }
      `}</style>

      {/* HERO (Exact ReactDetailsHero UI) */}
      <section className="rdh-section">
        <div className="auto-container">
          <div className="rdh-grid">
            <div className="rdh-top-block">
              <div className="rdh-eyebrow">Premium App Solution</div>
              <h1 className="title">{data.heroTitleTop}</h1>
              <div className="rdh-liquid-wrap">
                <GradientText text={data.heroTitleAccent} fontFamily={ff} />
              </div>
              <ul className="rdh-breadcrumb">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li className="sep">/</li>
                <li>
                  <Link to="/app-development">App Development</Link>
                </li>
                <li className="sep">/</li>
                <li className="active">{data.heroTitleTop}</li>
              </ul>
            </div>

            <div className="rdh-right">
              <div className="rdh-ring-1" />
              <div className="rdh-ring-2" />
              <div className="rdh-img-glow" />
              <div className="rdh-atom-wrap" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                {data.heroIcon === "react-atom" ? (
                  <ReactAtomSVG />
                ) : data.heroIcon === "flutter-svg" ? (
                  <FlutterHeroSVG />
                ) : data.heroIcon === "saas-svg" ? (
                  <CustomSaaSSVG />
                ) : data.heroIcon === "uiux-svg" ? (
                  <AppUIUXSVG />
                ) : (
                  <img
                    src={data.heroIcon || "/appicon/App Store icon.gif"}
                    alt={`${data.heroTitleTop} ${data.heroTitleAccent}`}
                    style={{
                      width: "75%",
                      height: "75%",
                      objectFit: "contain",
                      borderRadius: "28px",
                      filter: "drop-shadow(0 12px 30px rgba(255, 107, 30, 0.35))",
                    }}
                  />
                )}
              </div>
              <div className="rdh-chip rdh-chip-1">
                <i className="fas fa-bolt" /> 60fps Native Feel
              </div>
              <div className="rdh-chip rdh-chip-2">
                <i className="fas fa-mobile-alt" /> Android &amp; iOS
              </div>
              <div className="rdh-chip rdh-chip-3">
                <i className="fas fa-shield-alt" /> Store Ready
              </div>
              <span className="rdh-vert-label">
                Android · iOS · React Native · Flutter
              </span>
            </div>

            <div className="rdh-bottom-block">
              <p className="rdh-desc">{data.heroDesc}</p>
              <div className="rdh-btn-row">
                <a
                  href="/"
                  className="rdh-btn-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    if (openPopup) openPopup();
                  }}
                >
                  Discuss Your App Requirements
                  <i className="fas fa-arrow-right" />
                </a>
                <Link to="/portfolio" className="rdh-btn-ghost">
                  <i className="fas fa-play" />
                  View Our Work
                </Link>
              </div>

              <div className="rdh-badges">
                <div className="rdh-badge">
                  <img
                    src="/Cloudinary-images/f-500_icvdap.svg"
                    className="rdh-badge-logo"
                    alt="Fortune 500"
                  />
                  <div className="rdh-badge-text">
                    <strong>Fortune 500</strong>
                    <span>Trusted by Companies</span>
                  </div>
                </div>
                <div className="rdh-badge">
                  <img
                    src="/Cloudinary-images/ica_hx4ujj.svg"
                    className="rdh-badge-logo"
                    alt="ICA"
                  />
                  <div className="rdh-badge-text">
                    <strong>ICA Certified</strong>
                    <span>International Compliance</span>
                  </div>
                </div>
                <div className="rdh-badge">
                  <img
                    src="/Cloudinary-images/topp-dev_l9jcyb.png"
                    className="rdh-badge-logo"
                    alt="Top Devs"
                  />
                  <div className="rdh-badge-text">
                    <strong>Top Developers</strong>
                    <span>Award Recognised</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN (Exact ReactDetails UI) */}
      <section
        className="services-details pt-120 pb-120"
        style={{ marginTop: "40px", marginBottom: "120px" }}
      >
        <div className="service-details-page">
          <div className="container">
            <div className="wd-outer">
              <div className="wd-content-col">
                <div className="services-details__content">
                  {/* S1 — Build Section */}
                  <div className="react-build-section mt-5">
                    <div className="row align-items-center">
                      <div className="col-lg-6 col-md-12">
                        <div className="react-build-content">
                          <h3 className="mt-0 mb-3 theme-h3">
                            {data.aboutHeading}
                          </h3>
                          <p className="text mb-3">{data.introP1}</p>
                          <p className="text mb-4">{data.introP2}</p>

                          <div className="react-stats-row">
                            <div className="react-stat-item">
                              <span className="react-stat-num">60fps</span>
                              <span className="react-stat-label">
                                Smooth Native Feel
                              </span>
                            </div>
                            <div className="react-stat-divider" />
                            <div className="react-stat-item">
                              <span className="react-stat-num">98%</span>
                              <span className="react-stat-label">
                                Client Satisfaction
                              </span>
                            </div>
                            <div className="react-stat-divider" />
                            <div className="react-stat-item">
                              <span className="react-stat-num">50+</span>
                              <span className="react-stat-label">
                                Apps Launched
                              </span>
                            </div>
                          </div>

                          <div className="react-feature-tag">
                            <i className="fas fa-mobile-alt spin-icon" />
                            <span>High Performance Guaranteed</span>
                          </div>
                        </div>
                      </div>

                      <div className="col-lg-6 col-md-12">
                        <div className="react-build-image-wrapper">
                          <div className="image-glass-card">
                            <img
                              src="https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80"
                              alt={data.h1}
                              className="main-react-img"
                            />
                            <div className="floating-badge top-right">
                              <i className="fas fa-bolt" style={{ marginRight: "5px" }} />
                              Fast
                            </div>
                            <div className="floating-badge bottom-left">
                              <i
                                className="fas fa-expand-arrows-alt"
                                style={{ marginRight: "5px" }}
                              />
                              Scalable
                            </div>

                            <div className="floating-code-card">
                              <span className="code-dot red" />
                              <span className="code-dot yellow" />
                              <span className="code-dot green" />
                              <p className="code-line">
                                <span className="code-blue">const</span> MobileApp{" "}
                                <span className="code-white">= () =&gt;</span>{" "}
                                <span className="code-orange">&#123;</span>
                              </p>
                              <p className="code-line" style={{ paddingLeft: "12px" }}>
                                <span className="code-blue">return</span>{" "}
                                <span className="code-orange">&lt;AppReady /&gt;</span>
                              </p>
                              <p className="code-line">
                                <span className="code-orange">&#125;</span>
                              </p>
                            </div>
                          </div>

                          <div className="corner-accent top-left-accent" />
                          <div className="corner-accent bottom-right-accent" />
                          <div className="bg-glow-circle" />
                        </div>
                      </div>
                    </div>

                    <style>{`
                      .react-build-section { position: relative; padding: 40px 0; }
                      .react-build-content { padding-right: 30px; }
                      .react-stats-row {
                        display: flex; align-items: center; gap: 0; margin-bottom: 28px;
                        background: linear-gradient(125deg, #e85c0d 0%, #ff6b1e 40%, #ff9a5c 75%, #ff6b1e 100%);
                        border-radius: 16px; overflow: hidden;
                      }
                      .react-stat-item { display: flex; flex-direction: column; gap: 4px; flex: 1; text-align: center; padding: 20px 24px; }
                      .react-stat-num { font-family: var(--heading-font-family); font-size: 26px; font-weight: 700; color: #fff; line-height: 1; }
                      .react-stat-label { font-family: var(--body-font-family); font-size: 12px; color: rgba(255,255,255,0.78); letter-spacing: 0.3px; }
                      .react-stat-divider { width: 1px; height: 36px; background: rgba(255,255,255,0.25); flex-shrink: 0; }
                      .react-feature-tag {
                        display: inline-flex; align-items: center; gap: 10px;
                        background: rgba(var(--theme-color1-rgb), 0.1);
                        border: 1px solid rgba(var(--theme-color1-rgb), 0.2);
                        padding: 8px 16px; border-radius: 50px;
                        font-family: var(--heading-font-family); font-size: 13px; font-weight: 600; color: var(--theme-color1);
                      }
                      .react-build-image-wrapper { position: relative; display: flex; justify-content: center; align-items: center; padding: 30px; }
                      .corner-accent { position: absolute; width: 60px; height: 60px; z-index: 0; }
                      .top-left-accent { top: 10px; left: 10px; border-top: 2px solid var(--theme-color1); border-left: 2px solid var(--theme-color1); border-radius: 4px 0 0 0; opacity: 0.5; }
                      .bottom-right-accent { bottom: 10px; right: 10px; border-bottom: 2px solid var(--theme-color1); border-right: 2px solid var(--theme-color1); border-radius: 0 0 4px 0; opacity: 0.5; }
                      .image-glass-card {
                        position: relative; z-index: 2; border-radius: 24px; padding: 15px;
                        background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255,255,255,0.08);
                        backdrop-filter: blur(10px); transition: transform 0.5s ease;
                      }
                      .main-react-img { width: 100%; height: auto; border-radius: 18px; display: block; box-shadow: 0 20px 40px rgba(0,0,0,0.3); }
                      .image-glass-card:hover { transform: translateY(-10px) rotate(1deg); }
                      .floating-badge {
                        position: absolute; background: var(--theme-color1); color: #fff; padding: 6px 18px;
                        border-radius: 50px; font-family: var(--heading-font-family); font-weight: 700; font-size: 12px;
                        text-transform: uppercase; letter-spacing: 1px; box-shadow: 0 10px 20px rgba(var(--theme-color1-rgb), 0.3);
                        z-index: 3; display: flex; align-items: center;
                      }
                      .top-right { top: -10px; right: -10px; }
                      .bottom-left { bottom: 20px; left: -20px; }
                      .floating-code-card {
                        position: absolute; bottom: -18px; right: -18px; background: #1a1a2e;
                        border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 12px 16px;
                        z-index: 4; min-width: 160px; box-shadow: 0 12px 32px rgba(0,0,0,0.4);
                      }
                      .floating-code-card p { margin: 0; font-family: monospace; font-size: 11px; line-height: 1.7; }
                      .code-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 4px; margin-bottom: 8px; }
                      .red { background: #ff5f57; } .yellow { background: #febc2e; } .green { background: #28c840; }
                      .code-blue { color: #79b8ff; } .code-orange { color: var(--theme-color1, #ff6b1e); }
                      .code-white { color: rgba(255,255,255,0.78); } .code-line { margin: 0 !important; }
                      .bg-glow-circle { position: absolute; width: 300px; height: 300px; background: var(--theme-color1); filter: blur(100px); opacity: 0.12; z-index: 1; }
                      @media (max-width: 991px) {
                        .react-build-content { padding-right: 0; text-align: center; margin-bottom: 50px; }
                        .react-build-image-wrapper { max-width: 500px; margin: 0 auto; }
                        .floating-code-card { display: none; }
                      }
                    `}</style>
                  </div>

                  {/* S2 — Benefit Cards + Slider */}
                  <h3 style={{ marginTop: "60px" }} className="mb-2">
                    {data.introHeading}
                  </h3>
                  <p className="text mb-3">{data.typesDesc}</p>

                  <div className="row g-4 mb-4">
                    {data.reasons.map((item, i) => (
                      <div className="col-12 col-sm-6" key={i}>
                        <div className="benefit-card">
                          <div className="benefit-icon-wrap">
                            <i className={item.fa} />
                          </div>
                          <div>
                            <span className="benefit-label d-block">{item.title}</span>
                            <small style={{ color: "#555", fontSize: "13px" }}>{item.desc}</small>
                          </div>
                        </div>
                      </div>
                    ))}

                    <style>{`
                      .benefit-card {
                        display: flex; align-items: center; gap: 16px; padding: 16px 20px;
                        background: var(--theme-color-white); border-radius: 14px;
                        border: 1.5px solid rgba(0, 0, 0, 0.05); box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
                        transition: all 0.3s ease;
                      }
                      .benefit-card:hover { transform: translateY(-5px); box-shadow: 0 12px 30px rgba(0,0,0,0.1); border-color: var(--theme-color1); }
                      .benefit-icon-wrap {
                        width: 46px; height: 46px; min-width: 46px; border-radius: 12px;
                        background: linear-gradient(135deg, var(--theme-color1), #ff8d4d);
                        display: flex; align-items: center; justify-content: center;
                        box-shadow: 0 4px 10px rgba(255, 107, 30, 0.2);
                      }
                      .benefit-icon-wrap i { font-size: 18px; color: #ffffff; }
                      .benefit-label { font-family: var(--heading-font-family); font-size: 16px; font-weight: 600; color: #151515; }
                      .benefit-footer-text {
                        font-family: var(--body-font-family); font-size: var(--body-font-size);
                        line-height: var(--body-line-height); font-style: italic; opacity: 0.85;
                        color: var(--text-color); border-top: 1px solid var(--border-color2-rgba);
                        padding-top: 18px; margin-top: 8px;
                      }
                    `}</style>
                  </div>

                  <p className="benefit-footer-text mb-4">
                    Built for speed, retention, and seamless performance across Android and iOS devices.
                  </p>

                  {/* SLIDER */}
                  <div className="swiper project-image-slider pb-0" style={{ width: "100%" }}>
                    <div className="swiper-wrapper">
                      {[d1, d2].map((img, i) => (
                        <div className="swiper-slide" key={i}>
                          <div style={{ width: "100%", height: "220px", overflow: "hidden", borderRadius: "6px" }}>
                            <img
                              src={img}
                              alt={`${data.h1} - Brandmingo`}
                              loading="lazy"
                              decoding="async"
                              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* S3..S7 — Same ReactDetails Sections */}
                  <div className="tech-stack-section">
                    <TechnologyStack />
                  </div>

                  <div className="react-expertise-section">
                    <ReactExpertiseDetails />
                  </div>

                  <div className="process-section-wrapper">
                    <ProcessSection />
                  </div>

                  <div className="modern-cta-section">
                    <ModernDigital />
                    <CtaBanner />
                  </div>

                  <div className="why-brandmingo-section">
                    <WhyChooseBrandmingo />
                  </div>

                  <div className="engagement-section">
                    <EngagementModels />
                  </div>

                  <div className="pricing-final-section">
                    <PricingSection />
                  </div>

                  {/* FAQ */}
                  <div className="faq-content mt-2">
                    <h3 className="mb-3">Frequently Asked Question</h3>
                    <ul className="accordion-box mt-40">
                      {data.faqs.map((item, index) => (
                        <li
                          key={index}
                          className={`accordion block ${activeIndex === index ? "active-block" : ""}`}
                        >
                          <div
                            className="acc-btn"
                            onClick={() =>
                              setActiveIndex(activeIndex === index ? null : index)
                            }
                          >
                            {item.q}
                            <div
                              className={`icon fa ${activeIndex === index ? "fa-minus" : "fa-plus"}`}
                            />
                          </div>
                          <div
                            className={`acc-content ${activeIndex === index ? "current" : ""}`}
                          >
                            <div className="text">{item.a}</div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="related-portfolio-section">
          <RelatedServices />
        </div>

        <div className="portfolio-slider-section">
          <Reactslider />
        </div>
      </section>
    </div>
  );
};

export default AppSubServicePage;
