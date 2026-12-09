import SeoHead from "@/components/SeoHead";
import { usePublicData } from "@/lib/publicPrerender";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, TrendingUp, Users } from "lucide-react";
import PageHero from "@/components/PageHero";
import DirectAnswer from "@/components/DirectAnswer";
import { Link } from "react-router-dom";
import { caseStudyPath, portfolioCaseStudy } from "@/lib/publicCaseStudies.mjs";
import { getPortfolioIndustries, portfolioIndustryLabels } from "@/lib/portfolioIndustries";
import type { PortfolioItem } from "@/lib/portfolioStore";
import { fetchPublishedPortfolioItems } from "@/lib/contentApi";
import { cn } from "@/lib/utils";

const allProjects = "All Projects";

const PortfolioPage = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [projects, setProjects] = useState<PortfolioItem[]>(usePublicData().portfolio ?? []);
  const [selectedIndustry, setSelectedIndustry] = useState(allProjects);

  const categorizedProjects = projects.map((project) => ({
    project,
    industries: getPortfolioIndustries(project),
    caseStudy: portfolioCaseStudy(project.liveUrl),
  }));
  const activeIndustries = new Set(categorizedProjects.flatMap(({ industries }) => industries));
  const industryFilters = [allProjects, ...portfolioIndustryLabels.filter((label) => activeIndustries.has(label))];
  const activeFilter = activeIndustries.has(selectedIndustry) ? selectedIndustry : allProjects;
  const visibleProjects = activeFilter === allProjects
    ? categorizedProjects
    : categorizedProjects.filter(({ industries }) => industries.includes(activeFilter));

  useEffect(() => {
    let mounted = true;
    fetchPublishedPortfolioItems()
      .then((liveProjects) => {
        if (!mounted) return;
        setProjects(liveProjects);
      })
      .catch(() => {
        // Keep the public portfolio empty instead of showing placeholder demo work.
      });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <>
      <SeoHead title="Our Work & Portfolio | Praavi Consultants" description="Explore websites, design projects and digital marketing work by Praavi Consultants for our clients." canonicalPath="/portfolio" />
      <PageHero
        title="Our Work Speaks for Itself"
        highlightWord="Itself"
        subtitle="Crafting data-driven campaigns that transform brands and deliver exceptional results"
        justifySubtitle
      />

      <div className="flex items-center justify-center gap-8 py-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <TrendingUp size={16} className="text-primary" />
          250+ Successful Campaigns
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users size={16} className="text-primary" />
          150+ Happy Clients
        </div>
      </div>

      <DirectAnswer
        question="What projects can I find in Praavi's portfolio?"
        answer="The portfolio brings together website, design and marketing projects from Praavi Consultants. Use the industry filters to find examples relevant to your business and open project links where available. The case studies explain how the team approached selected client challenges and what outcomes were reported."
        link={["/case-studies", "Read detailed project case studies"]}
      />

      <section className="section-padding pt-8" ref={ref}>
        <div className="container-max">
          {projects.length > 0 && (
            <div className="mb-8 text-center">
              <h2 id="portfolio-industry-heading" className="mb-3 text-sm font-semibold text-muted-foreground">Filter by industry</h2>
              <div role="group" aria-labelledby="portfolio-industry-heading" className="flex flex-wrap justify-center gap-2">
                {industryFilters.map((label) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={activeFilter === label}
                    aria-controls="portfolio-projects"
                    onClick={() => setSelectedIndustry(label)}
                    className={cn(
                      "min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                      activeFilter === label
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-muted-foreground hover:border-primary/60 hover:text-foreground",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <p role="status" className="sr-only">{visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"} shown</p>
            </div>
          )}
          <div id="portfolio-projects" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map(({ project, caseStudy }, i) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: Math.min(i, 5) * 0.08 }}
                className="service-card overflow-hidden"
              >
                <div className="-mx-6 -mt-6 h-44 mb-6 overflow-hidden">
                  <img
                    src={project.imageUrl}
                    alt={project.imageUrl === "/placeholder.svg" ? "" : `Website preview for ${project.client}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>

                <p className="text-xs text-primary mb-2">{project.client}</p>
                <h3 className="font-display text-lg font-semibold mb-2">{project.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 text-justify">{project.desc}</p>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-2 py-0.5 rounded-full gradient-bg text-primary-foreground font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="text-sm font-semibold text-foreground mb-3">{project.stat}</p>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                  >
                    Visit {project.client} website
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ) : null}
                {caseStudy && (
                  <Link to={caseStudyPath(caseStudy.slug)} className="mt-2 block text-sm text-primary underline underline-offset-4">
                    Read the {project.client} case study
                  </Link>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default PortfolioPage;
