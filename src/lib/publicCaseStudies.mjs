export const publicCaseStudies = [
  {
    slug: "transvolt-engineering-website",
    title: "Transvolt Engineering Website Case Study",
    client: "Transvolt Engineering Pvt. Ltd.",
    industry: "Industrial manufacturing",
    host: "transvoltengg.com",
    liveUrl: "https://www.transvoltengg.com/",
    overview: "Transvolt Engineering manufactures transformer radiators and cooling equipment. Praavi's published portfolio records the development of its corporate website.",
    requirement: "The website needed to give procurement teams a place to review the company's product range, manufacturing capabilities and contact details.",
    challenge: "Industrial buyers need product and facility information before they can decide whether to contact a supplier. That information needed clear destinations on the site.",
    solution: "Praavi developed a responsive corporate website with product and capability information. The public site provides distinct routes for products, manufacturing setups and contact details.",
    features: ["Product information for transformer radiators and equipment", "Manufacturing setup and company information", "A dedicated contact page"],
    outcome: "Buyers can move from the public product catalogue to the company's manufacturing information or contact page when evaluating a supplier.",
    services: [
      ["/website-development", "Corporate website development"],
      ["/industries/manufacturers", "Digital marketing for manufacturers"],
    ],
  },
  {
    slug: "ambika-jewellers-catalogue-website",
    title: "ABK Ambika Jewellers Catalogue Website Case Study",
    client: "ABK Ambika Jewellers",
    industry: "Jewellery retail",
    host: "abkambikajewellers.com",
    liveUrl: "https://www.abkambikajewellers.com/",
    overview: "ABK Ambika Jewellers sells gold, silver and diamond jewellery. Praavi's portfolio records the design and development of the retailer's collection website.",
    requirement: "Visitors needed a way to explore jewellery by collection and find the business when they wanted to enquire or visit.",
    challenge: "The catalogue covers multiple materials and styles. Visitors needed to see the distinction between product categories before opening individual collection details.",
    solution: "Praavi organized the site as a browsable jewellery catalogue. The public navigation separates gold, silver and diamond collections and provides a route to contact information.",
    features: ["Separate gold, silver and diamond collection pages", "Product photography and category navigation", "Public contact information"],
    outcome: "Customers can browse jewellery collections before visiting the shop and use the site's contact page to reach the business.",
    services: [
      ["/website-development", "Business and catalogue website development"],
      ["/services/web-development/e-commerce", "Ecommerce website planning"],
    ],
  },
];

export const caseStudyPath = slug => `/case-studies/${slug}`;

export const portfolioCaseStudy = liveUrl => {
  if (!liveUrl) return undefined;
  try {
    const host = new URL(liveUrl).hostname.replace(/^www\./, "");
    return publicCaseStudies.find(study => study.host === host);
  } catch {
    return undefined;
  }
};
