"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";

interface FAQ {
  question: string;
  answer:   string;
}

interface FAQAccordionProps {
  faqs:       FAQ[];
  className?: string;
  injectSchema?: boolean;
}

export function FAQAccordion({ faqs, className = "", injectSchema = true }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={className}>
      {injectSchema && <JsonLd data={faqSchema(faqs)} />}
      <dl className="space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="rounded-xl border border-neutral-200 bg-white overflow-hidden transition-shadow hover:shadow-[var(--shadow-card)]"
            >
              <dt>
                <button
                  className={cn(
                    "flex items-center justify-between w-full px-5 py-4 text-left gap-4",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset",
                  )}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-question-${index}`}
                >
                  <span className="font-semibold text-sm lg:text-base text-neutral-900 leading-snug">
                    {faq.question}
                  </span>
                  <span className="shrink-0 w-6 h-6 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-500">
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </span>
                </button>
              </dt>
              <dd
                id={`faq-answer-${index}`}
                role="region"
                aria-labelledby={`faq-question-${index}`}
                className={cn(
                  "overflow-hidden transition-all duration-300",
                  isOpen ? "max-h-96" : "max-h-0",
                )}
              >
                <p className="px-5 pb-5 text-sm text-neutral-600 leading-relaxed">
                  {faq.answer}
                </p>
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
