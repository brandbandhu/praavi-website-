import type { BlogPost } from "@/lib/blogStore";
import { editorialDate, sourceDate } from "./blogEditorial.mjs";
import { getBlogEditorial } from "./blogAnswers";
import { PREFERRED_ORIGIN } from "./publicUrl.mjs";
import { breadcrumbSchema, canonicalUrl, companyLogo, companyName, faqPageSchema, organizationId, SCHEMA_CONTEXT, websiteId } from "./siteSchema.mjs";

const absoluteHttpUrl = (value: string): string | undefined => {
  try {
    const url = new URL(value, PREFERRED_ORIGIN);
    return ["https:", "http:"].includes(url.protocol) ? url.href : undefined;
  } catch {
    return undefined;
  }
};

export const buildBlogPostingSchema = (post: BlogPost): Record<string, unknown> => {
  const path = `/blog/${post.slug}`;
  const url = canonicalUrl(path);
  const datePublished = sourceDate(post.publishedAt);
  const dateModified = editorialDate(post.slug, post.publishedAt, post.modifiedAt) ?? sourceDate(post.modifiedAt);
  const questions = getBlogEditorial(post)?.questions;
  const image = post.imageUrl && post.imageUrl !== "/placeholder.svg"
    ? absoluteHttpUrl(post.imageUrl)
    : undefined;

  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "BlogPosting",
    "@id": `${url}#blogposting`,
    headline: post.title,
    description: post.excerpt,
    mainEntityOfPage: {
      ...(questions ? faqPageSchema(path, questions) : { "@type": "WebPage", "@id": url, isPartOf: { "@id": websiteId } }),
      breadcrumb: breadcrumbSchema(path, post.title),
    },
    url,
    ...(image ? { image } : {}),
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    // Organization authorship for existing articles was confirmed by the owner.
    author: { "@id": organizationId },
    publisher: {
      "@type": "Organization",
      "@id": organizationId,
      name: companyName,
      url: canonicalUrl("/"),
      logo: companyLogo,
    },
  };
};
