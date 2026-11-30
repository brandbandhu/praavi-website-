import type { PortfolioItem } from "./portfolioStore";

// Published projects are matched by their business domain. The patterns cover
// industry names in the titles and tags of newly added work.
const industries = [
  {
    label: "Healthcare",
    domains: ["shraddhaayurvedic.in", "miradryindia.com", "rentforhealth.com", "harjeevanhospital.com", "moryaplushospital.com", "vishwanirmalayurved.com"],
    pattern: /\b(health\s?care|hospitals?|clinics?|medical|ayurved\w*|dermatology|dental)\b/i,
  },
  {
    label: "Construction & Real Estate",
    domains: ["aayushenterprises.in", "shriswamisamarthconstruction.com", "arivbuildcon.com", "impactinfraindia.com", "rmkenterprises.in"],
    pattern: /\b(constructions?|real estate|buildcon|infrastructure|drywall)\b/i,
  },
  {
    label: "Food & Beverages",
    domains: ["utkarshorganicfarm.com", "rushivanagro.com", "vittahiighee.com", "dinandinimasalatea.com"],
    pattern: /\b(food|beverages?|dairy|ghee|tea brand|masala tea|restaurants?|caf[eé]s?|baker(?:y|ies))\b/i,
  },
  {
    label: "Furniture & Interiors",
    domains: ["aayushenterprises.in"],
    pattern: /\b(furniture|interiors?|interior design|fit[- ]outs?)\b/i,
  },
  {
    label: "Tours, Travel & Stays",
    domains: ["dostitour.com", "rushivanagro.com", "paranjapetours.com", "astravelsolution.com", "skyhostels.in", "realtrips.in", "sandis.com"],
    pattern: /\b(tours?|travel|tourism|farm\s?stays?|hotels?|hostels?|resorts?|cab booking)\b/i,
  },
  {
    label: "Agriculture",
    domains: ["digitalaadate.org", "unimaxagri.com", "utkarshorganicfarm.com", "rushivanagro.com", "shreelotussolutions.com", "jagdambapoultryfarm.in", "ampalagro.com"],
    pattern: /\b(agricultur\w*|agri(?:tech)?|a?agro|farm(?:ing|s)?|poultry|fertili[sz]ers?|market yard)\b/i,
  },
  {
    label: "Solar & Renewable Energy",
    domains: ["suntechgreenenergysolar.com", "greennationspower.com"],
    pattern: /\b(solar|renewable energy|wind energy|green energy)\b/i,
  },
  {
    label: "Beauty & Cosmetics",
    domains: ["lgscosmetics.com"],
    pattern: /\b(cosmetics?|skin\s?care|beauty|makeup|salons?)\b/i,
  },
  {
    label: "Manufacturing",
    domains: ["sgagroup.co.in", "yashpoles.in", "laxmisagar.in", "transvoltengg.com"],
    pattern: /^manufacturing$|\b(manufacturers?|manufacturing (?:company|services|website)|injection moulding|precision (?:forging|machining))\b/i,
  },
  {
    label: "Industrial Equipment & Supplies",
    domains: ["rbibelting.com", "yogeshsupplies.com", "vighnahartaextrusion.com", "reasonabletools.com"],
    pattern: /\b(industrial (?:equipment|supplies|tools|belting)|safety equipment|extrusion (?:machines?|machinery|spares)|conveyor belts?)\b/i,
  },
  {
    label: "Engineering & Automation",
    domains: ["zestek.in"],
    pattern: /\b(industrial automation|engineering (?:services|solutions|consultancy)|motion control|control systems)\b/i,
  },
  {
    label: "HVAC & Refrigeration",
    domains: ["rohinienterprises.co.in"],
    pattern: /\b(hvac|refrigeration|cold rooms?|air conditioning)\b/i,
  },
  {
    label: "Mining & Geology",
    domains: ["rockals.in"],
    pattern: /\b(mining|geology|geological|geophysical|mineral exploration)\b/i,
  },
  {
    label: "Weddings & Events",
    domains: ["maulilawns.com", "thevishwabanquets.com", "nivesahweddings.in"],
    pattern: /\b(weddings?|events?|banquets?)\b/i,
  },
  {
    label: "Jewellery",
    domains: ["abkambikajewellers.com"],
    pattern: /\b(jewel(?:l)?ery|jewel(?:l)?ers?)\b/i,
  },
  {
    label: "Education & Training",
    domains: ["gurukulclass.org", "skillsparkconsulting.in", "simpleabacus.com", "sesd.in"],
    pattern: /\b(education(?:al)?|training|schools?|colleges?|abacus|coaching institute)\b/i,
  },
  {
    label: "Technology & Software",
    domains: ["emsl.co.in", "kravient.com", "altroztech.com"],
    pattern: /\b(it services|it company|it solutions|software|technology website|tech company)\b/i,
  },
  {
    label: "Business Services",
    domains: ["emsl.co.in", "umpconsultants.com", "kaypahije.com", "skillsparkconsulting.in", "vmstar.in"],
    pattern: /\b(consulting|consultancy|staffing|recruitment|housekeeping|security services|business directory)\b/i,
  },
  {
    label: "Marketing, Design & Printing",
    domains: ["shivrudragraphics.com", "getperspective.in", "moryaprinting.com", "shubhammanmode.com", "shivrayart.in"],
    pattern: /\b(marketing agency|creative studio|graphic design|printing|personal branding|brand strategist)\b/i,
  },
  {
    label: "Logistics & Exports",
    domains: ["shreeyanshlogitechsolutions.com", "ekviraexporthouse.com"],
    pattern: /\b(logistics|warehousing|freight|exports?|transportation)\b/i,
  },
  {
    label: "Banking & Finance",
    domains: ["jagruticredit.com"],
    pattern: /\b(banking|finance|financial|credit society|insurance)\b/i,
  },
  {
    label: "Automotive & Parking",
    domains: ["garageworkin.com"],
    pattern: /\b(automotive|automobiles?|garage|parking)\b/i,
  },
  {
    label: "News & Media",
    domains: ["namastebharat24.com"],
    pattern: /\b(news|media portal|journalism)\b/i,
  },
  {
    label: "Culture & Spirituality",
    domains: ["vakibh.com"],
    pattern: /\b(cultural heritage|spiritual(?:ity)?|devotional|varkari)\b/i,
  },
];

const otherIndustry = "Other";

export const portfolioIndustryLabels = [...industries.map(({ label }) => label), otherIndustry];

export const getPortfolioIndustries = ({ liveUrl, title, client, tags }: Pick<PortfolioItem, "liveUrl" | "title" | "client" | "tags">) => {
  let domain = "";
  if (liveUrl) {
    try {
      domain = new URL(liveUrl).hostname.replace(/^www\./, "");
    } catch {
      // Older records may have a domain without a protocol.
      domain = liveUrl.trim().toLowerCase().split(/[/?#]/)[0].replace(/^www\./, "");
    }
  }
  const businessDetails = [client, title, ...tags];
  const knownIndustries = industries.filter(({ domains }) => domains.includes(domain));
  const matches = knownIndustries.length
    ? knownIndustries
    : industries.filter(({ pattern }) => businessDetails.some((detail) => pattern.test(detail.trim())));
  return matches.length ? matches.map(({ label }) => label) : [otherIndustry];
};
