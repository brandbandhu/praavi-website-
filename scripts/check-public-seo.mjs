import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import { publicAsset, PUBLIC_ALIASES } from "./lib/publicPages.mjs";
import { isInternalRoute } from "../src/lib/internalRoutes.mjs";
import { isPublicPagePath, PREFERRED_ORIGIN } from "../src/lib/publicUrl.mjs";
import { companyEmail, companyInstagram, companyLogo, organizationId, SCHEMA_CONTEXT, websiteId } from "../src/lib/siteSchema.mjs";
import { caseStudyPath, publicCaseStudies } from "../src/lib/publicCaseStudies.mjs";
import { editorialDate } from "../src/lib/blogEditorial.mjs";

const typedNodes = (value) => {
  if (!value || typeof value !== "object") return [];
  if (Array.isArray(value)) return value.flatMap(typedNodes);
  return [...(value["@type"] ? [value] : []), ...Object.values(value).flatMap(typedNodes)];
};
const hasType = (node, type) => [node["@type"]].flat().includes(type);
const servicePage = p => /^\/(?:services\/|pune\/|industries\/|website-development$|seo-services$|social-media-marketing$|ai-solutions$)/.test(p);

const validateSchemas = (d, pathname, canonical, paths, questionsSeen) => {
  const scripts = [...d.querySelectorAll('script[type="application/ld+json"]')];
  if (scripts.length !== (pathname === "/june-offer" ? 0 : 1)) throw new Error(`Missing or duplicate JSON-LD: ${pathname}`);
  const schemas = scripts.map(script => JSON.parse(script.textContent));
  if (schemas.some(schema => schema["@context"] !== SCHEMA_CONTEXT)) throw new Error(`Invalid schema context: ${pathname}`);
  const nodes = typedNodes(schemas);
  const ids = nodes.map(node => node["@id"]).filter(Boolean);
  if (new Set(ids).size !== ids.length || nodes.some(node => node.aggregateRating || node.review)) throw new Error(`Duplicate or unsupported entity: ${pathname}`);
  const byType = (type) => nodes.filter(node => hasType(node, type));
  const [crumb, ...duplicates] = byType("BreadcrumbList");
  const visualCrumbs = [...d.querySelectorAll('nav[aria-label="Breadcrumb"] li')];
  if (pathname !== "/" && pathname !== "/june-offer" && (!crumb || duplicates.length)) throw new Error(`Expected one breadcrumb list: ${pathname}`);
  if (crumb && (crumb.itemListElement.length !== visualCrumbs.length || crumb.itemListElement.at(-1)?.item !== canonical ||
    crumb.itemListElement.some(({ position, name, item }, index) =>
      position !== index + 1 || name !== visualCrumbs[index]?.querySelector("a,[aria-current='page']")?.textContent ||
      new URL(item).origin !== PREFERRED_ORIGIN || !paths.has(new URL(item).pathname)))) throw new Error(`Breadcrumb differs from navigation: ${pathname}`);

  const requiredFaq = servicePage(pathname) || pathname === "/" || pathname === "/services";
  const panels = [...d.querySelectorAll("[data-faq] details")];
  const [faq, ...extraFaq] = byType("FAQPage");
  if (extraFaq.length || Boolean(faq) !== Boolean(panels.length) || (requiredFaq && (panels.length < 5 || panels.length > 8))) throw new Error(`Unexpected FAQ count: ${pathname}`);
  if (faq && (faq["@id"] !== canonical || faq.mainEntity.length !== panels.length || panels.every(panel => panel.open))) throw new Error(`FAQ missing canonical or collapsed initial answers: ${pathname}`);
  for (const [index, panel] of panels.entries()) {
    const question = panel.querySelector("summary h3")?.textContent;
    const answer = panel.querySelector("p")?.textContent;
    const entity = faq.mainEntity[index];
    if (!question || !answer || entity?.name !== question || entity?.acceptedAnswer?.text !== answer ||
      !hasType(entity, "Question") || !hasType(entity.acceptedAnswer, "Answer") || questionsSeen.has(question)) throw new Error(`FAQ mismatch or duplicate question: ${pathname}`);
    questionsSeen.add(question);
  }
  const services = byType("Service");
  if (services.length !== Number(servicePage(pathname)) || services.some(service => service.url !== canonical || service.provider?.["@id"] !== organizationId)) throw new Error(`Invalid Service entity: ${pathname}`);
  if (pathname === "/" && (byType("Organization").length !== 1 || byType("LocalBusiness")[0]?.["@id"] !== organizationId || byType("WebSite")[0]?.["@id"] !== websiteId)) throw new Error("Missing homepage site or business entity");
  if (pathname === "/") {
    const [company] = byType("Organization");
    if (company.email !== companyEmail || company.logo?.url !== companyLogo.url ||
      company.sameAs?.length !== 1 || company.sameAs[0] !== companyInstagram ||
      ![...d.querySelectorAll("a[href]")].some(a => a.href === companyInstagram)) throw new Error("Homepage entity differs from published brand details");
  }
  if (pathname === "/team" && (byType("Person").length !== 2 || byType("Person").some(person => !d.getElementById(person["@id"].split("#")[1])?.textContent.includes(person.name)))) throw new Error("Missing verified team entities");

  const articles = byType("BlogPosting");
  if (pathname.startsWith("/blog/")) {
    const post = JSON.parse(d.getElementById("blog-prerender-data").textContent);
    const [article] = articles;
    if (articles.length !== 1 || article.url !== canonical || article.mainEntityOfPage?.["@id"] !== canonical ||
      !d.querySelector("article time[datetime]") || article.author?.["@id"] !== article.publisher?.["@id"] ||
      article.publisher?.logo?.url !== companyLogo.url ||
      article.datePublished !== d.querySelector("article time[datetime]").dateTime) throw new Error(`Invalid BlogPosting entity: ${pathname}`);
    const edited = editorialDate(post.slug, post.publishedAt, post.modifiedAt);
    if (edited && (article.dateModified !== edited || !d.querySelector("article section > h2"))) throw new Error(`Missing substantive article edit: ${pathname}`);
  }
  if (pathname.startsWith("/case-studies/")) {
    const study = publicCaseStudies.find(({ slug }) => caseStudyPath(slug) === pathname);
    const caseArticle = byType("Article");
    if (!study || caseArticle.length !== 1 || caseArticle[0].url !== canonical || caseArticle[0].headline !== d.querySelector("h1").textContent ||
      ![...d.querySelectorAll("article a[href]")].some(a => a.href === study.liveUrl)) throw new Error(`Missing case study evidence: ${pathname}`);
  }
  return { faqPages: Number(Boolean(faq)), questions: panels.length, services: services.length };
};

