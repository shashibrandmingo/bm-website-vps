import { useEffect, useState, lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

import AOS from "aos";

import "@fortawesome/fontawesome-free/css/all.min.css";

// CSS
import "./assets/css/bootstrap.min.css";
import "./assets/css/style.css";
import "./assets/css/responsive.css";
import "aos/dist/aos.css";

// COMPONENTS
import Navbar from "./components/Navbar/Navbar";
import SEOManager from "./components/SEO/SEOManager";

// admin
import ProtectedRoute from "./admin/ProtectedRoute.jsx";

// LAZY COMPONENTS
const Cursor = lazy(() => import("./components/Cursor/Cursor"));

const BackToTop = lazy(() => import("./components/BackToTop/BackToTop"));

const NewFooter = lazy(() => import("./components/Footer/NewFooter"));

const FloatingContact = lazy(
  () => import("./components/FloatingPopup/FloatingContact"),
);

const EnquiryPopup = lazy(
  () => import("./components/EnquiryPopup/EnquiryPopup"),
);

const CareersPopup = lazy(
  () => import("./components/Careers/Careers"),
);

// ADMIN
const AdminLayout = lazy(() => import("./admin/AdminLayout/AdminLayout"));

const Dashboard = lazy(() => import("./admin/Dashboard/Dashboard"));
const BlogsAdmin = lazy(() => import("./admin/BlogsAdmin/BlogsAdmin"));
const AddBlog = lazy(() => import("./admin/AddBlog/AddBlog"));
const EditBlog = lazy(() => import("./admin/EditBlog/EditBlog"));

const Login = lazy(() => import("./admin/LoginAdmin/Login"));

// WEBSITE PAGES
import NewHome from "./pages/Home/NewHome";
const BlogDetails = lazy(() => import("./pages/Blogs/BlogDetails/BlogDetails"));

const About = lazy(() => import("./pages/About/About"));
const CityDigitalMarketing = lazy(
  () => import("./pages/CityPages/CityDigitalMarketing"),
);
const CareersPage = lazy(() => import("./pages/Careers/CareersPage"));
const NotFound = lazy(() => import("./pages/NotFound/NotFound"));

const PortfolioPage = lazy(
  () => import("./pages/PortfolioPage/PortfolioPage.jsx"),
);

const Blogs = lazy(() => import("./pages/Blogs/Blogs"));

const Services = lazy(() => import("./pages/Services/Services"));
const Products = lazy(() => import("./pages/Products/Products"));

const ContactUs = lazy(() => import("./pages/Contact/ContactUs"));
const PrivacyPolicy = lazy(() => import("./pages/Policy/PrivacyPolicy"));
const TermsOfUse = lazy(() => import("./pages/Policy/TermsOfUse"));

const WebDevelopmentNew = lazy(
  () => import("./pages/Web Development/WebDevelopmentNew"),
);

const AppDevelopment = lazy(
  () => import("./pages/App Development/AppDevelopment"),
);
const AppSubServicePage = lazy(
  () => import("./pages/App Development/AppSubServicePage"),
);

const AdsAndCampaigns = lazy(
  () => import("./pages/AdsAndCampaigns/AdsAndCampaigns"),
);

const SocialMediaManagement = lazy(
  () => import("./pages/SocialMediaManagement/SocialMediaManagement"),
);

const UiUx = lazy(() => import("./pages/Uiux/UiUx"));

const SEOOptimizing = lazy(
  () => import("./pages/SEO Optimizing/SEOOptimizing"),
);

const EcomManagement = lazy(
  () => import("./pages/Ecom Management/EcomManagement"),
);

const BrandIdentity = lazy(
  () => import("./pages/Brand Identity/BrandIdentity"),
);

// sub-services pages

const WordpressDetails = lazy(
  () => import("./pages/Web Development/WordpressDetails"),
);
const WoocommDetails = lazy(
  () => import("./pages/Web Development/WoocommDetails"),
);
const ShopifyDetails = lazy(
  () => import("./pages/Web Development/ShopifyDetails"),
);
const ReactDetails = lazy(() => import("./pages/Web Development/ReactDetails"));
const PHPDetails = lazy(() => import("./pages/Web Development/PHPDetails"));
const CRM = lazy(() => import("./pages/Web Development/CRM"));
const PerformanceMarketing = lazy(
  () => import("./pages/AdsAndCampaigns/PerformanceMarketing"),
);
const GoogleAds = lazy(() => import("./pages/AdsAndCampaigns/GoogleAds"));
const FbInstAds = lazy(() => import("./pages/AdsAndCampaigns/FbInstAds"));
const LinkedinAds = lazy(() => import("./pages/AdsAndCampaigns/LinkedinAds"));
const OpenaiAds = lazy(() => import("./pages/AdsAndCampaigns/OpenaiAds"));
const BrandAwareness = lazy(
  () => import("./pages/SocialMediaManagement/BrandAwareness"),
);
const StrategyPlanning = lazy(
  () => import("./pages/SocialMediaManagement/StrategyPlanning"),
);
const ContentCreation = lazy(
  () => import("./pages/SocialMediaManagement/ContentCreation"),
);
const EngagementGrowth = lazy(
  () => import("./pages/SocialMediaManagement/EngagementGrowth"),
);
const CustomWebDesign = lazy(() => import("./pages/Uiux/CustomWebDesign"));
const CorporateBranding = lazy(() => import("./pages/Uiux/CorporateBranding"));
const MobileAppDesign = lazy(() => import("./pages/Uiux/MobileAppDesign"));
const ProductDesign = lazy(() => import("./pages/Uiux/ProductDesign"));
const OrganicTraffic = lazy(
  () => import("./pages/SEO Optimizing/OrganicTraffic"),
);
const LocalSDominance = lazy(
  () => import("./pages/SEO Optimizing/LocalSDominance"),
);
const AmazonManServices = lazy(
  () => import("./pages/Ecom Management/AmazonManServices"),
);
const FlipkartManServices = lazy(
  () => import("./pages/Ecom Management/FlipkartManServices"),
);
const ShopsyManServices = lazy(
  () => import("./pages/Ecom Management/ShopsyManServices"),
);
const SnapdealManServices = lazy(
  () => import("./pages/Ecom Management/SnapdealManServices"),
);
const LogoDesign = lazy(() => import("./pages/Brand Identity/LogoDesign"));
const LabelDesigning = lazy(
  () => import("./pages/Brand Identity/LabelDesigning"),
);
const CorporateIdentityDesi = lazy(
  () => import("./pages/Brand Identity/CorporateIdentityDesi"),
);
const BrandIdentityDesign = lazy(
  () => import("./pages/Brand Identity/BrandIdentityDesign"),
);

// SCROLL TO TOP
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isCareersOpen, setIsCareersOpen] = useState(false);

  const openPopup = () => {
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
  };

  const openCareers = () => {
    setIsCareersOpen(true);
  };

  const closeCareers = () => {
    setIsCareersOpen(false);
  };

  useEffect(() => {
    try {
      AOS.init({
        duration: 800,
        once: true,
        easing: "ease-in-out",
        disable: window.innerWidth < 768,
      });
    } catch (e) {
      console.warn("AOS init error:", e);
    }
  }, []);

  return (
    <BrowserRouter>
      <AppContent
        isPopupOpen={isPopupOpen}
        openPopup={openPopup}
        closePopup={closePopup}
        isCareersOpen={isCareersOpen}
        openCareers={openCareers}
        closeCareers={closeCareers}
      />
    </BrowserRouter>
  );
}

