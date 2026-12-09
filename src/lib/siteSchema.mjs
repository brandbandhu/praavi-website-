import { PREFERRED_ORIGIN } from "./publicUrl.mjs";

export const SCHEMA_CONTEXT = "https://schema.org";
export const canonicalUrl = (path) => PREFERRED_ORIGIN + (path === "/" ? "" : path);
export const organizationId = `${PREFERRED_ORIGIN}/#organization`;
export const websiteId = `${PREFERRED_ORIGIN}/#website`;
export const companyName = "Praavi Consultants";
export const companyDescription = "Praavi Consultants is a digital marketing and website development agency based in Loni Kalbhor, Pune, Maharashtra. Its services include business websites, Shopify development, SEO, Google Ads, social media marketing, graphic design and workflow automation.";
export const companyEmail = "praavi.consultants@gmail.com";
export const companyPhones = ["+91 9699369117", "+91 9096829117"];
export const companyInstagram = "https://www.instagram.com/praavi_consultants/";
export const companyLogo = { "@type": "ImageObject", url: canonicalUrl("/praavi-logo.png"), width: 230, height: 90 };
export const companyAddress = {
  "@type": "PostalAddress",
  streetAddress: "1st Floor, Anand Complex, Solapur - Pune Hwy, near Ambika Jewellers, Loni Kalbhor",
  addressLocality: "Pune",
  addressRegion: "Maharashtra",
  postalCode: "412201",
  addressCountry: "IN",
};
export const companyAddressText = `${companyAddress.streetAddress}, ${companyAddress.addressLocality}, ${companyAddress.addressRegion} ${companyAddress.postalCode}`;

export const organization = {
  "@type": ["Organization", "LocalBusiness"],
  "@id": organizationId,
  name: companyName,
  description: companyDescription,
  url: canonicalUrl("/"),
  image: `${PREFERRED_ORIGIN}/favicon.png`,
  logo: companyLogo,
  address: companyAddress,
  email: companyEmail,
  sameAs: [companyInstagram],
  areaServed: ["Loni Kalbhor", "Hadapsar", "Manjri", "Uruli Kanchan", "Pune"],
  knowsAbout: ["Digital Marketing", "Website Development", "SEO Services", "Google Ads", "Social Media Marketing"],
  telephone: companyPhones[0].replace(" ", "-"),
};

const parents = {
  "seo-services": "/seo-services",
  "web-development": "/website-development",
  "google-ads": "/services/google-ads",
  "graphic-design": "/services/graphic-design",
};
const labels = {
  "/": "Home",
  "/about": "About",
  "/blog": "Blog",
  "/case-studies": "Case Studies",
  "/website-development": "Website Development",
  "/seo-services": "SEO Services",
  "/social-media-marketing": "Social Media Marketing",
  "/services/google-ads": "Google Ads",
  "/services/graphic-design": "Graphic Design",
  "/ai-solutions": "AI Solutions",
  "/services/google-ads/performance-max-ads": "Performance Max Ads",
};

export const breadcrumbItems = (path, currentLabel) => {
  const canonicalPath = path.replace(/\/+$/, "") || "/";
  if (canonicalPath === "/") return [];
  const [, first, second, third] = canonicalPath.split("/");
  const trails = ["/"];
  if (first === "services" && second) {
    trails.push("/services");
    if (third && Object.prototype.hasOwnProperty.call(parents, second)) trails.push(parents[second]);
  }
  if (["pune", "industries"].includes(first) || ["/website-development", "/seo-services", "/social-media-marketing", "/ai-solutions"].includes(canonicalPath)) trails.push("/services");
  if (first === "blog" && second) trails.push("/blog");
  if (first === "case-studies" && second) trails.push("/case-studies");
  trails.push(canonicalPath);
  return trails.map((href, index) => ({
    href,
    label: (index === trails.length - 1 && currentLabel) || labels[href] || href.split("/").pop().replace(/-/g, " ").replace(/\b\w/g, char => char.toUpperCase()),
  }));
};

export const breadcrumbSchema = (path, label) => {
  const items = breadcrumbItems(path, label);
  if (!items.length) return undefined;
  return {
    "@type": "BreadcrumbList",
    "@id": `${canonicalUrl(path)}#breadcrumb`,
    itemListElement: items.map(({ href, label }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: label,
      item: canonicalUrl(href),
    })),
  };
};

export const faqPageSchema = (path, questions) => ({
  "@type": "FAQPage",
  "@id": canonicalUrl(path),
  url: canonicalUrl(path),
  isPartOf: { "@id": websiteId },
  mainEntity: questions.map(([name, text]) => ({
    "@type": "Question",
    name,
    acceptedAnswer: { "@type": "Answer", text },
  })),
});