const checkDiscoveryFiles = (root, paths) => {
  const robots = fs.readFileSync(path.join(root, "robots.txt"), "utf8");
  const directives = robots.split(/\r?\n/).map(line => line.replace(/#.*$/, "").trim()).filter(Boolean);
  const expected = ["User-agent: *", "Allow: /", "Disallow: /admin", "Disallow: /admin/", "Disallow: /my_praavi_consultant_pc_admin_yes", "Disallow: /my_praavi_consultant_pc_admin_yes/", "Disallow: /landing", "Disallow: /landing/", "Disallow: /thank-you", "Disallow: /thank-you/", `Sitemap: ${PREFERRED_ORIGIN}/sitemap.xml`];
  if (directives.join("\n") !== expected.join("\n")) throw new Error("robots.txt crawl policy changed. Review search and training permissions before updating the expected directives.");

  const guide = fs.readFileSync(path.join(root, "llms.txt"), "utf8");
  const urls = [...guide.matchAll(/https:\/\/[^\s)]+/g)].map(([url]) => new URL(url));
  if (!/^# Praavi Consultants\r?\n/.test(guide) || urls.length < 10 || new Set(urls.map(url => url.href)).size !== urls.length) throw new Error("Incomplete or repeated llms.txt entries");
  for (const url of urls) {
    if (url.origin !== PREFERRED_ORIGIN || url.hash || url.search || PUBLIC_ALIASES[url.pathname] ||
      !paths.has(url.pathname) || isInternalRoute(url.pathname)) throw new Error(`Noncanonical or private llms.txt entry: ${url.pathname}`);
  }
  if (!fs.existsSync(path.join(root, new URL(companyLogo.url).pathname.slice(1)))) throw new Error("Missing published brand logo");
  return urls.length;
};

// Inspect shipped HTML without executing scripts. This is also the release gate.
export const checkPublicSeo = (root = "dist") => {
  const xml = new JSDOM(fs.readFileSync(path.join(root, "sitemap.xml"), "utf8"), { contentType: "application/xml" });
  let urls;
  try { urls = [...xml.window.document.querySelectorAll("loc")].map(n => n.textContent); }
  finally { xml.window.close(); }
  if (!urls.length || new Set(urls).size !== urls.length) throw new Error("Missing or duplicate sitemap URLs");
  const paths = new Set(urls.map(url => new URL(url).pathname));
  const titles = new Set(), descriptions = new Set(), linked = new Set(), broken = new Set();
  const asset = p => p.startsWith("/blog/") ? `${p.slice(1)}.html` : p === "/about" ? "about.html" : p === "/june-offer" ? "june-offer/index.html" : publicAsset(p);
  let articles = 0, faqPages = 0, questions = 0, services = 0;
  const questionsSeen = new Set();
  for (const url of urls) {
    const parsed = new URL(url), pathname = parsed.pathname;
    if (parsed.origin !== "https://www.praaviconsultants.in" || isInternalRoute(pathname) || (pathname !== "/" && pathname.endsWith("/"))) throw new Error(`Invalid public URL: ${url}`);
    const html = fs.readFileSync(path.join(root, asset(pathname)), "utf8");
    const dom = new JSDOM(html);
    try {
      const d = dom.window.document;
      const links = [...d.querySelectorAll('link[rel="canonical"]')];
      if (links.length !== 1 || new URL(links[0].href).href !== parsed.href) throw new Error(`Incorrect canonical: ${pathname}`);
      const meta = [...d.querySelectorAll('meta[name="description"]')];
      if (!d.title.trim() || meta.length !== 1 || !meta[0].content.trim()) throw new Error(`Missing metadata: ${pathname}`);
      if (!pathname.startsWith("/blog/")) {
        if (titles.has(d.title) || descriptions.has(meta[0].content)) throw new Error(`Duplicate public metadata: ${pathname}`);
        titles.add(d.title); descriptions.add(meta[0].content);
      }
      const main = d.querySelector("main");
      if (d.querySelectorAll("h1").length !== 1 || d.querySelectorAll("main").length !== 1 || !main.querySelector("h1")?.textContent.trim() || main.textContent.trim().length < 200) throw new Error(`Missing public content: ${pathname}`);
      if (main.querySelector("img:not([alt])")) throw new Error(`Image without alt attribute: ${pathname}`);
      let lastHeadingLevel = 0;
      for (const heading of main.querySelectorAll("h1,h2,h3,h4,h5,h6")) {
        const level = Number(heading.tagName[1]);
        if (level > lastHeadingLevel + 1) throw new Error(`Skipped heading level on ${pathname}: ${heading.textContent}`);
        lastHeadingLevel = level;
      }
      if ([...d.querySelectorAll('meta[name="robots"]')].some(m => /noindex|none/i.test(m.content))) throw new Error(`Unexpected noindex: ${pathname}`);
      for (const key of ["og:type", "og:title", "og:description", "og:url", "twitter:title", "twitter:description", "twitter:card"]) if (d.querySelectorAll(`meta[property="${key}"],meta[name="${key}"]`).length !== 1) throw new Error(`Missing or duplicate ${key}: ${pathname}`);
      const aeo = validateSchemas(d, pathname, url, paths, questionsSeen);
      faqPages += aeo.faqPages;
      questions += aeo.questions;
      services += aeo.services;
      if (pathname.startsWith("/blog/")) {
        articles++;
        if (d.querySelector('meta[property="og:type"]').content !== "article") throw new Error(`Lost article SEO: ${pathname}`);
      } else if (d.querySelector('meta[property="og:type"]').content !== "website") throw new Error(`Incorrect public social type: ${pathname}`);
      if (d.querySelector('meta[name="twitter:site"]')) throw new Error(`Unverified X handle: ${pathname}`);
      for (const a of d.querySelectorAll("a[href]")) {
        const target = new URL(a.getAttribute("href"), parsed);
        if (["praaviconsultants.in", "www.praaviconsultants.in"].includes(target.hostname) && isPublicPagePath(target.pathname)) {
          if (target.origin !== PREFERRED_ORIGIN || (target.pathname !== "/" && target.pathname.endsWith("/")) || PUBLIC_ALIASES[target.pathname]) throw new Error(`Noncanonical internal page link on ${pathname}: ${target.pathname}`);
        }
        if (target.origin !== parsed.origin) continue;
        linked.add(target.pathname);
        if (target.pathname === pathname && target.hash && !d.getElementById(decodeURIComponent(target.hash.slice(1)))) broken.add(`${pathname}${target.hash}`);
        if (!paths.has(target.pathname) && !PUBLIC_ALIASES[target.pathname] && !isInternalRoute(target.pathname) && !fs.existsSync(path.join(root, target.pathname.slice(1)))) broken.add(target.pathname);
      }
      for (const img of d.querySelectorAll('img[src^="/"]')) {
        const src = new URL(img.getAttribute("src"), parsed).pathname;
        if (!fs.existsSync(path.join(root, decodeURI(src).slice(1)))) throw new Error(`Missing initial image: ${src} on ${pathname}`);
      }
    } finally { dom.window.close(); }
  }
  if (broken.size) throw new Error(`Broken public internal links: ${[...broken].join(", ")}`);
  const orphans = [...paths].filter(p => !linked.has(p));
  if (orphans.length) throw new Error(`Unlinked sitemap routes: ${orphans.join(", ")}`);
  const llmsUrls = checkDiscoveryFiles(root, paths);
  return { urls: urls.length, articles, publicPages: urls.length - articles, faqPages, questions, services, llmsUrls, brokenInternalLinks: 0, orphanPages: 0 };
};
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { console.log("Public SEO artifact checks passed:", JSON.stringify(checkPublicSeo())); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