function AppContent({ isPopupOpen, openPopup, closePopup, isCareersOpen, openCareers, closeCareers }) {
  const location = useLocation();

  useEffect(() => {
    const handlePopup = () => {
      openPopup();
    };

    const handleCareers = () => {
      openCareers();
    };

    window.addEventListener("open-enquiry-popup", handlePopup);
    window.addEventListener("open-careers-popup", handleCareers);

    return () => {
      window.removeEventListener("open-enquiry-popup", handlePopup);
      window.removeEventListener("open-careers-popup", handleCareers);
    };
  }, []);

  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      <SEOManager />
      <ScrollToTop />

      {/* NAVBAR */}
      {!isAdminRoute && <Navbar openPopup={openPopup} />}

      <Suspense fallback={<></>}>
        {!isAdminRoute && <Cursor />}

        <Routes>
          {/* ADMIN */}
          <Route path="/admin/login" element={<Login />} />

          {/* <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="blogs" element={<BlogsAdmin />} />
            <Route path="blogs/create" element={<AddBlog />} />
            <Route path="/admin/blogs/edit/:id" element={<EditBlog />} />
          </Route> */}

          <Route path="/admin/login" element={<Login />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            {/* DEFAULT */}
            <Route index element={<Navigate to="dashboard" replace />} />

            {/* DASHBOARD */}
            <Route path="dashboard" element={<Dashboard />} />

            {/* BLOGS */}
            <Route path="blogs" element={<BlogsAdmin />} />

            {/* CREATE BLOG */}
            <Route path="blogs/create" element={<AddBlog />} />

            {/* EDIT BLOG */}
            <Route path="blogs/edit/:id" element={<EditBlog />} />
          </Route>

          {/* WEBSITE */}
          <Route path="/" element={<NewHome openPopup={openPopup} />} />

          <Route path="/about" element={<Navigate to="/about-us" replace />} />
          <Route path="/about-us" element={<About openPopup={openPopup} />} />
          <Route path="/portfolio" element={<PortfolioPage />} />

          <Route path="/blogs" element={<Blogs />} />

          <Route path="/blogs/:slug" element={<BlogDetails />} />

          <Route path="/services" element={<Services />} />
          <Route path="/products" element={<Products openPopup={openPopup} />} />

          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-use" element={<TermsOfUse />} />

          <Route
            path="/web-development"
            element={<WebDevelopmentNew openPopup={openPopup} />}
          />

          <Route
            path="/app-development"
            element={<AppDevelopment openPopup={openPopup} />}
          />
          <Route
            path="/android-app-development"
            element={<AppSubServicePage serviceKey="android-app-development" openPopup={openPopup} />}
          />
          <Route
            path="/ios-app-development"
            element={<AppSubServicePage serviceKey="ios-app-development" openPopup={openPopup} />}
          />
          <Route
            path="/react-native-apps"
            element={<AppSubServicePage serviceKey="react-native-apps" openPopup={openPopup} />}
          />
          <Route
            path="/flutter-app-development"
            element={<AppSubServicePage serviceKey="flutter-app-development" openPopup={openPopup} />}
          />
          <Route
            path="/custom-mobile-saas-apps"
            element={<AppSubServicePage serviceKey="custom-mobile-saas-apps" openPopup={openPopup} />}
          />
          <Route
            path="/app-ui-ux-maintenance"
            element={<AppSubServicePage serviceKey="app-ui-ux-maintenance" openPopup={openPopup} />}
          />

          <Route path="/ads-and-campaigns" element={<AdsAndCampaigns />} />
          <Route
            path="/social-media-management"
            element={<SocialMediaManagement />}
          />

          <Route path="/ui-ux-audits" element={<UiUx />} />

          <Route path="/seo-optimizing" element={<SEOOptimizing />} />

          <Route path="/ecommerce-management" element={<EcomManagement />} />

          <Route path="/graphic-designing" element={<BrandIdentity />} />

          {/* SUB-SERVICES PAGE */}
          {/* Web dev */}
          <Route path="/wordpress" element={<WordpressDetails />} />
          <Route path="/woocommerce" element={<WoocommDetails />} />
          <Route path="/shopify" element={<ShopifyDetails />} />
          <Route path="/react" element={<ReactDetails />} />
          <Route path="/php" element={<PHPDetails />} />
          <Route path="/crm-development" element={<CRM />} />

          {/* ADS and campaigns */}
          <Route
            path="/performance-marketing"
            element={<PerformanceMarketing />}
          />
          <Route path="/google-ads" element={<GoogleAds />} />
          <Route path="/facebook-instagram-ads" element={<FbInstAds />} />
          <Route path="/linkedin-ads" element={<LinkedinAds />} />
          <Route path="/openai-ads" element={<OpenaiAds />} />

          <Route path="/brand-awareness" element={<BrandAwareness />} />
          <Route path="/strategy-planning" element={<StrategyPlanning />} />
          <Route
            path="/content-creation-publishing"
            element={<ContentCreation />}
          />
          <Route path="/engagement-growth" element={<EngagementGrowth />} />

          <Route path="/custom-web-design" element={<CustomWebDesign />} />
          <Route path="/corporate-branding" element={<CorporateBranding />} />
          <Route path="/mobile-app-design" element={<MobileAppDesign />} />
          <Route path="/product-design" element={<ProductDesign />} />

          <Route path="/organic-traffic" element={<OrganicTraffic />} />
          <Route path="/local-search-dominance" element={<LocalSDominance />} />
          <Route
            path="/flipkart-management-services"
            element={<FlipkartManServices />}
          />

          <Route
            path="/amazon-management-services"
            element={<AmazonManServices />}
          />
          <Route
            path="/shopsy-management-services"
            element={<ShopsyManServices />}
          />
          <Route
            path="/snapdeal-management-services"
            element={<SnapdealManServices />}
          />
          <Route path="/logo-design" element={<LogoDesign />} />
          <Route path="/label-designing" element={<LabelDesigning />} />
          <Route
            path="/corporate-identity-designing"
            element={<CorporateIdentityDesi />}
          />
          <Route
            path="/brand-identity-design"
            element={<BrandIdentityDesign />}
          />

          {/* CITY-WISE DIGITAL MARKETING LANDING PAGES (FOR LOCAL SEO DOMINANCE) */}
          <Route
            path="/digital-marketing-company-in-noida"
            element={<CityDigitalMarketing forcedCity="noida" />}
          />
          <Route
            path="/digital-marketing-agency-in-delhi-ncr"
            element={<CityDigitalMarketing forcedCity="delhi-ncr" />}
          />
          <Route
            path="/digital-marketing-company-in-gurgaon"
            element={<CityDigitalMarketing forcedCity="gurgaon" />}
          />
          <Route
            path="/digital-marketing-company-in-greater-noida"
            element={<CityDigitalMarketing forcedCity="greater-noida" />}
          />
          <Route
            path="/digital-marketing-company-in-ghaziabad"
            element={<CityDigitalMarketing forcedCity="ghaziabad" />}
          />
          <Route
            path="/digital-marketing-company-in-faridabad"
            element={<CityDigitalMarketing forcedCity="faridabad" />}
          />

          {/* CAREERS */}
          <Route path="/careers" element={<CareersPage />} />

          {/* 404 NOT FOUND */}
          <Route path="*" element={<NotFound />} />
        </Routes>

        {/* FOOTER */}
        {!isAdminRoute && <NewFooter />}

        {/* BACK TO TOP */}
        {!isAdminRoute && <BackToTop />}

        {/* FLOATING CONTACT */}
        {!isAdminRoute && <FloatingContact />}

        {/* POPUP */}
        {!isAdminRoute && (
          <EnquiryPopup isOpen={isPopupOpen} onClose={closePopup} />
        )}

        {/* CAREERS POPUP */}
        {!isAdminRoute && (
          <CareersPopup isOpen={isCareersOpen} onClose={closeCareers} />
        )}
      </Suspense>
    </>
  );
}

export default App;
