import { caseStudyPath } from "./publicCaseStudies.mjs";

type Scope = {
  title: string;
  audience: string;
  kickoff: string;
  handover: string;
  link: readonly [string, string];
};

export const serviceScopes: Record<string, Scope> = {
  "/website-development": {
    title: "What should a business confirm before website development?",
    audience: "Pune businesses that need a new business website, a redesigned site or a clearer way for customers to find products and make enquiries.",
    kickoff: "Agree on priority pages, content owners, editing needs and any enquiry, payment or third-party integration before design begins.",
    handover: "Review key journeys on mobile and desktop, test enquiry delivery, and agree who manages domain access, updates and support after launch.",
    link: [caseStudyPath("transvolt-engineering-website"), "See how Transvolt Engineering presents industrial products and capabilities"],
  },
  "/seo-services": {
    title: "What should a business expect from SEO work?",
    audience: "Businesses whose pages are hard to find in relevant searches or whose existing search traffic rarely reaches the right service page.",
    kickoff: "Identify the priority services and audit crawlability, indexing, search queries and page content. Use that review to decide what to fix first.",
    handover: "Track whether priority pages are discoverable and whether impressions, relevant visits and enquiries change after the work is implemented.",
    link: ["/services/seo-services/technical-seo", "See what a technical SEO audit covers"],
  },
  "/services/digital-marketing": {
    title: "What should a digital marketing plan define?",
    audience: "Businesses that need to coordinate several channels around the same business outcome, such as enquiries for a defined service.",
    kickoff: "Choose the audience, channels and offers to test. Agree which pages receive campaign traffic and separate channel management from ad spend.",
    handover: "Review actual enquiries with the sales team and use lead quality to decide which campaign or landing page changes to prioritize.",
    link: ["/blog/seo-vs-google-ads-what-should-pune-businesses-choose", "Compare SEO and Google Ads for Pune businesses"],
  },
  "/social-media-marketing": {
    title: "What should a social media programme include?",
    audience: "Brands that need a regular publishing workflow or a clearer path from useful posts to a visit, message or enquiry.",
    kickoff: "Identify the audience and the platforms it uses. Agree on the formats, asset owners, approval schedule and responsibilities for replies.",
    handover: "Review which topics lead to meaningful engagement or visits and plan the next calendar around what the business can sustain.",
    link: ["/services/graphic-design/social-media-design", "Explore design for feed posts, Stories and campaigns"],
  },
  "/services/graphic-design": {
    title: "What makes a graphic design brief usable?",
    audience: "Businesses preparing brand identity, website interfaces, campaign creative, print materials or product packaging.",
    kickoff: "Share the audience, goal, approved copy and existing brand assets. Identify technical requirements such as print dimensions or ad formats.",
    handover: "Review the design in its intended context and confirm which editable files or reusable templates are included in the scope.",
    link: ["/services/graphic-design/brand-identity", "See what belongs in a brand identity system"],
  },
  "/services/google-ads": {
    title: "What needs to be ready before a Google Ads campaign?",
    audience: "Businesses with a defined offer and a landing page, phone or checkout journey that can handle the response.",
    kickoff: "Set the campaign goal, budget and target locations. Test the conversion actions before launching a campaign.",
    handover: "Compare reported conversions with booking, sales or enquiry records. Use this review to improve targeting, assets and the landing page.",
    link: ["/services/google-ads/search-ads", "Learn when Google Search Ads fit an offer"],
  },
  "/services/shopify-development": {
    title: "What decisions shape a Shopify store launch?",
    audience: "Retailers launching an online store or moving a catalogue to Shopify.",
    kickoff: "Collect product data and decide how inventory, payments, shipping and store policies will work. Identify any data or redirects that must carry over.",
    handover: "Place test orders, exercise fulfilment and refunds, and confirm who can update products, manage discounts and monitor sales.",
    link: ["/services/web-development/e-commerce", "Compare wider ecommerce platform and checkout requirements"],
  },
  "/ai-solutions": {
    title: "How should a business scope its first automation?",
    audience: "Teams with a repeatable enquiry, support or follow-up process that currently needs manual sorting or attention.",
    kickoff: "Document the trigger, approved information, systems involved and the person responsible for exceptions before choosing a workflow.",
    handover: "Test common and incomplete inputs and verify the handoff to a person. Agree who updates the knowledge and checks failures.",
    link: ["/blog/how-to-use-chatbots-for-lead-generation", "Read the lead-generation chatbot guide"],
  },
};
