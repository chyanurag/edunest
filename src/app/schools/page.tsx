import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getSchools, getFilterOptions, getStateSummaries, getSchoolsBySlugs } from "@/lib/data";
import { SchoolCard } from "@/components/SchoolCard";
import { CompareTable } from "@/components/CompareTable";
import { CompareButton } from "@/components/CompareButton";
import { formatMoney } from "@/lib/format";
import { FilterPanel, SortBar, Pagination } from "@/components/ListingControls";
import { Faq } from "@/components/Faq";
import { absoluteUrl } from "@/lib/site";

const baseMetadata: Metadata = {
  title: "All Boarding Schools in India — Compare Fees, Boards & Ratings",
  description:
    "Browse and compare boarding schools across India. Filter CBSE, ICSE, IB, and Cambridge residential schools by state, annual fees in ₹, rating, boarding style, and scholarships.",
  alternates: { canonical: "/schools" },
  openGraph: {
    title: "All Boarding Schools in India — Compare Fees, Boards & Ratings | EduNest",
    description:
      "Filter and compare CBSE, ICSE, IB, and Cambridge boarding schools across India by state, tuition, hostel fees, rating, and scholarships.",
    url: absoluteUrl("/schools"),
    type: "website",
  },
};

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const params = new URLSearchParams();
  Object.entries(sp).forEach(([k, v]) => {
    if (typeof v === "string" && v) params.set(k, v);
  });
  const hasFacets = Array.from(params.keys()).some((k) => !["page", "view"].includes(k));
  const pageNum = Number(params.get("page") || "1");
  const canonicalUrl = pageNum > 1 ? `/schools?page=${pageNum}` : "/schools";
  return {
    ...baseMetadata,
    title: pageNum > 1 ? `All Boarding Schools in India — Page ${pageNum}` : (baseMetadata.title as string),
    alternates: { canonical: canonicalUrl },
    robots: hasFacets
      ? { index: false, follow: true, googleBot: { index: false, follow: true } }
      : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  };
}

const listingFaqs = [
  {
    question: "How do I compare boarding school fees in India?",
    answer:
      "Look at both tuition fees and hostel/boarding charges on each school's listing, and add them together for the total yearly cost. Also note the registration/application fee and whether scholarships or sibling discounts are available. Use the 'Annual budget' filter to show only schools under ₹5 lakh, between ₹5–10 lakh, or above ₹10 lakh per year.",
  },
  {
    question: "Can I filter boarding schools by CBSE or ICSE?",
    answer:
      "Yes. Use the 'Curriculum / Board' dropdown on the left to filter for CBSE, ICSE (CISCE), IB, Cambridge IGCSE, or State Board residential schools. You can combine this with state, city keyword, budget, and rating filters.",
  },
  {
    question: "What does board pass rate and Class 12 average mean?",
    answer:
      "The board pass rate is the percentage of students who pass their Class 12 board examinations, while Class 12 board average is the school's mean marks percentage. Together with the student-teacher ratio and parent rating, these metrics give a balanced picture of academic quality.",
  },
];

