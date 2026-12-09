# Praavi Consultants Generative Engine Optimization Report

9 December 2026. The GEO implementation builds on the repository's SEO and AEO work. The local release contains **171 validated canonical pages**, including **108 published articles** and **two new case study pages**. It retains the 54 FAQ pages and 269 Q&A pairs. The live site still returned a JavaScript app shell on the public URLs sampled during this audit. The code and build artifacts are ready for deployment review.

## 1. Initial GEO audit

- The React/Vite site already had canonical tags, social metadata, Organization and WebSite identities, service and breadcrumb schemas, BlogPosting and Person data, visible FAQs, sitemap checks and public prerendering. Separate About, blog and internal rendering paths were reviewed alongside the React routes, service templates and static campaigns.
- The baseline build included 169 sitemap URLs and 108 published articles. The portfolio snapshot contained 66 projects across 24 active industry filters, with additional membership where projects matched several industries. The case study snapshot contained three published records. The portfolio descriptions often support claims about delivered features. They rarely establish measured outcomes or deployment technology.
- The brand name, primary location and phone were present, while the company description and contact information were repeated across components. Blog articles used a confirmed corporate author and linked to About. The homepage and articles used different logo references. An existing short `llms.txt` linked to four main pages.
- The checked-in GA4 setup has one Google tag and one configuration for the same measurement ID on the main React site. The separate legacy landing asset has its own existing Tag Manager container. The source does not establish which lead actions are configured as GA4 key events.
- Before the release, the public fallback could return a soft 404 for unknown blog slugs. The public case study component could also fall back to seeded or local browser records when the public feed was unavailable.

## 2. Technical improvements

- Preserved existing canonical URLs, metadata, aliases, sitemap behavior and renderers. New case studies have their own canonical URLs, generated HTML, social tags and breadcrumbs. These known local pages join the sitemap during the build and must pass the artifact checks before release.
- Built blog files continue to take priority. For requests without an artifact, the existing public content service is queried for the published slug only. A confirmed missing slug returns 404. A recently published row still gets the existing live-reading shell with HTTP 200 and noindex until a build generates its article. An unavailable upstream returns 503 with Retry-After, so a temporary lookup failure does not imply removal.
- Removed the public case study page's fallback to seeded or local admin data. The case study index now displays the published snapshot and live published rows. Existing administrative storage and authorization are untouched.
- Added native lazy loading and async decoding to portfolio previews and case study screenshots, and supplied context-appropriate alternative text. Existing filters, public layouts and theme tokens were preserved.
- Expanded `llms.txt` to 19 canonical destinations covering company details, services, work and guides. The production checker validates the URLs against the sitemap and rejects private, noncanonical or repeated entries. The file is a supplementary discovery resource.

## 3. AI crawler configuration

| Crawler | Documented function | Repository policy |
| --- | --- | --- |
| Googlebot | Crawls for Google Search | Inherits public access and the conversion-route disallows |
| Bingbot | Crawls for Bing, which supports Copilot grounding | Inherits the same wildcard rules |
| OAI-SearchBot | Discovers sites for ChatGPT Search | Inherits the same wildcard rules |
| PerplexityBot | Discovers pages for Perplexity Search | Inherits the same wildcard rules |

