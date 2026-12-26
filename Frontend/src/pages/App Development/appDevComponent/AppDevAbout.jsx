import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const appDevHeroImg = "https://i.ibb.co/3YFS8j0N/BM-Site-Images.jpg";

const NAV = [
  { fa: "fa-brands fa-android", label: "Android App Development", to: "/android-app-development" },
  { fa: "fa-brands fa-apple", label: "iOS App Development", to: "/ios-app-development" },
  { fa: "fa-brands fa-react", label: "React Native Apps", to: "/react-native-apps" },
  { fa: "fa-solid fa-bolt", label: "Flutter App Development", to: "/flutter-app-development" },
  { fa: "fa-solid fa-cubes", label: "Custom Mobile & SaaS", to: "/custom-mobile-saas-apps" },
  { fa: "fa-solid fa-pen-ruler", label: "App UI/UX & Maintenance", to: "/app-ui-ux-maintenance" },
];

const REASONS = [
  {
    fa: "fa-solid fa-mobile-screen-button",
    title: "Direct Customer Reach",
    desc: "Stay on your customers' home screens with push notifications, instant access, and higher repeat engagement.",
  },
  {
    fa: "fa-solid fa-bolt",
    title: "Faster & Smoother UX",
    desc: "Deliver native-grade speed, offline support, and frictionless journeys compared to mobile browsers.",
  },
  {
    fa: "fa-solid fa-cart-shopping",
    title: "Higher Conversions & Orders",
    desc: "One-tap checkout, saved preferences, and UPI/card payments boost repeat purchases and revenue.",
  },
  {
    fa: "fa-solid fa-gears",
    title: "Automate Business Operations",
    desc: "Streamline bookings, field-team tracking, inventory, and customer support from one connected app.",
  },
  {
    fa: "fa-solid fa-crown",
    title: "Stand Out From Competitors",
    desc: "Build stronger brand loyalty with a dedicated Android & iOS app tailored to your business model.",
  },
];

const STATS = [
  {
    fa: "fa-solid fa-mobile-screen",
    key: "p",
    suffix: "+",
    label: "Mobile Apps Built",
    target: 50,
  },
  {
    fa: "fa-solid fa-face-smile",
    key: "s",
    suffix: "%",
    label: "Client Satisfaction",
    target: 98,
  },
  {
    fa: "fa-solid fa-award",
    key: "e",
    suffix: "+",
    label: "Years Experience",
    target: 3,
  },
];

