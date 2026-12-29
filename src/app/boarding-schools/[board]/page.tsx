import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSchools } from "@/lib/data";
import { SchoolCard } from "@/components/SchoolCard";
import { Faq } from "@/components/Faq";
import { absoluteUrl } from "@/lib/site";
import { boardRoutes, getBoardRoute } from "@/lib/seo-routes";
import { CounsellorLeadForm } from "@/components/CounsellorLeadForm";

export async function generateStaticParams() {
  return boardRoutes.map((b) => ({ board: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ board: string }> }): Promise<Metadata> {
  const { board: slug } = await params;
  const config = getBoardRoute(slug);
  if (!config) return { title: "Board not found" };
  return {
    title: `Best ${config.title} in India — Fees, Rankings & Admissions`,
    description: `Compare top ${config.board} boarding schools in India. Explore annual fees in ₹, hostel facilities, board results, and admissions guidance. ${config.tagline}.`,
    alternates: { canonical: `/boarding-schools/${config.slug}` },
    openGraph: {
      title: `Best ${config.title} in India | EduNest`,
      description: config.intro,
      url: absoluteUrl(`/boarding-schools/${config.slug}`),
      type: "website",
    },
  };
}

export default async function BoardLandingPage({ params }: { params: Promise<{ board: string }> }) {
  const { board: slug } = await params;
  const config = getBoardRoute(slug);
  if (!config) notFound();

  const results = await getSchools({ board: config.board, pageSize: 24, sort: "featured" });
  const faqs = [
    {
      question: `How many ${config.board} boarding schools are listed on EduNest?`,
      answer: `EduNest currently lists ${results.total} ${config.board} boarding schools across India in this category. Use the filters to narrow down by state, fees, or school type.`,
    },
    {
      question: `What are the benefits of choosing a ${config.board} boarding school?`,
      answer: `${config.tagline}. Key strengths include ${config.strengths.join(", ").toLowerCase()}.`,
    },
    {
      question: "How can I compare fees of these schools?",
      answer: "Every school card shows total annual fees (tuition plus hostel charges). Open any school profile for a full fee table and interactive scholarship estimator, or talk to an EduNest counsellor for a budget-matched shortlist.",
    },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `Best ${config.title} in India`,
      description: config.intro,
      url: absoluteUrl(`/boarding-schools/${config.slug}`),
      inLanguage: "en-IN",
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: results.total,
        itemListElement: results.schools.map((s, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          url: absoluteUrl(`/schools/${s.slug}`),
          name: s.name,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Boarding Schools in India", item: absoluteUrl("/schools") },
        { "@type": "ListItem", position: 3, name: `${config.board} Boarding Schools`, item: absoluteUrl(`/boarding-schools/${config.slug}`) },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
    },
  ];

  return (
    <main>
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
      <section className="bg-[#f3f0e8] border-b border-[#e6e1d8]">
        <div className="container-shell py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="text-sm text-[#6b7c6f] mb-5 flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-[#1f5c3a]">Home</Link><span>›</span>
            <Link href="/schools" className="hover:text-[#1f5c3a]">Boarding Schools</Link><span>›</span>
            <span className="text-[#3f4d43] font-medium">{config.board} Boarding Schools</span>
          </nav>
          <span className="section-kicker">Curriculum guide</span>
          <h1 className="text-4xl md:text-5xl font-bold text-[#1a2e20] mt-4 tracking-tight">Best {config.title} in India</h1>
          <p className="mt-4 text-lg text-[#5f6f64] leading-8 max-w-3xl">{config.intro}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {config.strengths.map((s) => <span key={s} className="badge bg-white !py-2 !px-4">{s}</span>)}
          </div>
          <div className="mt-8 flex flex-wrap gap-3 items-center">
            <Link href={`/schools?board=${encodeURIComponent(config.board)}`} className="btn-secondary">Open in filter view ({results.total})</Link>
            <Link href="/counselling" className="btn-primary">Talk to a Counsellor</Link>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#fbfaf7]">
        <div className="container-shell grid lg:grid-cols-[1fr_360px] gap-10 items-start">
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1a2e20]">{config.board} Residential Schools</h2>
              <span className="badge badge-green">{results.total} schools</span>
            </div>
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {results.schools.map((s) => <SchoolCard key={s.id} school={s} />)}
            </div>

            <div className="mt-14">
              <Faq items={faqs} title={`FAQs about ${config.board} boarding schools`} />
            </div>

            <div className="mt-12">
              <h3 className="font-bold text-lg text-[#1a2e20] mb-4">Explore other curricula</h3>
              <div className="flex flex-wrap gap-3">
                {boardRoutes.filter((b) => b.slug !== config.slug).map((b) => (
                  <Link key={b.slug} href={`/boarding-schools/${b.slug}`} className="badge bg-white hover:bg-[#e8f3ec] !py-2 !px-4">{b.board}</Link>
                ))}
              </div>
            </div>
          </div>

          <aside className="card p-6 bg-white lg:sticky lg:top-36">
            <CounsellorLeadForm compact title={`Need a ${config.board} shortlist?`} subtitle="Tell us your budget and preferred states. Get a free personalised shortlist from an EduNest counsellor." />
          </aside>
        </div>
      </section>
    </main>
  );
}
