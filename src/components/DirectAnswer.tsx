import { useId } from "react";
import { Link } from "react-router-dom";

interface DirectAnswerProps {
  question: string;
  answer: string;
  link: readonly [path: string, label: string];
}

const DirectAnswer = ({ question, answer, link }: DirectAnswerProps) => {
  const id = useId();
  return (
    <section className="section-padding" aria-labelledby={id}>
      <div className="container-max max-w-4xl">
        <h2 id={id} className="mb-3 font-display text-2xl font-bold sm:text-3xl">{question}</h2>
        <p className="leading-relaxed text-muted-foreground">{answer}</p>
        <Link to={link[0]} className="mt-4 inline-block text-sm font-semibold text-primary underline underline-offset-4">{link[1]}</Link>
      </div>
    </section>
  );
};

export default DirectAnswer;
