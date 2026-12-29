import type { Metadata } from "next";
import Link from "next/link";
import { CounsellorLeadForm } from "@/components/CounsellorLeadForm";
import { Faq } from "@/components/Faq";
import { absoluteUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Talk to a Boarding School Counsellor",
  description:
    "Get free expert guidance to shortlist the best boarding schools in India. Share your child's class, board preference, budget, and location to receive a personalised callback from EduNest counsellors.",
  alternates: { canonical: "/counselling" },
  openGraph: {
    title: "Talk to a Boarding School Counsellor | EduNest",
    description:
      "Free personalised boarding school shortlisting and admissions guidance for Indian and NRI families.",
    url: absoluteUrl("/counselling"),
    type: "website",
  },
};

const faqs = [
  {
    question: "Is EduNest counselling free for parents?",
    answer:
      "Yes. EduNest counselling is free for parents and students. Our counsellors help you shortlist schools, understand fee structures, and plan the admission process based on your preferences.",
  },
  {
    question: "What details should I share for the best shortlist?",
    answer:
      "Share your child's current class, preferred board (CBSE, ICSE, IB, Cambridge, or State Board), preferred city/state, annual budget range, and any specific needs such as JEE/NEET coaching, sports, or girls-only/boys-only schools.",
  },
  {
    question: "Will you share my contact details publicly?",
    answer:
      "No. Your details are used only to contact you for counselling and admissions guidance. EduNest does not publish parent phone numbers or email addresses publicly.",
  },
  {
    question: "Can NRI families use EduNest counselling?",
    answer:
      "Yes. NRI and OCI families can request a callback for guidance on Indian boarding schools, documentation, curriculum choices, and admission timelines.",
  },
];

export default async function CounsellingPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const schoolName = typeof sp.name === "string" ? sp.name : undefined;
  const schoolSlug = typeof sp.school === "string" ? sp.school : undefined;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: "Talk to a Boarding School Counsellor",
      url: absoluteUrl("/counselling"),
      description: metadata.description,
      inLanguage: "en-IN",
      about: { "@type": "Thing", name: "Boarding school admissions counselling in India" },
      publisher: { "@type": "Organization", name: site.name, url: site.url },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Talk to a Counsellor", item: absoluteUrl("/counselling") },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Boarding School Admissions Counselling",
      provider: { "@type": "Organization", name: site.name, url: site.url },
      areaServed: { "@type": "Country", name: "India" },
      serviceType: "Education counselling",
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      url: absoluteUrl("/counselling"),
    },
  ];

  return (
    <main>
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
      <section className="bg-[#f3f0e8] border-b border-[#e6e1d8]">
        <div className="container-shell py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="text-sm text-[#6b7c6f] mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-[#1f5c3a]">Home</Link>
            <span>›</span>
            <span className="text-[#3f4d43] font-medium">Talk to a Counsellor</span>
          </nav>
          <div className="grid lg:grid-cols-[1fr_420px] gap-10 items-start">
            <div>
              <span className="section-kicker">Free admissions guidance</span>
              <h1 className="text-4xl md:text-5xl font-bold text-[#1a2e20] mt-4 tracking-tight leading-tight">Talk to a boarding school counsellor</h1>
              <p className="mt-5 text-lg text-[#5f6f64] leading-8 max-w-2xl">
                Get a personalised shortlist of boarding schools in India based on your child&apos;s class, board, budget, and preferred location. Our counsellors help with fee clarity, admission timelines, and next steps.
              </p>
              <div className="mt-8 grid sm:grid-cols-3 gap-4">
                {[
                  { title: "Personalised shortlist", text: "Schools matched to your board, budget, and location." },
                  { title: "Fee & admission clarity", text: "Understand total costs, scholarships, and documents." },
                  { title: "No public contact spam", text: "Your details are used only for counselling." },
                ].map((c) => (
                  <div key={c.title} className="bg-white border border-[#e6e1d8] rounded-xl p-5">
                    <div className="font-bold text-[#1a2e20]">{c.title}</div>
                    <p className="text-sm text-[#5f6f64] mt-2 leading-6">{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 md:p-7 border border-[#e6e1d8] shadow-sm">
              <CounsellorLeadForm
                schoolName={schoolName}
                schoolSlug={schoolSlug}
                sourcePage="/counselling"
                compact
                title={schoolName ? `Get help with ${schoolName}` : "Request a free callback"}
                subtitle={schoolName ? "Share your details and an EduNest counsellor will guide you on the next admission steps." : "Fill in your details and an EduNest counsellor will contact you."}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#fbfaf7]">
        <div className="container-shell grid md:grid-cols-3 gap-8">
          {[
            { step: "1", title: "Share your requirements", text: "Tell us class, board, budget, city/state, and any must-haves." },
            { step: "2", title: "Get expert shortlisting", text: "A counsellor reviews suitable schools and explains practical trade-offs." },
            { step: "3", title: "Plan admissions confidently", text: "Get guidance on fees, documents, visits, and admission timelines." },
          ].map((s) => (
            <div key={s.step} className="card p-7 bg-white">
              <div className="w-10 h-10 rounded-full bg-[#1f5c3a] text-white flex items-center justify-center font-bold mb-4">{s.step}</div>
              <h2 className="text-xl font-bold text-[#1a2e20]">{s.title}</h2>
              <p className="mt-2 text-[#5f6f64] leading-7">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-white border-t border-[#eeeae1]">
        <div className="container-shell">
          <Faq items={faqs} title="Counselling FAQs" />
        </div>
      </section>
    </main>
  );
}
