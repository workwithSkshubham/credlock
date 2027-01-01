import { Plus } from "lucide-react";
import { faqs } from "@/data/landing";

export function Faq() {
  return (
    <section id="faq" data-tone="paper" className="shell section-space grid gap-12 lg:grid-cols-12 lg:gap-8">
      <h2 className="type-section lg:col-span-5">Questions</h2>
      <div className="border-b border-hairline lg:col-span-7">
        {faqs.map((faq) => (
          <details key={faq.question} className="group border-t border-hairline">
            <summary className="type-title flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display font-semibold [&::-webkit-details-marker]:hidden">
              {faq.question}
              <Plus
                aria-hidden="true"
                className="size-6 shrink-0 transition-transform duration-(--duration-hover) group-open:rotate-45"
              />
            </summary>
            <p className="max-w-[56ch] pb-8 text-base text-muted">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
