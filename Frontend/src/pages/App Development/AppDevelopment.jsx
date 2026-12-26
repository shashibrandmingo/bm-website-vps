import React from "react";
import AppDevelopmentHero from "./appDevComponent/AppDevelopmentHero";
import AppDevAbout from "./appDevComponent/AppDevAbout";
import AppDevSections from "./appDevComponent/AppDevSections";
import AppDevExtra from "./appDevComponent/AppDevExtra";
import SEO from "../../components/SEO/SEO";

const AppDevelopment = ({ openPopup }) => {
  return (
    <div className="page-wrapper">
      <SEO
        title="Best Mobile App Development Company in Noida & Delhi NCR | Brandmingo"
        description="Looking for the best mobile app development company in Noida? Brandmingo builds high-performance Android, iOS, React Native, and Flutter apps at Sector 62, Noida."
        canonical="https://brandmingo.com/app-development"
        keywords="mobile app development company in noida, app development agency noida sector 62, android app development noida, ios app development noida, react native app developers, flutter app development delhi ncr, Brandmingo"
      />
      {/* HERO */}
      <AppDevelopmentHero openPopup={openPopup} />

      {/* MAIN */}
      <section className="services-details pt-120 pb-120">
        <div className="service-details-page">
          <div className="container">
            <div className="wd-outer">
              <div className="wd-content-col">
                <div className="services-details__content">
                  <AppDevAbout />
                  <div className="WebDev-Services-spacing">
                    <AppDevSections openPopup={openPopup} />
                  </div>

                  <div className="WebDev-Extra-spacing">
                    <AppDevExtra />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AppDevelopment;