export default async function SchoolsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const get = (key: string) => {
    const v = sp[key];
    return Array.isArray(v) ? v[0] : v;
  };

  const pageNum = Math.max(1, Number(get("page") || "1") || 1);
  const params = {
    q: get("q"),
    state: get("state"),
    region: get("region"),
    type: get("type"),
    board: get("board"),
    boarding: get("boarding"),
    tuition: get("tuition"),
    minRating: get("minRating"),
    minTuition: get("minTuition"),
    maxTuition: get("maxTuition"),
    financialAid: get("financialAid"),
    sort: get("sort") || "featured",
    page: pageNum,
    pageSize: 12,
  };

  const viewMode = get("view") === "list" ? "list" : "grid";
  const compareParam = get("compare") || "";
  const compareSlugs = compareParam.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 3);

  const [results, filters, stateSummaries, compareSchools] = await Promise.all([
    getSchools(params),
    getFilterOptions(),
    getStateSummaries(),
    compareSlugs.length ? getSchoolsBySlugs(compareSlugs) : Promise.resolve([]),
  ]);

  const orderedCompare = compareSlugs
    .map((slug) => compareSchools.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const buildHrefWithCompare = (nextSlugs: string[]) => {
    const p = new URLSearchParams();
    Object.entries(sp).forEach(([k, v]) => {
      const val = Array.isArray(v) ? v[0] : v;
      if (val && k !== "compare") p.set(k, val);
    });
    if (nextSlugs.length) p.set("compare", nextSlugs.join(","));
    const qs = p.toString();
    return `/schools${qs ? `?${qs}` : ""}`;
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Boarding schools in India directory",
    numberOfItems: results.total,
    itemListElement: results.schools.map((s, idx) => ({
      "@type": "ListItem",
      position: (results.page - 1) * results.pageSize + idx + 1,
      url: absoluteUrl(`/schools/${s.slug}`),
      name: s.name,
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Boarding Schools in India", item: absoluteUrl("/schools") },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "en-IN",
    mainEntity: listingFaqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="bg-[#f3f0e8] border-b border-[#e6e1d8]">
        <div className="container-shell py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="text-sm text-[#6b7c6f] mb-5 flex items-center gap-2">
            <Link href="/" className="hover:text-[#1f5c3a]">Home</Link>
            <span>&rsaquo;</span>
            <span className="text-[#3f4d43] font-medium">Boarding Schools in India</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold text-[#1a2e20] tracking-tight">
            Boarding Schools in India
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-[#5f6f64] leading-8">
            Explore {filters.stats.total} residential schools across {filters.stats.states} Indian states. Filter by CBSE, ICSE, IB, or Cambridge board, annual fees in ₹, location, rating, and scholarships &mdash; then compare detailed profiles side by side.
          </p>
          <div className="mt-6">
            <Link href="/counselling" className="btn-primary">Talk to a Counsellor for Free Shortlist</Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/schools?board=CBSE" className="badge bg-white hover:bg-[#e8f3ec] !py-2 !px-4">CBSE schools</Link>
            <Link href="/schools?board=ICSE%20(CISCE)" className="badge bg-white hover:bg-[#e8f3ec] !py-2 !px-4">ICSE schools</Link>
            <Link href="/schools?board=IB" className="badge bg-white hover:bg-[#e8f3ec] !py-2 !px-4">IB schools</Link>
            <Link href="/schools?state=Uttarakhand" className="badge bg-white hover:bg-[#e8f3ec] !py-2 !px-4">Uttarakhand</Link>
            <Link href="/schools?tuition=Value" className="badge bg-white hover:bg-[#e8f3ec] !py-2 !px-4">Under ₹5 lakh</Link>
            <Link href="/schools?financialAid=true" className="badge bg-white hover:bg-[#e8f3ec] !py-2 !px-4">Scholarships available</Link>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-[#fbfaf7]">
        <div className="container-shell grid lg:grid-cols-[310px_1fr] gap-8 items-start">
          <Suspense fallback={<div className="card p-6 h-96" />}>
            <FilterPanel
              states={filters.states}
              regions={filters.regions}
              types={filters.types}
              boards={filters.boards}
              boardingTypes={filters.boardingTypes}
              total={results.total}
            />
          </Suspense>

          <div>
            <Suspense fallback={<div className="h-16 bg-white rounded-2xl mb-8" />}>
              <SortBar total={results.total} currentSort={params.sort || "featured"} />
            </Suspense>

            {orderedCompare.length > 0 && (
              <CompareTable
                schools={orderedCompare}
                hrefForRemove={(slug) => buildHrefWithCompare(compareSlugs.filter((s) => s !== slug))}
                clearHref={buildHrefWithCompare([])}
              />
            )}

            {compareSlugs.length > 0 && compareSlugs.length < 3 && (
              <div className="mb-6 px-4 py-3 rounded-xl bg-[#eef6f0] border border-[#cde5d5] text-sm text-[#1f5c3a]">
                Tip: Add up to {3 - compareSlugs.length} more school{3 - compareSlugs.length > 1 ? "s" : ""} using the &ldquo;+ Compare&rdquo; button on any school card for side-by-side comparison.
              </div>
            )}

            <div className="sr-only" aria-live="polite">
              Showing {results.schools.length} of {results.total} boarding schools in India, page {results.page} of {results.totalPages}.
            </div>

            {results.schools.length === 0 ? (
              <div className="card p-12 text-center">
                <h2 className="text-2xl font-bold text-[#1a2e20]">No schools matched your filters</h2>
                <p className="mt-3 text-[#6b7c6f]">
                  Try removing a filter or searching for a broader term to see more options.
                </p>
                <Link href="/schools" className="btn-primary mt-6">Reset all filters</Link>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {results.schools.map((school) => (
                  <SchoolCard key={school.id} school={school} />
                ))}
              </div>
            ) : (
              <div className="card bg-white overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm min-w-[940px]">
                    <caption className="sr-only">Boarding schools in India comparison table</caption>
                    <thead className="bg-[#f3f0e8] text-left">
                      <tr>
                        <th className="px-4 py-3 font-semibold text-[#3f4d43]">School</th>
                        <th className="px-4 py-3 font-semibold text-[#3f4d43]">Location</th>
                        <th className="px-4 py-3 font-semibold text-[#3f4d43]">Board</th>
                        <th className="px-4 py-3 font-semibold text-[#3f4d43]">Classes</th>
                        <th className="px-4 py-3 font-semibold text-[#3f4d43]">Total fees</th>
                        <th className="px-4 py-3 font-semibold text-[#3f4d43]">Rating</th>
                        <th className="px-4 py-3 font-semibold text-[#3f4d43]">Compare</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eeeae1]">
                      {results.schools.map((s) => (
                        <tr key={s.id} className="hover:bg-[#fbfaf7]">
                          <td className="px-4 py-4 font-semibold text-[#1a2e20]">
                            <Link href={`/schools/${s.slug}`} className="hover:text-[#1f5c3a] hover:underline">{s.name}</Link>
                            <div className="text-xs text-[#6b7c6f] font-normal mt-0.5">{s.school_type} • {s.boarding_type}</div>
                          </td>
                          <td className="px-4 py-4 text-[#4a5a4e]">{s.city}, {s.state}</td>
                          <td className="px-4 py-4 text-[#4a5a4e]">{s.board}</td>
                          <td className="px-4 py-4 text-[#4a5a4e]">{s.grade_range}</td>
                          <td className="px-4 py-4 font-semibold text-[#1f5c3a]">{formatMoney(s.tuition_yearly + s.boarding_fee_yearly)}</td>
                          <td className="px-4 py-4 text-[#8a6518] font-semibold">&#9733; {Number(s.rating).toFixed(1)}</td>
                          <td className="px-4 py-4">
                            <Suspense fallback={null}>
                              <CompareButton slug={s.slug} compact />
                            </Suspense>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <Suspense fallback={null}>
              <Pagination page={results.page} totalPages={results.totalPages} />
            </Suspense>

            <div className="mt-16 card p-8 bg-white">
              <h2 className="text-xl font-bold text-[#1a2e20] mb-2">Browse boarding schools by state in India</h2>
              <p className="text-sm text-[#6b7c6f] mb-6">Jump directly to residential schools in your preferred state.</p>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                {stateSummaries.map((s) => (
                  <Link
                    key={s.state}
                    href={`/schools?state=${encodeURIComponent(s.state)}`}
                    className="flex items-center justify-between px-4 py-3 rounded-lg bg-[#fbfaf7] border border-[#eeeae1] hover:border-[#1f5c3a] text-sm"
                  >
                    <span className="font-medium text-[#2f3f35]">{s.state}</span>
                    <span className="text-[#1f5c3a] font-semibold">{s.count}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f3f0e8]">
        <div className="container-shell grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1a2e20] mb-4">How to use our India boarding school directory</h2>
            <div className="space-y-4 text-[#4a5a4e] leading-8">
              <p>
                Start with the curriculum your child will follow (CBSE for national entrance exams, ICSE for breadth, IB/Cambridge for global pathways) and your annual fee budget. Then narrow by state — Uttarakhand and Himachal Pradesh for hill-station schools, Maharashtra or Karnataka for metro-accessible campuses, or Tamil Nadu for South Indian residential options.
              </p>
              <p>
                Click <strong>View details</strong> on any profile to see hostel facilities, food, prep timings, Class 12 board averages, scholarships, and direct admissions phone numbers, and use the interactive cost estimator to see how aid affects your budget.
              </p>
            </div>
          </div>
          <Faq items={listingFaqs} title="Comparing Indian boarding schools" />
        </div>
      </section>
    </main>
  );
}
