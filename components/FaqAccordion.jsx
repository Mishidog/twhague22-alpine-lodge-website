import { ChevronDown } from "lucide-react";

export function FaqAccordion({ items, defaultOpen = false }) {
  return (
    <div className="faq-list">
      {items.map((faq) => (
        <details key={faq.question} open={defaultOpen || undefined}>
          <summary>
            <span>{faq.question}</span>
            <ChevronDown className="faq-chevron" aria-hidden="true" size={18} />
          </summary>
          <p>{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