const AppDevAbout = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [activeNav, setNav] = useState(0);
  const [counts, setCounts] = useState({ p: 0, s: 0, e: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          animCounts();
          io.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);

  const animCounts = () => {
    const targets = { p: 50, s: 98, e: 3 };
    let step = 0;
    const iv = setInterval(() => {
      step++;
      const r = 1 - Math.pow(1 - Math.min(step / 60, 1), 3);
      setCounts({
        p: Math.round(targets.p * r),
        s: Math.round(targets.s * r),
        e: Math.round(targets.e * r),
      });
      if (step >= 60) clearInterval(iv);
    }, 2000 / 60);
  };

  return (
    <section className="wda" ref={sectionRef}>
      <div className="wda-grid">
        {/* ══ LEFT SIDEBAR ══ */}
        <aside className="wda-sidebar">
          {/* ── CARD 1: Logo ── */}
          <div className="wda-main-card">
            <div className="wda-logo-row">
              <div className="wda-logo-img">
                <i className="fa-solid fa-mobile-screen-button" />
              </div>
              <div className="wda-logo-text">
                <b>Brandmingo</b>
                <span>App Engineering</span>
              </div>
            </div>
          </div>

          {/* ── CARD 2: Nav ── */}
          <div className="wda-main-card">
            <div className="wda-nav-wrap wda-nav-wrap--no-border">
              <ul className="wda-nav">
                {NAV.map((n, i) => (
                  <li
                    key={i}
                    className={activeNav === i ? "active" : ""}
                    onClick={() => {
                      setNav(i);
                      if (n.to.includes("#")) {
                        const id = n.to.split("#")[1];
                        const el = document.getElementById(id);
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      } else {
                        navigate(n.to);
                      }
                    }}
                  >
                    <span className="nl">
                      <i className={n.fa} />
                      {n.label}
                    </span>
                    <i className="fa-solid fa-chevron-right chev" />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── CARD 3: Call CTA ── */}
          <div className="wda-main-card wda-call">
            <i className="fa-solid fa-rocket wda-rocket" />
            <h3>
              Let's Build <span>Your App</span>
            </h3>
            <p>
              Have an app idea in mind? Let's turn it into a fast, scalable
              Android &amp; iOS product.
            </p>
            <a href="tel:+919990613140" className="wda-ring">
              <i className="fa-solid fa-phone" />
            </a>

            <small className="wda-expert-label">Talk to an expert</small>
            <a href="tel:+919990613140" className="wda-phone">
              +91 99906 13140
            </a>
            <small className="wda-expert-label wda-timing">
              Mon – Sat | 10:00 AM – 7:00 PM
            </small>
          </div>

          {/* ── CARD 4: Stats ── */}
          <div className="wda-main-card">
            <div className="wda-stats-wrap">
              <p className="wda-stats-lbl">Our Work Speaks</p>
              {STATS.map((s) => (
                <div className="wda-stat" key={s.key}>
                  <div className="wda-stat-ic">
                    <i className={s.fa} />
                  </div>
                  <div>
                    <b>
                      {counts[s.key]}
                      {s.suffix}
                    </b>
                    <span>{s.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── CARD 5: PDF ── */}
          <a
            href="src/assets/images/Brochure/BM Brochure.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="wda-pdf-card"
          >
            <span className="wda-dl-label">
              <i className="fa-solid fa-file-pdf" />
              Brochure (PDF)
            </span>

            <div className="wda-dl-btn">
              <i className="fa-solid fa-download" />
            </div>
          </a>
        </aside>
        {/* ══ END SIDEBAR ══ */}

        {/* ══ RIGHT MAIN CONTENT ══ */}
        <main className="wda-main">
          <div className="wda-hero">
            <img
              src={appDevHeroImg}
              alt="Mobile App Development Banner - Brandmingo"
              className="wda-hero-img"
            />
            <div className="wda-hero-ov">
              <div className="wda-hero-txt">
                <div className="wda-hero-badge">
                  <i className="fa-solid fa-mobile-screen-button" />
                  About App Development
                </div>
                <h2>
                  Engineering Scalable Mobile Apps{" "}
                  <span> for Android &amp; iOS</span>
                </h2>
              </div>
            </div>
          </div>

          <article>
            <div className="wda-lbl">
              <i className="fa-solid fa-circle" />
              Introduction
            </div>
            <h2 className="wda-h1">
              Turn Your Business Idea Into a High-Performing Mobile App
            </h2>
            <p className="wda-p">
              A mobile app puts your brand directly in your customers' pockets.
              Whether you are launching an on-demand service, e-commerce store,
              booking platform, or enterprise SaaS product, modern app
              development delivers speed, convenience, and unmatched retention.
              <br />
              <br />
              At Brandmingo (Noida Sector 62), we build custom Android, iOS,
              React Native, and Flutter applications backed by secure cloud
              APIs, intuitive UI/UX design, and complete Play Store &amp; App
              Store launch support.
            </p>

            <div className="wda-lbl" style={{ marginTop: "40px" }}>
              <i className="fa-solid fa-circle" />
              Strategy
            </div>
            <h3 className="wda-h2">WHY YOUR BUSINESS NEEDS A MOBILE APP</h3>

            <div className="wda-reasons">
              {REASONS.map((r, i) => (
                <div
                  className="wda-r"
                  key={i}
                  style={
                    visible
                      ? { animation: `wda-fade-up 0.55s ${i * 0.1}s forwards` }
                      : {}
                  }
                >
                  <div className="wda-r-ico">
                    <i className={r.fa} />
                  </div>
                  <h5>{r.title}</h5>
                  <p>{r.desc}</p>
                </div>
              ))}
            </div>

            <div className="wda-quote">
              <div className="wda-quote-icon">
                <i className="fa-solid fa-quote-right" />
              </div>
              <span>
                A great mobile app isn't just software — it's your{" "}
                <em>fastest channel for loyalty, orders, and daily growth.</em>
              </span>
            </div>

            <div className="wda-img-cards">
              <div className="wda-img-card">
                <img
                  src="https://i.ibb.co/jvrt6Xy0/laptop-with-code-desk-home-office-980225-34580.jpg"
                  alt="Mobile App Development - Brandmingo"
                />
                <div className="wda-img-card-body">
                  <div className="wda-img-card-icon">
                    <i className="fa-solid fa-mobile-screen" />
                  </div>
                  <p>
                    Clean, intuitive Android &amp; iOS interfaces built for
                    60fps smoothness and effortless user journeys.
                  </p>
                  <a href="#contact" className="wda-img-card-arrow">
                    <i className="fa-solid fa-arrow-right" />
                  </a>
                </div>
              </div>

              <div className="wda-img-card">
                <img
                  src="https://i.ibb.co/Zz0MNRM4/website-developement-image-Brandmingo.avif"
                  alt="Cross-Platform App Solutions"
                />
                <div className="wda-img-card-body">
                  <div className="wda-img-card-icon">
                    <i className="fa-solid fa-server" />
                  </div>
                  <p>
                    Robust backend APIs, real-time notifications, and secure
                    payment integrations designed to scale with your users.
                  </p>
                  <a href="#contact" className="wda-img-card-arrow">
                    <i className="fa-solid fa-arrow-right" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        </main>
      </div>
    </section>
  );
};

export default AppDevAbout;
