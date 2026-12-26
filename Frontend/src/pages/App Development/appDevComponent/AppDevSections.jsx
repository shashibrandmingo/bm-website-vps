import React, { useEffect, useRef, useState } from "react";
import { openEnquiryPopup } from "../../../utils/popup";

const APP_TYPES = [
  {
    fa: "fa-brands fa-android",
    num: "01",
    title: "Android App Development",
    desc: "Native Kotlin and Java Android apps engineered for speed, security, and smooth Google Play Store approval.",
  },
  {
    fa: "fa-brands fa-apple",
    num: "02",
    title: "iOS App Development",
    desc: "Sleek, high-performance iPhone and iPad apps built with Swift and Apple Human Interface Guidelines.",
  },
  {
    fa: "fa-solid fa-layer-group",
    num: "03",
    title: "Cross-Platform Apps",
    desc: "Single-codebase React Native and Flutter apps that launch faster on both Android and iOS without sacrificing quality.",
  },
  {
    fa: "fa-solid fa-cubes",
    num: "04",
    title: "Custom & On-Demand Apps",
    desc: "E-commerce, booking, delivery, fintech, and internal enterprise apps with real-time tracking and admin dashboards.",
  },
];

const TECHNOLOGIES = [
  {
    fa: "fa-brands fa-react",
    title: "React Native",
    desc: "Fast cross-platform mobile apps with native performance and shared JavaScript/TypeScript architecture.",
  },
  {
    fa: "fa-solid fa-bolt",
    title: "Flutter",
    desc: "Expressive, pixel-perfect UI and smooth 60fps animations for Android & iOS from a single Dart codebase.",
  },
  {
    fa: "fa-brands fa-android",
    title: "Kotlin & Swift",
    desc: "True native Android and iOS engineering for hardware-intensive, high-security, or enterprise-grade apps.",
  },
  {
    fa: "fa-solid fa-server",
    title: "Node.js & Firebase",
    desc: "Scalable cloud backends, REST/GraphQL APIs, real-time databases, and instant push notification pipelines.",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    fa: "fa-solid fa-magnifying-glass-chart",
    title: "Discovery & Product Scope",
    desc: "We map your business goals, target users, monetization model, and core app features before writing a single line of code.",
  },
  {
    num: "02",
    fa: "fa-solid fa-pen-ruler",
    title: "Wireframes & App UI/UX",
    desc: "Interactive Figma prototypes and mobile-first screens designed for thumb-friendly navigation and high retention.",
  },
  {
    num: "03",
    fa: "fa-solid fa-code",
    title: "App & API Development",
    desc: "Clean, modular frontend and backend engineering with secure authentication, payments, and cloud integrations.",
  },
  {
    num: "04",
    fa: "fa-solid fa-vial-circle-check",
    title: "QA & Device Testing",
    desc: "Rigorous testing across real Android and iOS devices for speed, battery efficiency, and crash-free stability.",
  },
  {
    num: "05",
    fa: "fa-solid fa-rocket",
    title: "Store Launch & Support",
    desc: "Complete Google Play Store & Apple App Store publishing, ASO setup, analytics, and ongoing feature updates.",
  },
];

