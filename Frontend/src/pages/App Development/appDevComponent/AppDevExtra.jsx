import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const DIFF_FEATURES = [
  {
    fa: "fa-solid fa-gauge-high",
    title: "60fps Smooth Performance",
    desc: "Optimized rendering, fast API caching, and lightweight builds for lag-free mobile usage.",
  },
  {
    fa: "fa-solid fa-bell",
    title: "Push Notifications & Engagement",
    desc: "Re-engage users with targeted alerts, order updates, and personalized offers.",
  },
  {
    fa: "fa-solid fa-shield-halved",
    title: "Enterprise-Grade Security",
    desc: "Encrypted APIs, JWT/OAuth login, biometric auth, and PCI-compliant payment flows.",
  },
  {
    fa: "fa-solid fa-chart-line",
    title: "Analytics & Crash Tracking",
    desc: "Real-time user behavior insights and automated crash monitoring from day one.",
  },
  {
    fa: "fa-solid fa-wrench",
    title: "Post-Launch Maintenance",
    desc: "Continuous OS updates, feature upgrades, and Play Store / App Store compliance support.",
  },
];

const APP_ALLOWS = [
  "Reach Android & iOS customers 24/7",
  "Accept UPI, card & wallet payments smoothly",
  "Send instant push notifications & offers",
  "Track orders, bookings & analytics in real time",
];

const APP_PROVIDES = [
  "Complete Android, iOS & Cross-Platform builds",
  "Custom admin dashboard & REST/GraphQL APIs",
  "Payment gateway, Maps & OTP integrations",
  "Play Store & Apple App Store publishing support",
];

const PLATFORMS = [
  {
    fa: "fa-brands fa-react",
    title: "React Native",
    sub: "BEST FOR",
    desc: "Fast Android & iOS launch with shared JS/React codebase.",
    link: "/react",
  },
  {
    fa: "fa-solid fa-bolt",
    title: "Flutter",
    sub: "BEST FOR",
    desc: "Custom animations & consistent UI across mobile & web.",
    link: "/mobile-app-design",
  },
  {
    fa: "fa-brands fa-android",
    title: "Native Android",
    sub: "BEST FOR",
    desc: "Deep Android hardware integration and Play Store scale.",
    link: "/app-development",
  },
  {
    fa: "fa-brands fa-apple",
    title: "Native iOS",
    sub: "BEST FOR",
    desc: "Premium iPhone/iPad experiences built with Swift.",
    link: "/app-development",
  },
];

const FAQS = [
  {
    fa: "fa-solid fa-location-dot",
    q: "Why choose Brandmingo for mobile app development in Noida?",
    a: "Brandmingo is based in Noida Sector 62 (ITHUM Tower) with an in-house team of React Native, Flutter, Android, iOS, and backend engineers. We handle everything from UI/UX prototyping to Play Store and App Store launch.",
  },
  {
    fa: "fa-solid fa-layer-group",
    q: "Should I build with React Native, Flutter, or Native Android/iOS?",
    a: "If you want to launch on both Android and iOS faster and more cost-effectively, React Native or Flutter is ideal. For heavy hardware, AR, or specialized OS features, Native Kotlin/Swift is recommended.",
  },
  {
    fa: "fa-solid fa-clock",
    q: "How long does it take to build a mobile app?",
    a: "An MVP or standard business app typically takes 4 to 8 weeks, while feature-rich e-commerce, on-demand delivery, or custom SaaS mobile apps take 8 to 14 weeks including testing and store submission.",
  },
  {
    fa: "fa-solid fa-store",
    q: "Do you handle Google Play Store and Apple App Store publishing?",
    a: "Yes! We assist with developer account setup, app store screenshots, privacy policies, compliance checks, and publishing on both Google Play Store and Apple App Store.",
  },
  {
    fa: "fa-solid fa-wrench",
    q: "Do you provide ongoing maintenance and updates after launch?",
    a: "Yes. We offer dedicated post-launch support covering new Android/iOS OS updates, server monitoring, bug fixes, and new feature releases.",
  },
];

const useVisible = (threshold = 0.1) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, visible];
};

