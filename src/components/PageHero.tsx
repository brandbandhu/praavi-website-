import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import PageBreadcrumbs from "./PageBreadcrumbs";
import { PUBLIC_ALIASES } from "@/lib/publicUrl.mjs";

interface PageHeroProps {
  breadcrumbLabel?: string;
  tag?: string;
  title: string;
  highlightWord?: string;
  subtitle?: string;
  justifySubtitle?: boolean;
  showCTA?: boolean;
  ctaText?: string;
  ctaHref?: string;
}

const PageHero = ({ tag, title, highlightWord, subtitle, justifySubtitle, breadcrumbLabel }: PageHeroProps) => {
  const path = useLocation().pathname.replace(/\/+$/, "") || "/";

  // Split title to highlight a word
  let beforeHighlight = title;
  let afterHighlight = "";
  if (highlightWord) {
    const idx = title.indexOf(highlightWord);
    if (idx !== -1) {
      beforeHighlight = title.slice(0, idx);
      afterHighlight = title.slice(idx + highlightWord.length);
    }
  }

  return (
    <section className="page-hero">
      <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[34rem] h-[34rem] rounded-full bg-primary/10 blur-[140px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-56 h-56 rounded-full bg-accent/10 blur-[120px] pointer-events-none" />
      <div className="relative z-10 container-max px-4 sm:px-6 lg:px-8">
        <PageBreadcrumbs path={PUBLIC_ALIASES[path] ?? path} label={breadcrumbLabel} />

        {tag && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs sm:text-sm text-muted-foreground uppercase tracking-[0.2em] mb-4"
          >
            {tag}
          </motion.p>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight"
        >
          {highlightWord ? (
            <>
              {beforeHighlight}
              <span className="gradient-text">{highlightWord}</span>
              {afterHighlight}
            </>
          ) : (
            title
          )}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`mt-5 text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto${justifySubtitle ? " text-justify" : ""}`}
          >
            {subtitle}
          </motion.p>
        )}

      </div>
    </section>
  );
};

export default PageHero;
