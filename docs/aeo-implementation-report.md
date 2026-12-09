# Praavi Consultants Answer Engine Optimization Report

Implementation and validation completed on 9 December 2026. The production build contains **269 original question-and-answer pairs on 54 canonical URLs**, including 52 public marketing pages and two articles. The build validated **169 canonical sitemap URLs**, including **108 published articles**. Deployment and repository publishing are pending approval.

## 1. Initial audit findings

- The React Router app serves its public marketing pages alongside administrative and internal tools. The public Vite build already generated HTML from the sitemap, with separate renderers for About and published articles. The June Offer is a standalone static campaign page. Portfolio, clients, case studies, careers and blogs load public content through the existing data pipeline.
- The baseline had route-specific page titles, meta descriptions, social tags, canonical links, four service aliases, an XML sitemap and a robots.txt sitemap reference. The homepage emitted Organization JSON-LD and article pages emitted BlogPosting JSON-LD. Internal routes used an HTML and HTTP noindex policy.
- The baseline build used the full published inventory of 108 articles and 61 other canonical pages. The article audit compared source titles, excerpts, openings, publication fields, headings, tables and normalized bodies. Forty articles already had question headings and six had comparison tables. Every published article had a source publication date. Repeated and mismatched articles remain listed under open issues.
- Service pages had descriptions and feature lists with room for more direct answers about cost, delivery, maintenance and evaluating providers. They lacked a build-verified FAQ component and a shared site, service, people and breadcrumb schema model.
- The baseline passed its one-H1 test. The public HTML still contained heading level jumps in the shared contact form and several service sections, generic or keyword-added image descriptions, and homepage HTML serving as the response for missing public routes.

## 2. Changes implemented

- Added native FAQ disclosures with the first answer expanded and the rest initially collapsed. All answers are present in initial HTML. The same question and answer strings drive the disclosure and JSON-LD. The component uses the existing type, border, spacing and colour tokens and works with Tab and Enter.
- Used the homepage's published starting prices for the Pune cost answer. The website delivery, SEO timeline, ad budget, design and maintenance answers explain the inputs that affect a proposal. The custom development coverage refers to the existing React and automation services.
- Added matching visible and machine-readable breadcrumbs, a keyboard skip link, logical headings, contextual links and more appropriate alternatives for portfolio and team images. Decorative article cover images use empty alternatives because the linked or adjacent title provides the same context.
- Kept the existing prerendering pipeline and extended its checks to match structured data to initial HTML. The production route configuration now has a dedicated 404 for missing general and service URLs, plus a noindex blog shell for slugs without a built article. That shell retains the live lookup for content published after a build.

## 3. Modified files

| Area | Files |
| --- | --- |
| FAQ, answer and breadcrumb components | `src/components/FaqSection.tsx`, `DirectAnswer.tsx`, `PageBreadcrumbs.tsx` |
| Shared rendering and semantics | `src/components/SeoHead.tsx`, `PageHero.tsx`, `GoogleAdsSubServiceLayout.tsx`, `ContactForm.tsx`, `Footer.tsx`, `Layout.tsx` |
| Answer and schema data | `src/lib/primaryAnswers.ts`, `specialistAnswers.ts`, `aeo.ts`, `siteSchema.mjs`, `publicUrl.mjs`, `blogAnswers.ts`, `blogEditorial.mjs`, `blogSchema.ts` |
| Home, main services and landing templates | `src/pages/Index.tsx`, `Services.tsx`, `WebsiteDevelopment.tsx`, `SEOService.tsx`, `DigitalMarketingService.tsx`, `SocialMediaManagementService.tsx`, `GraphicDesignService.tsx`, `GoogleAdsService.tsx`, `FacebookAdsService.tsx`, `ShopifyDevelopmentService.tsx`, `AISolutions.tsx`, `PuneLandingPage.tsx`, `IndustryPage.tsx` |
| Blog, portfolio and public information | `src/pages/Blog.tsx`, `BlogPost.tsx`, `Portfolio.tsx`, `CaseStudies.tsx`, `Team.tsx`, `Contact.tsx`, `Career.tsx`, `NotFound.tsx` |
| Build and hosting | `src/entry-public.tsx`, `scripts/lib/aboutPage.mjs`, `publicPages.mjs`, `sitemap.mjs`, `scripts/check-public-seo.mjs`, `public/sitemap.xml`, `vercel.json` |
| Updated tests | `scripts/about-seo.test.mjs`, `blog-seo.test.mjs`, `internal-seo.test.mjs`, `public-seo.test.mjs`, `url-consistency.test.mjs`, `src/test/blog-markdown-links.test.tsx`, `blog-schema.test.tsx`, `public-prerender.test.tsx` |