const AppDevDiff = () => {
  const [ref, visible] = useVisible(0.08);
  return (
    <section className="wde" ref={ref}>
      <div className="wde-container">
        <div className="wde-grid">
          <div className="wde-left">
            <div className="wds-section-label">OUR PROMISE</div>
            <h3 className="wde-heading">
              What Sets Our
              <span> Mobile Apps Apart</span>
            </h3>
            <p className="wde-desc">
              We build mobile apps that combine clean UI/UX with rock-solid
              backend engineering for high retention and smooth daily usage.
            </p>
            <div className="wde-gradient-bar" />
          </div>

          <div className="wde-right">
            <div className="wde-features">
              {DIFF_FEATURES.map((f, i) => (
                <div
                  key={i}
                  className={`wde-feat${visible ? " wde-anim" : ""}`}
                  style={visible ? { animationDelay: `${i * 0.1}s` } : {}}
                >
                  <div className="wde-feat-icon">
                    <i className={f.fa} />
                  </div>
                  <div className="wde-feat-body">
                    <h5>{f.title}</h5>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="wde-note">
              <div className="wde-note-icon">
                <i className="fa-solid fa-rocket" />
              </div>
              <p>
                A mobile app should do more than launch.
                <em> It should retain users</em> and multiply your revenue.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AppDevCapabilities = () => {
  const [ref, visible] = useVisible(0.08);
  return (
    <section className="wdec" ref={ref}>
      <div className="wdec-container">
        <div className="wdec-grid">
          <div className="wdec-left">
            <div className="wds-section-label">GROW YOUR BUSINESS</div>
            <h3 className="wdec-heading">
              Ready to Launch Your
              <span>Android &amp; iOS Mobile App?</span>
            </h3>
            <div className="wdec-divider" />
            <p className="wdec-desc">
              Give your customers a fast, dedicated mobile experience with
              seamless payments, real-time updates, and an intuitive admin
              panel.
            </p>
          </div>

          <div className="wdec-cards">
            <div
              className={`wdec-card${visible ? " wde-anim" : ""}`}
              style={visible ? { animationDelay: "0.1s" } : {}}
            >
              <div className="wdec-card-icon">
                <i className="fa-solid fa-mobile-screen-button" />
              </div>
              <h4>
                With a Mobile App <span>You Can:</span>
              </h4>
              <ul className="wdec-list">
                {APP_ALLOWS.map((item, i) => (
                  <li key={i}>
                    <i className="fa-solid fa-arrow-right" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`wdec-card${visible ? " wde-anim" : ""}`}
              style={visible ? { animationDelay: "0.2s" } : {}}
            >
              <div className="wdec-card-icon">
                <i className="fa-solid fa-gift" />
              </div>
              <h4>What We Deliver:</h4>
              <ul className="wdec-list wdec-list--dot">
                {APP_PROVIDES.map((item, i) => (
                  <li key={i}>
                    <i className="fa-solid fa-circle" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AppDevPlatform = () => {
  const navigate = useNavigate();
  const [ref, visible] = useVisible(0.08);
  return (
    <section className="wdpl" ref={ref}>
      <div className="wdpl-container">
        <div className="wdpl-grid">
          <div className="wdpl-left">
            <div className="wds-section-label">Choose What's Right</div>
            <h3 className="wdpl-heading">
              Which Tech Stack is
              <span> Right</span> for Your App?
            </h3>
            <p className="wdpl-desc">
              Selecting the right mobile stack impacts speed, budget, and
              long-term scalability. We help you pick the ideal approach for
              your product goals.
            </p>
          </div>

          <div className="wdpl-right">
            <div className="wdpl-cards">
              {PLATFORMS.map((p, i) => (
                <div
                  key={i}
                  className={`wdpl-card${visible ? " wde-anim" : ""}`}
                  onClick={() => navigate(p.link)}
                  role="button"
                  tabIndex={0}
                >
                  <div className="wdpl-card-inner">
                    <div className="wdpl-card-icon">
                      <i className={p.fa} />
                    </div>
                    <div className="wdpl-card-body">
                      <h5>{p.title}</h5>
                      <span className="wdpl-sub">{p.sub}</span>
                      <p>{p.desc}</p>
                    </div>
                  </div>
                  <div className="wdpl-arrow">
                    <i className="fa-solid fa-arrow-right" />
                  </div>
                </div>
              ))}
            </div>

            <div
              className={`wdpl-note${visible ? " wde-anim" : ""}`}
              style={visible ? { animationDelay: "0.45s" } : {}}
            >
              <div className="wdpl-note-icon">
                <i className="fa-solid fa-lightbulb" />
              </div>
              <p>
                Tailor-made Android, iOS, and cross-platform mobile apps built
                for speed, security, and long-term scale.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AppDevFaq = () => {
  const [ref, visible] = useVisible(0.08);
  const [open, setOpen] = useState(null);
  const toggle = (i) => setOpen(open === i ? null : i);

  return (
    <section className="wdfq" ref={ref}>
      <div className="wdfq-container">
        <div className="wds-section-label">QUESTIONS? WE'VE GOT ANSWERS</div>
        <h3 className="wdfq-heading">Frequently Asked Questions</h3>

        <div className="wdfq-list">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className={`wdfq-item${open === i ? " open" : ""}${visible ? " wde-anim" : ""}`}
              style={visible ? { animationDelay: `${i * 0.1}s` } : {}}
              onClick={() => toggle(i)}
            >
              <div className="wdfq-q">
                <div className="wdfq-icon">
                  <i className={faq.fa} />
                </div>
                <span>{faq.q}</span>
                <div className="wdfq-plus">
                  <i
                    className={`fa-solid ${open === i ? "fa-minus" : "fa-plus"}`}
                  />
                </div>
              </div>
              {open === i && (
                <div className="wdfq-a">
                  <p>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AppDevExtra = () => (
  <>
    <AppDevDiff />
    <AppDevCapabilities />
    <AppDevPlatform />
    <AppDevFaq />
  </>
);

export default AppDevExtra;
