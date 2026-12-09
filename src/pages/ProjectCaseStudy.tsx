import { Link, useParams } from "react-router-dom";
import PageHero from "@/components/PageHero";
import SeoHead from "@/components/SeoHead";
import NotFound from "./NotFound";
import { caseStudyPath, publicCaseStudies } from "@/lib/publicCaseStudies.mjs";
import { breadcrumbSchema, canonicalUrl, organizationId, SCHEMA_CONTEXT } from "@/lib/siteSchema.mjs";

const ProjectCaseStudy = () => {
  const { slug } = useParams();
  const study = publicCaseStudies.find(item => item.slug === slug);
  if (!study) return <NotFound />;

  const path = caseStudyPath(study.slug);
  const url = canonicalUrl(path);
  const schema = {
    "@context": SCHEMA_CONTEXT,
    "@graph": [
      breadcrumbSchema(path, study.title),
      {
        "@type": "Article",
        "@id": `${url}#case-study`,
        headline: study.title,
        description: study.overview,
        url,
        mainEntityOfPage: { "@id": url },
        author: { "@id": organizationId },
        publisher: { "@id": organizationId },
      },
    ],
  };
  return (
    <>
      <SeoHead title={`${study.title} | Praavi Consultants`} description={study.overview} canonicalPath={path} schema={schema} />
      <article>
        <PageHero title={study.title} subtitle={study.overview} breadcrumbLabel={study.title} />
        <section className="section-padding">
          <div className="container-max max-w-4xl space-y-6">
            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="service-card">
                <dt className="font-semibold text-primary">Client</dt>
                <dd>{study.client}</dd>
              </div>
              <div className="service-card">
                <dt className="font-semibold text-primary">Industry</dt>
                <dd>{study.industry}</dd>
              </div>
            </dl>
            <section className="service-card space-y-3">
              <h2 className="font-display text-2xl font-bold">Business requirements</h2>
              <p className="text-muted-foreground">{study.requirement}</p>
              <h3 className="font-display text-lg font-semibold">Project challenge</h3>
              <p className="text-muted-foreground">{study.challenge}</p>
            </section>
            <section className="service-card space-y-3">
              <h2 className="font-display text-2xl font-bold">Solution and features</h2>
              <p className="text-muted-foreground">{study.solution}</p>
              <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                {study.features.map(feature => <li key={feature}>{feature}</li>)}
              </ul>
            </section>
            <section className="service-card space-y-3">
              <h2 className="font-display text-2xl font-bold">What the website delivers</h2>
              <p className="text-muted-foreground">{study.outcome}</p>
              <a href={study.liveUrl} className="inline-block font-semibold text-primary underline underline-offset-4">
                Visit the {study.client} website
              </a>
            </section>
            <section className="service-card space-y-3">
              <h2 className="font-display text-2xl font-bold">Related services</h2>
              <ul className="space-y-2">
                {study.services.map(([href, label]) => (
                  <li key={href}><Link to={href} className="text-primary underline underline-offset-4">{label}</Link></li>
                ))}
              </ul>
              <Link to="/portfolio" className="inline-block text-primary underline underline-offset-4">Browse the project portfolio</Link>
            </section>
          </div>
        </section>
      </article>
    </>
  );
};

export default ProjectCaseStudy;
