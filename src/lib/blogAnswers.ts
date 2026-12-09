import type { BlogPost } from "./blogStore";
import type { Answer, PageAnswers } from "./primaryAnswers";
import { editorialDate } from "./blogEditorial.mjs";
import { websitePrices } from "./primaryAnswers";
import { caseStudyPath } from "./publicCaseStudies.mjs";

interface ArticleEditorial {
  summary: Answer;
  related: NonNullable<PageAnswers["related"]>;
  questions?: readonly Answer[];
  body?: string;
  steps?: readonly string[];
  checklistTitle?: string;
  references?: readonly (readonly [url: string, label: string])[];
}

const editorial: Record<string, ArticleEditorial> = {
  "custom-website-vs-wordpress-website-which-is-better": {
    summary: ["Should you choose WordPress or a custom-built website?", "Choose WordPress when your team needs routine content editing and the project fits a supported theme and plugin setup. Consider a custom build when essential workflows or integrations need more control. Compare the full cost of ownership, who will maintain the site and how each option handles your most important tasks."],
    related: ["/website-development", "Discuss website platform requirements with Praavi"],
    questions: [
      ["Can a custom-built website have a content editor?", "Yes. An application can use a CMS to give editors access to selected fields and pages. Include permissions, previews and publishing in the brief if the team needs them."],
      ["Can WordPress use a custom design?", "Yes. A project can use a purpose-built WordPress theme and keep the CMS editing tools. Ask how the theme will be maintained and which features depend on plugins."],
      ["Is one platform automatically faster or more secure?", "Performance and security depend on implementation, hosting, updates and ongoing maintenance. Test a representative workflow and review operational responsibilities for either option."],
    ],
    body: [
      "## What are you comparing?",
      "WordPress is a content management system with themes, plugins and a built-in publishing interface. A custom site can use different frameworks and can still connect to a CMS. Decide whether the choice concerns visual design, the way content is edited, or the business logic the site must support.",
      "## How do the two approaches compare?",
      "Decision\tWordPress\tCustom build",
      "Content editing\tBuilt-in publishing tools\tSpecify fields, roles and CMS requirements",
      "Features\tUse suitable plugins or build extensions\tImplement and test the workflows you need",
      "Project effort\tDepends on theme, content and integration scope\tDepends on workflow and testing complexity",
      "Maintenance\tPlan core, theme and plugin updates\tPlan framework, dependencies and deployment updates",
      "## How should you decide?",
      "Ask each provider to demonstrate a typical editor task and the hardest customer workflow. Compare the costs of development, hosting, licensing, maintenance and future changes. Include the ownership of accounts, data and source files in your decision.",
      "Map the first release before choosing a platform. List the features you need at launch and the ones you expect to add later. A smaller first release can help validate the workflow before you invest in deeper customization.",
    ].join("\n"),
  },
  "website-development-process-from-idea-to-launch": {
    summary: ["What are the main stages of building a business website?", "A business website moves through discovery, content planning, design, development, testing and launch. Agree on the audience, priority pages and main action before design starts. Set review milestones for copy and integrations, then test the experience with real examples and assign responsibility for the site after it goes live."],
    related: ["/website-development", "Explore Praavi's website development process"],
    steps: [
      "Approve the page list and name the person responsible for supplying copy, images and legal information.",
      "Review one key journey end to end, such as finding a service on a phone and receiving an enquiry confirmation.",
      "Confirm analytics, forms, backups, redirects and access to domain and hosting accounts before changing DNS.",
      "After launch, repeat the enquiry test and verify that important URLs and campaign tracking still work.",
    ],
  },
  "website-maintenance-checklist-for-business-owners": {
    summary: ["Which website maintenance tasks should a business do first?", "Start by confirming you can restore a backup and that customers can complete essential tasks such as sending an enquiry or placing an order. Check for updates and expired information, then review links, accessibility and performance. Assign an owner and record when each important check last passed."],
    related: ["/website-development", "Explore business website maintenance considerations"],
    questions: [
      ["How often should I test a website's enquiry form?", "Test after any changes to the form, hosting or destination inbox and include it in a regular review. Confirm browser confirmation and actual delivery to the person who responds."],
      ["How can I tell if a website backup is usable?", "Restore a recent copy in a separate environment and confirm key pages, media and records are present. Record the restoration steps and who has access to carry them out."],
      ["Which pages should I check after an update?", "Prioritize the homepage, key service or product pages, and the pages that handle payments, bookings or enquiries. Test on a phone and with a keyboard as well as your normal desktop setup."],
    ],
  },
  "how-much-does-website-development-cost-in-pune-in-2027": {
    summary: ["How much does Praavi list for a business website in Pune?", `Praavi lists a Starter package from ${websitePrices[0][1]} and a Business package from ${websitePrices[1][1]}. Enterprise projects are individually quoted. Compare quotes using the same scope for content, page templates, integrations and support. Use these published starting points to prepare a brief for a project-specific quote.`],
    related: [caseStudyPath("ambika-jewellers-catalogue-website"), "See what a catalogue website delivers in the Ambika Jewellers case study"],
    checklistTitle: "What should be itemized in a website quote?",
    steps: [
      "List the distinct page designs, content owners, content migration and features included in the release.",
      "Separate development costs from recurring hosting, renewals, paid subscriptions and support costs.",
      "Ask who checks the forms, checkout or other critical actions before launch and who owns the domain and site accounts after handover.",
    ],
    references: [
      ["https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes", "Google's guidance on redirects and URL mapping for website migrations"],
      ["https://web.dev/articles/vitals", "Google's Core Web Vitals definitions and field benchmarks"],
    ],
  },
  "seo-vs-google-ads-what-should-pune-businesses-choose": {
    summary: ["Should a Pune business start with SEO or Google Ads?", "Start with SEO if important pages are difficult to find and your business can invest in improvements over time. Start with a focused Google Ads test if the offer, budget, landing page and conversion tracking are ready. Use a shared definition of a qualified enquiry to compare the two channels."],
    related: ["/services/google-ads/search-ads", "Review the requirements for a Google Search Ads campaign"],
    checklistTitle: "How can you compare the channels using the same outcome?",
    steps: [
      "Choose one target action, such as a booked consultation, and record the source of the initial enquiry.",
      "Track paid spend and campaign conversions while reviewing organic search impressions and relevant landing-page visits.",
      "Ask the sales team which enquiries met the service and location criteria. Use that feedback when deciding what to fund next.",
    ],
    references: [
      ["https://developers.google.com/search/docs/fundamentals/seo-starter-guide", "Google Search Central's SEO Starter Guide"],
      ["https://support.google.com/google-ads/answer/1722022", "Google Ads conversion measurement documentation"],
    ],
  },
};

export const getBlogEditorial = (post: BlogPost) =>
  editorialDate(post.slug, post.publishedAt, post.modifiedAt) ? editorial[post.slug] : undefined;