## 4. Pages optimized

| Pages | Change |
| --- | --- |
| Homepage, services index and eight primary service pages | Scope, pricing, service selection, delivery and measurement FAQs for website development, SEO, digital marketing, social media marketing, graphic design, Google Ads, Shopify and AI solutions |
| Thirty specialist service pages | Five page-specific FAQs per route across Google Ads, social ads, web development, SEO and graphic design |
| Six Pune landing pages | Local website development, SEO, Google Ads, social media marketing, Shopify and ecommerce answers |
| Six industry pages | Answers for hospitals, manufacturers, solar companies, schools, real estate and travel agencies |
| Portfolio and case studies | Answer-first explanations, cross-links and improved image descriptions where applicable |
| About, Team, Contact, Careers, Clients and Blog | Public template or schema improvements. The Team page adds verified leadership entities. |
| All 108 published blog articles | Existing URLs, titles, description metadata, canonicals and original publication dates carried forward. Added a visible corporate byline, linked breadcrumbs and consistent organization identity. Three bodies received substantive editorial updates. |

The three targeted articles are `/blog/custom-website-vs-wordpress-website-which-is-better` (revised comparison, semantic table and three FAQs), `/blog/website-development-process-from-idea-to-launch` (direct summary and ordered launch checklist), and `/blog/website-maintenance-checklist-for-business-owners` (prioritized summary and three FAQs). Their modification dates are reflected in both article JSON-LD and the sitemap. The editorial additions defer to newer dated CMS revisions.

## 5. FAQs added

| Coverage | Canonical URLs | Questions |
| --- | ---: | ---: |
| Home, services index and main services | 10 | 53 |
| Google Ads, social ads, web development, SEO and design specialist pages | 30 | 150 |
| Pune landing pages | 6 | 30 |
| Industry pages | 6 | 30 |
| Editorial FAQs in articles | 2 | 6 |
| Total | **54** | **269** |

Examples include “How much does a business website cost in Pune?”, “How long does it take to build a business website?”, “What does business website maintenance include?”, “How long does SEO take to show results?”, “What can a digital marketing package include?” and “When should I consider custom software development?”. The full question inventory is in `src/lib/primaryAnswers.ts`, `src/lib/specialistAnswers.ts` and `src/lib/blogAnswers.ts`. Four existing alias responses carry their corresponding canonical FAQ content and are outside these counts.

## 6. Structured data

| Schema | Coverage |
| --- | --- |
| Organization and LocalBusiness | One homepage business entity with the existing Pune address, published phone and areas served. Blog author and publisher refer to the same organization identity. |
| WebSite | One homepage site entity with the preferred origin and a publisher reference |
| Service | 50 canonical service, Pune and industry pages with provider references to Praavi |
| FAQPage | 54 canonical URLs with schema text validated against every visible question and expandable answer |
| BreadcrumbList | 167 canonical URLs with trails that match the visible navigation |
| BlogPosting | 108 published articles with source dates, images where available, canonical identity and verified organization authorship |
| Person | Two Team entities for Malhar Pandey, Founder, and Pooja Pandey, CEO |