const AppDevTypes = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="wds" id="app-types" ref={ref}>
      <div className="wds-container">
        <div className="wds-types-grid">
          <div className="wds-types-left">
            <div className="wds-section-label">What We Build</div>
            <h3 className="wds-types-heading">
              Custom Mobile App Solutions Designed for Every Business
            </h3>
            <p className="wds-types-desc">
              From consumer Android &amp; iOS apps to enterprise SaaS and
              on-demand platforms, Brandmingo engineers mobile products that
              users love and businesses rely on.
            </p>

            <div className="wds-deco" aria-hidden="true">
              <svg
                width="240"
                height="190"
                viewBox="0 0 240 190"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <radialGradient id="appDotFade" cx="20%" cy="20%" r="80%">
                    <stop offset="0%" stopColor="white" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="white" stopOpacity="0" />
                  </radialGradient>
                  <mask id="appGridMask">
                    <rect width="240" height="190" fill="url(#appDotFade)" />
                  </mask>
                </defs>

                <g mask="url(#appGridMask)">
                  {Array.from({ length: 10 }, (_, row) =>
                    Array.from({ length: 13 }, (_, col) => (
                      <circle
                        key={`${row}-${col}`}
                        cx={col * 20 + 4}
                        cy={row * 20 + 4}
                        r="1.4"
                        fill="#f97316"
                        opacity="0.5"
                      />
                    )),
                  )}
                </g>

                <path
                  d="M 0 190 Q 180 150 230 20"
                  stroke="#f97316"
                  strokeWidth="1.2"
                  fill="none"
                  opacity="0.45"
                  strokeLinecap="round"
                />

                <circle cx="205" cy="72" r="5" fill="#f97316" opacity="0.9" />
                <circle cx="205" cy="72" r="10" fill="#f97316" opacity="0.2" />
                <circle cx="205" cy="72" r="16" fill="#f97316" opacity="0.08" />
              </svg>
            </div>
          </div>

          <div className="wds-types-cards">
            {APP_TYPES.map((item, i) => (
              <div
                key={i}
                className={`wds-type-card${visible ? " wds-anim" : ""}`}
                style={visible ? { animationDelay: `${i * 0.1}s` } : {}}
              >
                <span className="wds-card-num">{item.num}</span>
                <div className="wds-card-icon">
                  <i className={item.fa} />
                </div>
                <h4 className="wds-card-title">{item.title}</h4>
                <p className="wds-card-desc">{item.desc}</p>
                <button
                  type="button"
                  className="wds-card-link"
                  onClick={openEnquiryPopup}
                >
                  Learn More <i className="fa-solid fa-arrow-right" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const AppDevTech = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="wdt" id="app-tech" ref={ref}>
      <div className="wdt-container">
        <div className="wdt-grid">
          <div className="wdt-left">
            <div className="wds-section-label">BUILT WITH MODERN TECH</div>
            <h3 className="wdt-heading">
              Tech That Powers High-Performance Mobile Apps
            </h3>
            <p className="wdt-desc">
              We use proven native and cross-platform frameworks to deliver
              fast, secure, and future-ready mobile applications tailored to
              your product roadmap.
            </p>
          </div>

          <div className="wdt-cards">
            {TECHNOLOGIES.map((item, i) => (
              <div
                key={i}
                className={`wdt-card${visible ? " wds-anim" : ""}`}
                style={visible ? { animationDelay: `${i * 0.1}s` } : {}}
              >
                <div className="wdt-card-icon">
                  <i className={item.fa} />
                </div>
                <div className="wdt-card-content">
                  <h4 className="wdt-card-title">{item.title}</h4>
                  <p className="wdt-card-desc">{item.desc}</p>
                  <div className="wdt-card-line" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const AppDevProcess = ({ openPopup }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="wdp" ref={ref}>
      <div className="wdp-container">
        <div className="wdp-grid">
          <div className="wdp-left">
            <div className="wds-section-label">OUR WORKFLOW</div>
            <h3 className="wdp-heading">Our Proven App Development Process</h3>
            <p className="wdp-desc">
              From idea validation to Play Store and App Store launch, our
              structured workflow ensures predictable timelines, clean code, and
              a delightful user experience.
            </p>

            <div className="wdp-cta">
              <div className="wdp-cta-icon">
                <i className="fa-solid fa-comments" />
              </div>
              <div className="wdp-cta-text">
                <h4>Have an app idea?</h4>
                <p>
                  Let's build a fast, reliable mobile app that scales your
                  business.
                </p>
                <button
                  className="wdp-cta-btn"
                  onClick={openPopup}
                  type="button"
                >
                  Let's Talk <i className="fa-solid fa-arrow-right" />
                </button>
              </div>
            </div>
          </div>

          <div className="wdp-steps">
            {PROCESS_STEPS.map((step, i) => (
              <div
                key={i}
                className={`wdp-step${visible ? " wds-anim" : ""}`}
                style={visible ? { animationDelay: `${i * 0.1}s` } : {}}
              >
                <div className="wdp-step-num">{step.num}</div>
                <div className="wdp-step-icon">
                  <i className={step.fa} />
                </div>
                <div className="wdp-step-body">
                  <h4>{step.title}</h4>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const AppDevSections = ({ openPopup }) => (
  <>
    <AppDevTypes />
    <AppDevTech />
    <AppDevProcess openPopup={openPopup} />
  </>
);

export default AppDevSections;
