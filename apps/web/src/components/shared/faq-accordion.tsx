type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  if (!faqs.length) return null;

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {faqs.map((faq) => (
        <details
          key={faq.id}
          className="group rounded-2xl border border-border bg-surface px-5 py-4 shadow-soft transition-shadow hover:border-accent/20 hover:shadow-card"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-foreground marker:content-none">
            <span>{faq.question}</span>
            <span
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-transform duration-200 group-open:rotate-45"
              aria-hidden="true"
            >
              +
            </span>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-muted">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