The local entity uses LocalBusiness because Schema.org deprecated the general ProfessionalService type. Google limits FAQ rich-result eligibility to authoritative government and health websites. The FAQ markup describes the content and carries no claim about eligibility, placement or AI citation. [Schema.org ProfessionalService](https://schema.org/ProfessionalService) · [Google FAQ rich-result guidance](https://developers.google.com/search/blog/2023/08/howto-faq-changes)

## 7. Testing and production build results

| Check | Result |
| --- | --- |
| `npm run build` | Passed sitemap generation, public and blog prerendering, generated HTML checks, server TypeScript compilation and browser-bundle credential checks |
| `npm test` | 96 tests passed across 16 files |
| `npm run test:sitemap` | 55 tests passed, covering sitemap, prerendering, redirects and indexing directives |
| `node --test server/test/*.test.mjs` | 29 tests passed, including 10 upload tests |
| Generated HTML | 169 URLs verified, each with one primary H1. The main headings had zero level jumps and every image in main content had an alt attribute. Zero broken internal links and orphaned sitemap URLs were reported. |
| Browser validation | 20 Chrome route and viewport combinations across home, development, technical SEO, the comparison article and portfolio at 1440, 768, 390 and 320 CSS pixels. Checked viewport fit, focus and accordion activation. Also verified initially collapsed answer text with JavaScript disabled. |
| HTTP preview | Confirmed 200 responses for canonical pages and service aliases, 404 for unknown general and service URLs, and the preserved 200 noindex blog shell. Vercel route behavior was checked by the automated route model. |

The browser run showed no application exceptions. Its sandbox denied external requests for fonts, analytics, public Supabase reads and hosted images, so the run could verify the rendered layout and controls but could not certify those external calls. The standalone frontend type check still reports existing issues in homepage Lucide typings, administrative files and the unused ViewDetails component. The production build and server compiler pass.

## 8. Remaining issues

- The published archive includes duplicate or mismatched records. Exact normalized body matches were found for the landing-page leads and SSL articles, website design/conversion and shared/cloud hosting articles, and the SEO introduction and website-speed articles. The loading-speed article also opens with the WordPress comparison and shares its excerpt. Resolving these records requires a coordinated editorial decision on the live CMS data and existing metadata.
- The noindex fallback distinguishes an unbuilt blog URL from an indexable prerendered article. It still returns 200 for a missing slug because it supports articles published between builds. A publication-triggered build or a server-side blog existence check can close that gap.
- The separate June Offer campaign HTML still contains placeholder telephone and WhatsApp links. The broader AEO release does not rely on those links. The campaign needs verification in its source project.
- Deployed routing, external browser requests, Search Console reports, field Core Web Vitals and search appearance remain unverified. Browser emulation covered the measured routes and sizes in Chrome.

## 9. Before and after

| Measure | Baseline | Updated build |
| --- | ---: | ---: |
| Canonical URLs from the live published inventory | 169 | 169 |
| Validated FAQ pages and pairs | 0 | 54 pages and 269 pairs |
| Canonical Service entities | 0 | 50 |
| BlogPosting entities | 108 | 108 |
| Homepage HTML, gzip | 13.8 kB | 16.2 kB |
| Website development HTML, gzip | 7.1 kB | 9.2 kB |
| Main JavaScript, gzip | 302.7 kB | 330.1 kB |
| Main CSS, gzip | 17.7 kB | 17.8 kB |

The JavaScript increase is about 27 kB gzip, or 9%. The FAQ copy is available to both client navigation and prerendering. The local size comparison measures transfer weight. Field performance requires a deployed build and real traffic. The regenerated sitemap also records two already-published November articles that were absent from the checked-in sitemap before the baseline build.

## 10. Recommended next actions

1. Approve a staging deployment and verify representative service and blog URLs, their canonicals, raw FAQ HTML, production redirects, and 404 responses. Run Schema Markup Validator on those URLs.
2. Resolve the flagged blog records in the CMS and verify the June Offer contact destinations. Coordinate changes to blog metadata with the existing editorial review.
3. Trigger a fresh build when articles are published. This lets their direct URLs serve the generated article immediately and makes the missing-slug policy easier to tighten.
4. After release, use Search Console to inspect priority URLs and monitor impressions, relevant clicks and enquiries. Measure field Core Web Vitals and consider route-level content loading if the larger JavaScript bundle affects performance. [Google guidance for generative AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
