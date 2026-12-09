import { isPublicPagePath } from "./publicUrl.mjs";
import { breadcrumbSchema, canonicalUrl, companyName, faqPageSchema, organization, organizationId, SCHEMA_CONTEXT, websiteId } from "./siteSchema.mjs";
import primaryAnswers from "./primaryAnswers";
import specialistAnswers from "./specialistAnswers";

export const teamPeople = [
  { id: "malhar-pandey", name: "Malhar Pandey", jobTitle: "Founder" },
  { id: "pooja-pandey", name: "Pooja Pandey", jobTitle: "CEO" },
] as const;

export const getPageAnswers = (path: string) => {
  if (primaryAnswers[path]) return primaryAnswers[path];
  if (specialistAnswers[path]) {
    return { questions: specialistAnswers[path], topic: undefined, related: undefined };
  }
};

export const buildPublicSchema = (path: string, title: string, description: string) => {
  if (!isPublicPagePath(path) || path.startsWith("/blog/")) return undefined;

  const answers = getPageAnswers(path);
  const breadcrumb = breadcrumbSchema(path);
  const url = canonicalUrl(path);
  const graph: Record<string, unknown>[] = [];
  const servicePage = answers && path !== "/" && path !== "/services";

  if (path === "/") {
    graph.push(organization, {
      "@type": "WebSite",
      "@id": websiteId,
      name: companyName,
      url,
      publisher: { "@id": organizationId },
    });
  }
  if (breadcrumb) graph.push(breadcrumb);
  if (answers) graph.push({
    ...faqPageSchema(path, answers.questions),
    ...(breadcrumb ? { breadcrumb: { "@id": breadcrumb["@id"] } } : {}),
    ...(servicePage ? { about: { "@id": `${url}#service` } } : {}),
  });
  if (servicePage) {
    const name = answers.topic ?? title.split(" | ")[0];
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name,
      serviceType: name,
      description,
      url,
      provider: { "@id": organizationId },
      areaServed: { "@type": "City", name: "Pune" },
    });
  }
  if (path === "/team") {
    for (const { id, name, jobTitle } of teamPeople) {
      graph.push({
        "@type": "Person",
        "@id": `${url}#${id}`,
        name,
        jobTitle,
        worksFor: { "@id": organizationId },
      });
    }
  }
  return { "@context": SCHEMA_CONTEXT, "@graph": graph };
};
