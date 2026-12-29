import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSchools, getFilterOptions, getStateSummaries } from "@/lib/data";
import { SchoolCard } from "@/components/SchoolCard";
import { Faq } from "@/components/Faq";
import { absoluteUrl } from "@/lib/site";
import { stateToSlug, slugToStateParam } from "@/lib/seo-routes";
import { formatMoneyCompact } from "@/lib/format";
import { CounsellorLeadForm } from "@/components/CounsellorLeadForm";

export async function generateStaticParams() {
  try {
    const { states } = await getFilterOptions();
    return states.map((s) => ({ slug: stateToSlug(s.state) }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { states } = await getFilterOptions();
  const state = slugToStateParam(slug, states.map((s) => s.state));
  if (!state) return { title: "State not found" };
  return {
    title: `Best Boarding Schools in ${state} — Fees, Rankings & Admissions`,
    description: `Explore top boarding schools in ${state}, India. Compare CBSE, ICSE, IB & Cambridge residential schools by annual fees in ₹, ratings, hostel facilities and admissions guidance.`,
    alternates: { canonical: `/states/${stateToSlug(state)}` },
    openGraph: {
      title: `Boarding Schools in ${state} | EduNest`,
      description: `Compare ${state} boarding schools by fees, boards, hostel facilities and ratings.`,
      url: absoluteUrl(`/states/${stateToSlug(state)}`),
      type: "website",
    },
  };
}

export default async function StateLandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { states } = await getFilterOptions();
  const state = slugToStateParam(slug, states.map((s) => s.state));
  if (!state) notFound();

  const [results, summaries] = await Promise.all([
    getSchools({ state, pageSize: 24, sort: "featured" }),
    getStateSummaries(),
  ]);
  const summary = summaries.find((s) => s.state === state);
  const boardsPresent = Array.from(new Set(results.schools.map((s) => s.board)));
  const minTotal = results.schools.length ? Math.min(...results.schools.map((s) => s.tuition_yearly + s.boarding_fee_yearly)) : 0;
  const maxTotal = results.schools.length ? Math.max(...results.schools.map((s) => s.tuition_yearly + s.boarding_fee_yearly)) : 0;

  const faqs = [
    {
      question: `How many boarding schools are there in ${state} on EduNest?`,
      answer: `EduNest lists ${summary?.count || results.total} residential schools in ${state} across our directory. You can compare their fees, curriculum, and hostel facilities above.`,
    },
    {
      question: `What is the annual fee range for boarding schools in ${state}?`,
      answer: results.schools.length ? `On the profiles currently listed for ${state}, estimated total annual fees (tuition plus hostel) range from ${formatMoneyCompact(minTotal)} to ${formatMoneyCompact(maxTotal)} depending on board, campus size, and infrastructure.` : `Fees vary by school board and infrastructure.`,
    },
    {
      question: `Which boards are available in ${state} boarding schools?`,
      answer: boardsPresent.length ? `Boarding schools in ${state} listed here offer curricula including ${boardsPresent.join(", ")}.` : `Curriculum options vary by school.`,
    },
  ];

  const url = absoluteUrl(`/states/${stateToSlug(state)}`);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `Boarding Schools in ${state}`,
      url,
      inLanguage: "en-IN",
      about: { "@type": "AdministrativeArea", name: state },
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
        { "@type": "ListItem", position: 3, name: `Boarding Schools in ${state}`, item: url },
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
            <span className="text-[#3f4d43] font-medium">{state}</span>
          </nav>
          <span className="section-kicker">State directory</span>
          <h1 className="text-4xl md:text-5xl font-bold text-[#1a2e20] mt-4 tracking-tight">Best Boarding Schools in {state}</h1>
          <p className="mt-4 text-lg text-[#5f6f64] leading-8 max-w-3xl">
            Explore residential schools across {state}, {summary?.region || "India"}. Compare annual fees, curriculum boards, student-teacher ratios, hostel facilities and parent ratings in one place.
          </p>
          {minTotal > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="badge bg-white !py-2 !px-4">{results.total} schools listed</span>
              <span className="badge bg-white !py-2 !px-4">Annual total fees: {formatMoneyCompact(minTotal)} – {formatMoneyCompact(maxTotal)}</span>
              {summary?.avg_rating && <span className="badge bg-white !py-2 !px-4">Avg rating ★ {summary.avg_rating}</span>}
            </div>
          )}
        </div>
      </section>

      <section className="py-14 bg-[#fbfaf7]">
        <div className="container-shell grid lg:grid-cols-[1fr_360px] gap-10 items-start">
          <div>
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {results.schools.map((s) => <SchoolCard key={s.id} school={s} />)}
            </div>
            <div className="mt-8">
              <Link href={`/schools?state=${encodeURIComponent(state)}`} className="btn-secondary">Filter schools in {state} &rarr;</Link>
            </div>

            <div className="mt-14">
              <Faq items={faqs} title={`Boarding schools in ${state} — FAQs`} />
            </div>

            <div className="mt-12">
              <h3 className="font-bold text-lg text-[#1a2e20] mb-4">Other popular states</h3>
              <div className="flex flex-wrap gap-3">
                {summaries.filter((s) => s.state !== state).slice(0, 8).map((s) => (
                  <Link key={s.state} href={`/states/${stateToSlug(s.state)}`} className="badge bg-white hover:bg-[#e8f3ec] !py-2 !px-4">{s.state}</Link>
                ))}
              </div>
            </div>
          </div>

          <aside className="card p-6 bg-white lg:sticky lg:top-36">
            <CounsellorLeadForm compact title={`Looking in ${state}?`} subtitle="Get a free shortlist of boarding schools matched to your budget and child's class." sourcePage={`/states/${slug}`} />
          </aside>
        </div>
      </section>
    </main>
  );
}