The GEO edit is comments-only in robots.txt. A single wildcard group avoids crawler-specific groups replacing shared restrictions. GPTBot and Google-Extended permissions keep the existing repository behavior. Google-Extended is a separate product token for specified training and non-Search grounding uses. Public crawler access and training consent are independent. [Googlebot](https://developers.google.com/search/docs/crawling-indexing/googlebot) · [Google-Extended](https://developers.google.com/crawling/docs/google-extended) · [Bingbot robots guidance](https://www.bing.com/webmasters/help/?topicid=cb7c31ec) · [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots) · [Perplexity crawler documentation](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)

All 16 live HTTP probes returned 200 when sending the four crawler user-agent strings to robots.txt, the sitemap, website development and a published article. The sitemap reference matched the preferred origin. These probes establish the response seen from the test network. Access for the providers' verified IP ranges and the CDN firewall rules still requires hosting log access. Seven representative live pages returned an app shell without an initial H1, canonical link or JSON-LD. The sampled invalid URL also returned 200. The local release corrects those rendering and status issues.

The deployed robots file and repository differ. The current deployment lists explicit admin disallows. The repository already uses the AEO policy of excluding internal routes from the sitemap and serving HTML and HTTP noindex so eligible crawlers can read it. GEO preserves the repository directives, the internal noindex responses and access controls. Reconcile the deployment policy with the owner before release if the deployed admin disallow lines are intended to remain authoritative. Robots rules govern crawlers. Authentication and authorization protect private content.

## 4. Brand entity improvements

- Shared the existing company name, agency description, Loni Kalbhor address, email and two published telephone numbers across relevant templates. The Contact page uses valid international phone links and an actionable email address. About links to verified leadership information and project evidence.
- The sole `sameAs` entry comes from Praavi's first-party Instagram link. The profile URL now omits its share parameter. Facebook and LinkedIn header placeholders were removed because they had no destination. Independent Instagram profile inspection was unavailable.
- The agency and blog publisher now point to the same stable public logo path using the existing artwork. The 230 × 90 image retains its original appearance. Its height is below Google's 112-pixel logo minimum, so Google logo-display eligibility remains open pending an approved square-format asset. [Google Organization markup guidance](https://developers.google.com/search/docs/appearance/structured-data/organization)

## 5. Structured data

The homepage keeps the stable Praavi Organization and LocalBusiness entity ID and adds description, email, logo and the first-party profile. The 50 existing Service entities and WebSite still reference that organization. All 108 BlogPosting entities use the same publisher identity and stable logo. The two new case studies add Article and BreadcrumbList markup based on their visible titles, descriptions and navigable paths. The case studies carry no invented publication dates, review data or quantitative outcomes. LocalBusiness remains the applicable subtype because the general ProfessionalService type is deprecated. [Schema.org ProfessionalService](https://schema.org/ProfessionalService)

## 6. Service and blog content

- Added service scope sections to website development, SEO, digital marketing, social media, graphic design, Google Ads, Shopify and automation. Each explains the audience, what to settle before work begins, how to review delivery and which supporting page to consult. Website development links directly to the Transvolt example. Existing specialist definitions, processes and accessible FAQs carry forward.
- Audited the 108-article archive using source titles, metadata, openings, heading structure and prior content checks. GEO edits focus on the Pune website-cost and SEO-versus-Google-Ads guides. They add direct summaries, practical checklists, authoritative references and contextual links. The cost guide's existing published pricing rows now render as a semantic table.
- Both GEO articles retain original titles, descriptions, permalinks, canonicals and publication dates. Their substantive edits set the modification date in visible HTML, structured data and the sitemap. The three earlier AEO article edits and their FAQ content remain available. The corporate byline stays linked to About. Named authorship and reviewer credits require verified assignment.
- The previously identified duplicate and off-topic archive articles still need coordinated CMS edits. The underlying publication records were not modified.

## 7. Portfolio and case studies

| Case study | Verified evidence | Open details |
| --- | --- | --- |
| Transvolt Engineering | Praavi's published project record and the client's public corporate site establish product, facility and contact information as delivered features. | Implementation stack, date of delivery and attributable traffic or leads require project records. |
| ABK Ambika Jewellers | Praavi's project record and the public jewellery site corroborate collections, product photography and contact navigation. | Implementation stack, transaction capability, delivery dates and business metrics require confirmation. |

Each new page includes the client, industry, requirements, challenge, work delivered, observable outcome, a live client link and related Praavi services. They are discoverable from the case study index and the matching portfolio cards. The existing published case study metrics are labelled as reported. Existing quotations remain visible when present in the public record. GEO adds no testimonials. [Transvolt Engineering](https://www.transvoltengg.com/) · [ABK Ambika Jewellers](https://www.abkambikajewellers.com/)

## 8. Modified files

| Area | Files |
| --- | --- |
| Brand and discovery | `src/lib/siteSchema.mjs`, `src/lib/blogSchema.ts`, `src/components/TopBar.tsx`, `src/components/Footer.tsx`, `src/pages/About.tsx`, `src/pages/Contact.tsx`, `public/praavi-logo.png`, `public/robots.txt`, `public/llms.txt` |
| Service and blog content | `src/lib/serviceScope.ts`, `src/components/FaqSection.tsx`, `src/lib/blogAnswers.ts`, `src/lib/blogEditorial.mjs`, `src/lib/blogContent.ts`, `src/pages/BlogPost.tsx` |
| Projects | `src/lib/publicCaseStudies.mjs`, `src/pages/ProjectCaseStudy.tsx`, `src/pages/CaseStudies.tsx`, `src/pages/Portfolio.tsx`, `src/components/PageHero.tsx` |
| Routing and rendering | `src/App.tsx`, `src/entry-public.tsx`, `src/lib/publicUrl.mjs`, `src/lib/publishedBlogRoute.mjs`, `api/public-blog-fallback.js`, `vercel.json`, `scripts/lib/blogPages.mjs`, `scripts/lib/publicPages.mjs` |
| Validation | `scripts/generate-sitemap.mjs`, `public/sitemap.xml`, `scripts/check-public-seo.mjs`, `scripts/blog-seo.test.mjs`, `scripts/public-seo.test.mjs` |

## 9. Testing and production build

- The production pipeline passed. Site artifact validation covered one primary H1, canonical metadata, images, breadcrumbs, 54 FAQ entities and their exact answer text, 50 services, 108 BlogPosting entities, the two case articles, public logo and discovery files. It reported zero broken internal links and orphaned sitemap URLs. The credential scan passed.
- Production preview returned 200 with a canonical and initial H1 for all 171 sitemap entries. Missing service and case study paths returned HTTP 404. A local HTTP run of the fallback handler against the public content source returned 200 for an existing published article and 404 for the missing slug on GET and HEAD. The restricted preview intentionally returned 503 when its outbound lookup was blocked.
- Automated suites passed 96 frontend tests, 56 SEO and routing tests and 29 backend tests. The repository's existing standalone frontend type errors are documented in the AEO report. The production compiler and server TypeScript build passed.
- Chrome passed 51 page and viewport combinations at 1440, 768 and 390 CSS pixels across the home, company, service, portfolio, case study and edited article pages. The checks found no horizontal page overflow or application exceptions. Native FAQ keyboard interaction and initial answers with JavaScript disabled passed. The browser sandbox blocked external fonts, analytics, media and public data requests, so external browser resources remain unverified.

## 10. Before and after

| Measure | Local SEO and AEO baseline | GEO release |
| --- | ---: | ---: |
| Canonical sitemap pages | 169 | 171 |
| Published article pages | 108 | 108 |
| FAQ pages and question pairs | 54 and 269 | 54 and 269 |
| Standalone case study pages | 0 | 2 |
| Canonical destinations in llms.txt | 4 | 19 |
| Main browser JavaScript, gzip | 330.1 kB | 334.2 kB |
| Homepage HTML, gzip | 16.2 kB | About 16.1 kB |
| Portfolio HTML, gzip | 467.7 kB | About 468.2 kB |

The main JavaScript addition is about 4.1 kB gzip. Portfolio HTML is still large because the initial public snapshot includes existing image data. Browser and artifact checks assess the local experience. Field performance and production CDN behavior require post-deployment measurement.

## 11. Pending manual tasks

1. Approve a staging deployment. Confirm the two new URLs resolve with full source HTML and the deployed Vercel function can read its packaged fallback artifacts. Recheck crawler IP access and the expected private-route robots policy before a public release.
2. Confirm Instagram ownership independently, obtain an approved logo asset that meets applicable display guidance, and verify editorial bylines, testimony permissions and measured project outcomes before enriching those fields.
3. Resolve the existing duplicate archive entries with the CMS editor. Review the separate campaign's placeholder contact links in its source project.

## 12. AI visibility and GA4 measurement

1. Open the existing GA4 property. In **Reports → Acquisition → Traffic acquisition**, choose **Session source / medium** and add **Landing page + query string**. Compare sessions, engaged sessions and verified key events by entry page. Check Realtime or DebugView against a controlled visit before relying on the totals. [GA4 traffic acquisition](https://support.google.com/analytics/answer/12923437) · [GA4 landing page report](https://support.google.com/analytics/answer/12931766)
2. In **Explore → Free form**, import **Session source**, **Session source / medium** and **Landing page** plus sessions, engaged sessions and key events. Add a session segment with **Session source** matching `(?i)^(www\.)?(chatgpt\.com|chat\.openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai)$`. Use the candidate domains to locate ChatGPT, Perplexity, Gemini, Microsoft Copilot and Claude visits. Check actual values in the acquisition report before expanding the list. Keep generic Google and Bing visits outside the AI-assistant segment unless the source provides stronger evidence. [GA4 free-form exploration](https://support.google.com/analytics/answer/9327972)
3. Use Search Console's **Generative AI performance report** for Google Search AI Overviews and AI Mode where data appears. Check the existing Search generative AI setting without changing it. Use Bing Webmaster Tools **AI Performance** for citations, cited URLs and available grounding queries. These tools measure search exposure and citations separately from site visits. [Search Console Generative AI performance](https://support.google.com/webmasters/answer/16984139) · [Google Search generative AI control](https://support.google.com/webmasters/answer/16908024) · [Bing AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c)
4. Record a pre-release baseline and compare rolling 28-day periods for exposures, observed citations, referral sessions and qualified enquiries. Recheck a small fixed set of Pune service questions monthly and record the cited URL when a platform shows one. Some visits lose their referrer and may appear as direct traffic. Attribution and manual spot checks cannot account for every mention.
