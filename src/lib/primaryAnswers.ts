export type Answer = readonly [question: string, answer: string];

export interface PageAnswers {
  topic: string;
  questions: readonly Answer[];
  related?: readonly [path: string, label: string];
}

export const websitePrices = [
  ["Starter", "₹15,000+", "Website package for small businesses and landing pages."],
  ["Business", "₹35,000+", "Growth website with SEO structure, analytics, and lead forms."],
  ["Enterprise", "Custom", "Advanced web, ecommerce, CRM, automation, and marketing systems."],
] as const;

const primaryAnswers: Record<string, PageAnswers> = {
  "/": {
    topic: "Working with Praavi Consultants",
    related: ["/services", "Explore Praavi's website and marketing services"],
    questions: [
      ["What does Praavi Consultants do for businesses in Pune?", "Praavi Consultants helps businesses build websites and generate enquiries through SEO, Google Ads, social media and digital marketing. Its team also provides graphic design and develops AI and automation solutions. Businesses can discuss a single project, such as a website launch, or a plan that combines several services."],
      ["How much does a business website cost in Pune?", `Praavi lists website package starting points of ${websitePrices[0][1]} for Starter and ${websitePrices[1][1]} for Business. Enterprise projects are custom-quoted. The final quote depends on the pages, design, integrations and content the project needs. Include requirements for ecommerce, booking or ongoing support when asking for an estimate.`],
      ["Can Praavi work on a website we already have?", "An existing website can be the starting point for a redesign, SEO work or conversion improvements. Share the current URL, website platform and the problems you want to solve. The scope can then account for which pages, integrations and search signals need to carry over."],
      ["Which service should I start with if I need more enquiries?", "Start with the main bottleneck. A site that gets visits but few enquiries may need clearer service pages or a simpler form. SEO is relevant when customers struggle to find you, while paid ads can test demand for a specific offer if the landing page and tracking are ready."],
      ["Where is Praavi Consultants based?", "Praavi Consultants is based at Anand Complex in Loni Kalbhor, Pune, Maharashtra. You can contact the team to discuss a website, marketing, design or automation project. When you reach out, share your business location and the locations where you want to reach customers."],
      ["What should I share when requesting a proposal?", "Share your business goals, target customers, existing website or social profiles, and the result you want to measure. Include any target launch date and decisions already made about content or platforms. That gives the team enough context to discuss scope, dependencies and suitable services."],
    ],
  },
  "/services": {
    topic: "Choosing a digital service",
    related: ["/portfolio", "See website, design and marketing projects"],
    questions: [
      ["How do I choose the right digital service for my business?", "Start with a business problem you can describe and measure. Website development helps when you need a place to explain services and capture leads. SEO addresses organic discoverability, paid media tests demand, and design helps communicate your brand consistently across those channels."],
      ["Can I combine website development and digital marketing?", "Website development and digital marketing can be planned together around the same conversion goals. For example, agree what counts as an enquiry before the site is built, then use that definition when setting up analytics, designing campaign landing pages and reporting results."],
      ["Should I start with SEO or Google Ads?", "SEO makes sense when you want to build organic visibility for recurring customer searches. Google Ads can test a defined offer with a dedicated budget and conversion tracking. If your landing page is unclear or your enquiries are untracked, fix those basics before judging either channel."],
      ["What is the difference between social media management and paid social?", "Social media management covers the ongoing work of planning, creating and publishing content. Paid social uses an advertising budget to reach chosen audiences. If you use both, define what the organic calendar should achieve and which separate outcomes the ad campaigns should measure."],
      ["How can I compare proposals for digital services?", "Compare the deliverables, who owns the accounts and assets, what each party needs to supply, and how progress will be measured. Ask which costs recur, which depend on usage and which changes would require a new quote. A shared scope makes proposals easier to compare."],
    ],
  },
  "/website-development": {
    topic: "Website development",
    related: ["/portfolio", "See Praavi's website development work"],
    questions: [
      ["What affects the cost of website development in Pune?", "Website cost depends on the number of distinct page designs, how much content is ready, and whether the site needs features such as checkout, bookings or API integrations. To compare quotes, check which design, content, testing and launch tasks are included, and which ongoing costs are billed separately."],
      ["How long does it take to build a business website?", "A business website timeline depends on scope and how quickly content, feedback and approvals are ready. A brochure site has fewer dependencies than a store with payments or a site that integrates with business systems. Discuss target launch dates after identifying the pages, features, content owners and review milestones."],
      ["What does business website maintenance include?", "Website maintenance can include software updates, backups, security checks and testing key functions such as enquiry forms and checkout. Content changes, new features and hosting may have separate scope. Agree on responsibilities, what happens after a failure, and how changes are tested before signing off on ongoing support."],
      ["Can I edit the website after launch?", "Choose a content management system if your team needs to edit service pages, publish articles or maintain a catalogue. Before development starts, list the content staff should be able to change and the parts that should stay locked. Ask for a handover that covers permissions and publishing."],
      ["When should I consider custom software development?", "Consider custom software when the project needs workflows that a brochure site or standard store cannot easily handle, such as a React application with business-specific interfaces, integrations or automation. Describe the users, essential tasks and systems that must exchange data so the application can be scoped around actual requirements."],
      ["What should be tested before the new website goes live?", "Test the site on common screen sizes and check enquiry forms, analytics, navigation, and any payments or integrations. For a redesign, map important old URLs to their replacements and verify redirects. Confirm who controls the domain, hosting and website accounts before the launch."],
    ],
  },
  "/seo-services": {
    topic: "SEO services",
    related: ["/services/seo-services/technical-seo", "Explore technical SEO audits"],
    questions: [
      ["What do Praavi's SEO services cover?", "Praavi's SEO services cover technical audits, on-page optimization, local SEO, ecommerce SEO, content strategy and off-page work. The right mix depends on what is limiting search visibility. A site with indexing problems needs a different first step from an indexed site with weak service pages or inconsistent local details."],
      ["How long does SEO take to show results?", "Early changes can become visible after search engines recrawl affected pages. Meaningful changes in relevant traffic and enquiries can take several months and depend on starting visibility, competition and the work implemented. Review indexing and impressions alongside clicks and qualified enquiries to see where progress is occurring."],
      ["What is the difference between technical SEO and on-page SEO?", "Technical SEO addresses how search engines access, render and index a website. On-page SEO improves what individual pages communicate through their headings, content, metadata and links. The two work together when a page is both discoverable and clearly answers a searcher's question."],
      ["How can local SEO help a Pune business?", "Local SEO improves how clearly a business communicates its services and location to people searching nearby. That can involve consistent business information, an accurate Google Business Profile and useful pages for customers in the areas you serve. Measure calls and enquiries as well as profile and website visibility."],
      ["Which metrics should an SEO report include?", "An SEO report should connect work completed to organic impressions, relevant clicks and the enquiries or sales you can attribute to search. Compare relevant landing pages over a meaningful period and show changes in indexing when technical work is involved. Rankings can help explain trends in those outcomes."],
      ["What information helps an SEO audit get started?", "Provide the website URL, priority services, target areas and examples of searches your customers use. Search Console and analytics access can help identify which pages receive impressions and what happens after people visit. Mention recent migrations or redesigns because they can change how traffic trends should be interpreted."],
    ],
  },
  "/services/digital-marketing": {
    topic: "Digital marketing packages",
    related: ["/contact", "Discuss a digital marketing package"],
    questions: [
      ["What can a digital marketing package include?", "A digital marketing package can include SEO, Google Ads, content marketing or social media, depending on your goals and current setup. Ask for a written scope that names the channels, deliverables, reporting and any separate media budget. This makes it easier to compare proposals and plan internal approvals."],
      ["How much should a small business budget for digital marketing?", "Start by defining what an enquiry or sale is worth to your business and how much volume you can handle. Separate the costs of campaign management, content production, tools and advertising spend. Set a budget that supports a focused test with enough time and data to evaluate the result."],
      ["Which channels make sense for a new business?", "Choose channels based on how your customers discover and compare options. Search ads suit an offer with existing search demand, while social content can help show how an unfamiliar product works. A clear website and reliable enquiry tracking give both channels a place to send interested people."],
      ["Is the ad budget the same as the management fee?", "Ad spend pays for placements through the advertising platform. A management fee covers agreed work such as setup, optimization or reporting. When reviewing a proposal, confirm who pays the platforms, what creative production is included and whether there are separate tracking or landing-page costs."],
      ["How should I measure digital marketing performance?", "Use the outcome your business wants, such as qualified calls, booked consultations or completed orders. Connect analytics to that outcome and keep source information when leads move into your sales process. Review results by channel so that high traffic or low click costs are interpreted alongside actual lead quality."],
    ],
  },
  "/social-media-marketing": {
    topic: "Social media marketing",
    related: ["/services/social-ads/facebook-ads", "Explore Facebook and Instagram ad management"],
    questions: [
      ["What does social media management include?", "Social media management can include content planning, creative production, posting and performance reporting. Agree which channels, formats and approval steps are in scope. If you need paid campaigns, comment moderation or inbox handling, confirm those responsibilities as part of the proposal."],
      ["Which social media platforms should my business use?", "Start with platforms where your customers already research, ask questions or engage with businesses like yours. Visual products may benefit from Instagram, while a B2B service may find more relevant conversations on LinkedIn. Choose channels your team can support with useful content and timely responses."],
      ["How do you plan content for a social media campaign?", "Plan content around what customers need to understand at each stage. Use product demonstrations or explanations for discovery, examples or answers for evaluation, and a clear next step for interested people. A calendar should show the audience, format, publishing date and approval owner for each post."],
      ["What should a social media package specify?", "A social media package should state the channel count, posting frequency, content formats, who supplies photos or video, and how much revision time is included. Confirm whether community replies, paid media and creative for ads are part of the scope, because those tasks can require different workflows."],
      ["How do I measure organic social media results?", "Measure performance against the reason you use social media. Track whether people save useful posts, visit a relevant page, send messages or make enquiries. Review which topics and formats contribute to those actions. Keep paid campaign results identifiable when comparing them with organic activity."],
    ],
  },
  "/services/graphic-design": {
    topic: "Graphic design and branding",
    related: ["/services/graphic-design/brand-identity", "Explore brand identity design"],
    questions: [
      ["What is the difference between branding and graphic design?", "Branding defines how a business should be recognized and understood. Graphic design applies that direction to materials like packaging, websites, print and social posts. When commissioning either, explain who the audience is, what customers should remember, and where the design needs to work."],
      ["What can a brand identity project include?", "A brand identity project can include a logo system, colour palette, typography and instructions for using them consistently. Agree which assets are needed for your launch and which applications, such as packaging or social templates, should be designed and delivered as part of the project."],
      ["Can new designs follow an existing brand guide?", "Yes. Share your brand guide, logo files, fonts and examples of approved work before design begins. Also share the dimensions and use cases for the new material. That helps identify whether existing assets can be used as supplied or need an approved variation for the format."],
      ["What should be included in a graphic design brief?", "A useful brief explains the audience, purpose, required text, deadline and format. Provide confirmed sizes or channel specifications and identify who can approve the work. Include existing brand files and a few references that show the direction you want the design to take."],
      ["Which files should I ask for at handover?", "Ask for files that suit their intended use, such as scalable artwork for logos, print-ready files for a supplier and web exports for digital publishing. Confirm whether editable source files, licensed typefaces and reusable templates are part of the handover before the project starts."],
    ],
  },
  "/services/google-ads": {
    topic: "Google Ads",
    related: ["/services/google-ads/search-ads", "Explore Google Search Ads"],
    questions: [
      ["What does Google Ads management involve?", "Google Ads management starts with the offer, audience and business goal, then configures campaigns, conversion tracking and budgets around them. Ongoing work can include reviewing search terms, campaign assets and lead quality. The useful campaign types depend on where your audience is and the outcomes you can measure."],
      ["Which Google Ads campaign should I start with?", "Start with the campaign that fits your goal and the assets you already have. Search can reach people looking for a specific service, Shopping uses a product feed, and video can demonstrate a product or build awareness. Set up conversion tracking before comparing campaigns on lead or sales performance."],
      ["How should I set a Google Ads budget?", "Use your target cost per qualified lead or sale, historical conversion data when available, and the volume you can handle. Define how much you can spend on an initial test and review search terms and conversion quality as data comes in. Keep platform spend visible alongside any management cost."],
      ["What should I track before running Google Ads?", "Track the actions that show business value, such as completed purchases, submitted forms or relevant calls. Test that tracking fires once for each real action. If customers convert offline, decide how the sales team will record qualified enquiries so campaign reviews can use that information."],
      ["Do Google Ads need a dedicated landing page?", "A dedicated landing page helps when your homepage covers several services and the ad promotes one specific offer. Keep the service, expected action and main customer questions consistent with the ad. Test whether visitors can complete the next step easily on both desktop and mobile."],
    ],
  },
  "/services/shopify-development": {
    topic: "Shopify development",
    related: ["/services/web-development/e-commerce", "Compare ecommerce development requirements"],
    questions: [
      ["What does a Shopify development project cover?", "A Shopify development project can cover theme setup or customization, product and collection structure, migration, and configuration of payments and shipping. Agree on the exact catalogue size, markets and integrations before development. These details affect which apps, settings and launch checks the store will need."],
      ["Can an existing store be migrated to Shopify?", "An existing store can be migrated to Shopify once you know which products, customer records, orders and URLs need to carry over. Compare what Shopify can import directly with what requires migration work. Test a small sample, map important redirects and plan how to handle orders placed during the switchover."],
      ["When should I customize a Shopify theme?", "Customize a theme when its standard sections do not support how customers compare products or understand the offer. Prioritize essential changes such as clearer variants or sizing guidance. Make sure the merchandising team can still update everyday content and ask how changes will affect theme upgrades."],
      ["What costs should a Shopify launch plan include?", "Allow for the Shopify subscription, development, any paid theme or apps, and applicable transaction or payment fees. Include the time needed for product information and photography. Ask which items recur after launch and which parts of the store will require ongoing support."],
      ["What should be tested before a Shopify store launches?", "Run through the store as a customer on mobile and desktop. Check product variants, inventory, shipping calculations, discounts, payments, order emails and refunds. If the store is replacing an existing site, test redirects to key products and collections and check that analytics record purchases correctly."],
    ],
  },
  "/ai-solutions": {
    topic: "AI and workflow automation",
    related: ["/blog/how-to-use-chatbots-for-lead-generation", "Read the lead generation chatbot guide"],
    questions: [
      ["What kinds of AI solutions does Praavi offer?", "Praavi lists website chatbots, enquiry capture, workflow automation and CRM integrations among its AI solutions. Start with a specific workflow, such as answering common service questions or routing a new enquiry. The scope depends on the information the system needs and the tools your team already uses."],
      ["Can a chatbot answer questions about my services?", "A chatbot can use approved service information and answers to common questions. Give it accurate source material, including how to handle questions it cannot answer. Test it with real customer wording and make sure users can reach a person when they need help with a complex enquiry."],
      ["When is automation a good fit for lead follow-up?", "Automation is a good fit for repeatable actions such as recording an enquiry, notifying the right owner or sending an acknowledgement. Define who handles exceptions and what happens if a system is unavailable. Follow-up is easier to assess when each lead has an owner and a recorded outcome."],
      ["What should I prepare before discussing a custom workflow?", "Map how work moves today, who is responsible for each step and where leads or tasks get lost. List your tools and the data that should move between them. Start with one workflow and define a result you can measure, such as time to first response."],
      ["How can a team test an AI workflow before using it?", "Test it with approved sample data and realistic examples, including incomplete enquiries and requests that need a human response. Check whether the workflow records input correctly, who receives notifications and how mistakes can be corrected. Agree on a review process for updating its source information."],
    ],
  },
};

export default primaryAnswers;
