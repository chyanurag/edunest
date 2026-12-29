export type FaqItem = { question: string; answer: string };

export function Faq({ items, title = "Frequently asked questions" }: { items: FaqItem[]; title?: string }) {
  return (
    <div>
      <div className="max-w-3xl mb-10">
        <span className="section-kicker">Common questions</span>
        <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e20] mt-4 tracking-tight">{title}</h2>
        <p className="mt-4 text-[#5f6f64] text-lg leading-8">
          Clear answers to the questions families ask most when exploring boarding schools.
        </p>
      </div>
      <div className="grid gap-4 max-w-4xl">
        {items.map((item) => (
          <details key={item.question} className="faq-details card bg-white">
            <summary className="px-6 py-5 flex items-start justify-between gap-6 font-semibold text-[#1f2f24] text-lg">
              <span>{item.question}</span>
              <span className="faq-icon text-[#1f5c3a] text-2xl leading-none mt-0.5 shrink-0">+</span>
            </summary>
            <div className="px-6 pb-6 text-[#5f6f64] leading-8 border-t border-[#efece5] pt-4">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
