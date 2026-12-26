import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";

/**
 * Route-level SEO helper.
 * Updates existing DOM meta tags and the single #canonical-tag cleanly
 * (zero duplicate canonical/meta tags) and optionally injects JSON-LD schema.
 */
export default function SEO({
  title,
  description,
  canonical,
  keywords,
  ogType,
  ogImage,
  schema = null,
}) {
  useEffect(() => {
    if (title) {
      document.title = title;
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute("content", title);
      const twTitle = document.querySelector('meta[name="twitter:title"]');
      if (twTitle) twTitle.setAttribute("content", title);
    }
    if (description) {
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) descEl.setAttribute("content", description);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute("content", description);
      const twDesc = document.querySelector('meta[name="twitter:description"]');
      if (twDesc) twDesc.setAttribute("content", description);
    }
    if (keywords) {
      const kwEl = document.querySelector('meta[name="keywords"]');
      if (kwEl) kwEl.setAttribute("content", keywords);
    }
    if (ogType) {
      const typeEl = document.querySelector('meta[property="og:type"]');
      if (typeEl) typeEl.setAttribute("content", ogType);
    }
    if (ogImage) {
      const ogImg = document.querySelector('meta[property="og:image"]');
      if (ogImg) ogImg.setAttribute("content", ogImage);
      const twImg = document.querySelector('meta[name="twitter:image"]');
      if (twImg) twImg.setAttribute("content", ogImage);
    }
    if (canonical) {
      const canonicalEl =
        document.getElementById("canonical-tag") ||
        document.querySelector('link[rel="canonical"]');
      if (canonicalEl) canonicalEl.setAttribute("href", canonical);
      const ogUrl = document.querySelector('meta[property="og:url"]');
      if (ogUrl) ogUrl.setAttribute("content", canonical);
    }
  }, [title, description, canonical, keywords, ogType, ogImage]);

  if (!schema) return null;

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}
