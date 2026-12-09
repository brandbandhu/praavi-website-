import { useId } from "react";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { getPageAnswers } from "@/lib/aeo";
import type { Answer } from "@/lib/primaryAnswers";
import { serviceScopes } from "@/lib/serviceScope";

interface FaqSectionProps {
  title?: string;
  questions: readonly Answer[];
}

export const FaqSection = ({ title = "Frequently asked questions", questions }: FaqSectionProps) => {
  const id = useId();
  return (
    <section data-faq aria-labelledby={id}>
      <h2 id={id} className="mb-6 font-display text-2xl font-bold sm:text-3xl">{title}</h2>
      <div className="space-y-3">
        {questions.map(([question, answer], index) => (
          <details key={question} open={index === 0 || undefined} className="group rounded-xl border border-border bg-card">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-3 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary [&::-webkit-details-marker]:hidden">
              <h3 className="min-w-0 break-words font-display text-base">{question}</h3>
              <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-primary group-open:rotate-180" />
            </summary>
            <p className="px-4 pb-4 leading-relaxed text-muted-foreground">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
};

export const ServiceAnswers = ({ path }: { path: string }) => {
  const content = getPageAnswers(path);
  const scope = serviceScopes[path];
  if (!content) return null;
  return (
    <div className="section-padding">
      <div className="container-max max-w-4xl">
        {scope && (
          <section className="service-card mb-8" data-service-scope>
            <h2 className="mb-4 font-display text-2xl font-bold">{scope.title}</h2>
            <dl className="grid gap-4 sm:grid-cols-3">
              {[
                ["Who it helps", scope.audience],
                ["What to agree at kickoff", scope.kickoff],
                ["What to review", scope.handover],
              ].map(([label, answer]) => (
                <div key={label}>
                  <dt className="mb-1 font-semibold">{label}</dt>
                  <dd className="text-sm leading-relaxed text-muted-foreground">{answer}</dd>
                </div>
              ))}
            </dl>
            <Link to={scope.link[0]} className="mt-4 inline-block text-sm font-semibold text-primary underline underline-offset-4">
              {scope.link[1]}
            </Link>
          </section>
        )}
        <FaqSection
          title={content.topic ? `${content.topic} FAQs` : undefined}
          questions={content.questions}
        />
        {content.related && content.related[0] !== scope?.link[0] && (
          <Link className="mt-5 inline-block text-sm font-semibold text-primary underline underline-offset-4" to={content.related[0]}>
            {content.related[1]}
          </Link>
        )}
      </div>
    </div>
  );
};
