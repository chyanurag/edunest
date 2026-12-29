import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getSchoolBySlug, getRelatedSchools, getAllSchoolSlugs, getStateAverages } from "@/lib/data";
import { SchoolCard, Stars } from "@/components/SchoolCard";
import { Faq, FaqItem } from "@/components/Faq";
import { TuitionCalculator } from "@/components/TuitionCalculator";
import { CounsellorDialog } from "@/components/CounsellorDialog";
import { absoluteUrl } from "@/lib/site";
import { formatMoney, formatMoneyCompact } from "@/lib/format";

export async function generateStaticParams() {
  try {
    const slugs = await getAllSchoolSlugs();
    return slugs.map((s) => ({ slug: s.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const school = await getSchoolBySlug(slug);
  if (!school) {
    return { title: "School not found" };
  }
  return {
    title: school.meta_title,
    description: school.meta_description,
    keywords: [
      `${school.name} fees`,
      `${school.name} admission`,
      `${school.name} reviews`,
      `boarding school in ${school.city} ${school.state}`,
      `${school.board} boarding school in india`,
      `${school.school_type.toLowerCase()} residential school`,
    ],
    alternates: { canonical: `/schools/${school.slug}` },
    openGraph: {
      title: `${school.meta_title} | EduNest`,
      description: school.meta_description,
      url: absoluteUrl(`/schools/${school.slug}`),
      type: "article",
      locale: "en_IN",
      images: [{ url: school.image_url, width: 1400, height: 933, alt: `${school.name} campus in ${school.city}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${school.name} — Fees, Reviews & Admission`,
      description: school.meta_description,
      images: [school.image_url],
    },
  };
}

export default async function SchoolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const school = await getSchoolBySlug(slug);
  if (!school) notFound();

  const [related, stateAverages] = await Promise.all([
    getRelatedSchools(school, 3),
    getStateAverages(school.state),
  ]);
  const totalAnnualCost = school.tuition_yearly + school.boarding_fee_yearly;

  const schoolFaqs: FaqItem[] = [
    {
      question: `What are the annual fees at ${school.name}?`,
      answer: `The yearly tuition fee at ${school.name} is ${formatMoney(school.tuition_yearly)} (${formatMoneyCompact(school.tuition_yearly)}), and hostel/boarding charges are ${formatMoney(school.boarding_fee_yearly)} per year, making the estimated total annual cost ${formatMoney(totalAnnualCost)} (${formatMoneyCompact(totalAnnualCost)}). The one-time application/registration fee is ${formatMoney(school.application_fee)}. ${
        school.financial_aid_available
          ? `Scholarships or financial aid are available, with roughly ${school.financial_aid_percent}% of students receiving assistance. You can request exact scholarship eligibility and fee breakup through EduNest counselling.`
          : "Fee schedules and sibling concessions can change by session. Request the latest official fee sheet through EduNest counselling."
      }`,
    },
    {
      question: `Which board and classes does ${school.name} offer?`,
      answer: `${school.name} is affiliated with ${school.board} and admits students in Classes ${school.grade_range.replace("-", " to ")}, typically ages ${school.min_age} to ${school.max_age}. The school has approximately ${school.enrollment} students and a ${school.student_teacher_ratio} student-teacher ratio.`,
    },
    {
      question: `Is ${school.name} a co-ed, boys', or girls' boarding school?`,
      answer:
        school.school_type === "Co-ed"
          ? `Yes, ${school.name} is a co-ed boarding school welcoming both boys and girls. It is located in ${school.city}, ${school.state}, and offers ${school.boarding_type.toLowerCase()}.`
          : `${school.name} is a ${school.school_type.toLowerCase()} residential school in ${school.city}, ${school.state}, offering ${school.boarding_type.toLowerCase()} for Classes ${school.grade_range}.`,
    },
    {
      question: `How can I apply to ${school.name}?`,
      answer: `To apply, request a callback from an EduNest counsellor. We help families confirm seat availability, entrance-test timelines, documents, and the next admission steps. Commonly required documents include the child's birth certificate, Aadhaar/passport (as applicable), transfer certificate, previous report cards, and passport-size photographs. NRI/OCI families should also confirm passport and visa requirements for the specific school.`,
    },
    {
      question: `What hostel facilities and activities are available at ${school.name}?`,
      answer: `Residential students live in supervised dormitory houses with faculty house-parents, dining hall meals, and on-campus support. Facilities include ${school.facilities.slice(0, 5).join(", ")}, among others. Co-curricular activities include sports such as ${school.sports.slice(0, 6).join(", ")} and clubs like ${school.clubs.slice(0, 6).join(", ")}.`,
    },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BoardingSchool",
      "@id": absoluteUrl(`/schools/${school.slug}#school`),
      name: school.name,
      url: absoluteUrl(`/schools/${school.slug}`),
      mainEntityOfPage: absoluteUrl(`/schools/${school.slug}`),
      description: school.short_description,
      image: absoluteUrl(school.image_url),
      foundingDate: String(school.founded_year),
      address: {
        "@type": "PostalAddress",
        streetAddress: school.address.split(", -")[0],
        addressLocality: school.city,
        addressRegion: school.state,
        addressCountry: "IN",
      },
      // Contact details are handled via EduNest counselling lead flow (no direct public contact details).
      numberOfStudents: school.enrollment,
      schoolType: "Private Boarding School",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: Number(school.rating),
        bestRating: 5,
        worstRating: 1,
        reviewCount: school.review_count,
        ratingCount: school.review_count,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Boarding Schools in India", item: absoluteUrl("/schools") },
        { "@type": "ListItem", position: 3, name: school.name, item: absoluteUrl(`/schools/${school.slug}`) },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: "en-IN",
      mainEntity: schoolFaqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: school.meta_title,
      description: school.meta_description,
      url: absoluteUrl(`/schools/${school.slug}`),
      inLanguage: "en-IN",
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "#school-quick-answer"],
      },
    },
  ];

  const lon = school.longitude ?? 78.9629;
  const lat = school.latitude ?? 20.5937;
  const bbox = `${lon - 0.05},${lat - 0.03},${lon + 0.05},${lat + 0.03}`;

  return (
    <main>
      {jsonLd.map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      ))}

      {/* Breadcrumb & Title */}
      <section className="bg-[#f3f0e8] border-b border-[#e6e1d8]">
        <div className="container-shell py-10 md:py-14">
          <nav aria-label="Breadcrumb" className="text-sm text-[#6b7c6f] mb-6 flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-[#1f5c3a]">Home</Link>
            <span>&rsaquo;</span>
            <Link href="/schools" className="hover:text-[#1f5c3a]">Boarding Schools in India</Link>
            <span>&rsaquo;</span>
            <Link href={`/states/${school.state.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="hover:text-[#1f5c3a]">{school.state}</Link>
            <span>&rsaquo;</span>
            <span className="text-[#3f4d43] font-medium">{school.name}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
            <div className="max-w-4xl">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="badge badge-green">{school.board}</span>
                <span className="badge bg-white">{school.school_type === "Co-ed" ? "Co-ed School" : `${school.school_type} School`}</span>
                <span className="badge badge-gold">{school.tuition_tier === "Value" ? "Budget-friendly" : school.tuition_tier}</span>
                {school.featured && <span className="badge bg-white border border-[#d4ab5a]">Featured School</span>}
                <span className="badge bg-white">{school.boarding_type}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-[#1a2e20] tracking-tight leading-tight">{school.name}</h1>
              <p className="mt-3 text-lg text-[#6b7c6f]">Boarding school in {school.city}, {school.state}</p>
              <p className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-[#5f6f64] text-sm">
                <span className="inline-flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1f5c3a" strokeWidth="1.8"><path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.7"/></svg>
                  {school.address}
                </span>
                <span>•</span>
                <span>Classes {school.grade_range} • Ages {school.min_age}&ndash;{school.max_age}</span>
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-[#e6e1d8]">
                  <Stars rating={Number(school.rating)} />
                  <span className="text-sm text-[#6b7c6f]">Based on {school.review_count} reviews</span>
                </div>
                <span className="text-sm font-semibold text-[#1f5c3a]">Higher-studies placement: {school.college_placement_rate}%</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#e6e1d8] p-6 w-full lg:w-80 shrink-0 shadow-sm">
              <div className="text-sm text-[#6b7c6f]">Total annual fees (tuition + hostel)</div>
              <div className="text-3xl font-bold text-[#1a2e20] mt-1">{formatMoney(totalAnnualCost)}</div>
              <div className="text-xs text-[#7a877e] mt-1">{formatMoneyCompact(totalAnnualCost)} per academic year</div>
              <div className="mt-4 space-y-2 text-sm text-[#4a5a4e] border-t border-[#eeeae1] pt-4">
                <div className="flex justify-between"><span>Tuition</span><strong>{formatMoney(school.tuition_yearly)}</strong></div>
                <div className="flex justify-between"><span>Hostel &amp; boarding</span><strong>{formatMoney(school.boarding_fee_yearly)}</strong></div>
                <div className="flex justify-between"><span>Registration fee</span><strong>{formatMoney(school.application_fee)}</strong></div>
              </div>
              <div className="mt-5 space-y-2.5">
                <CounsellorDialog
                  schoolName={school.name}
                  schoolSlug={school.slug}
                  sourcePage={`/schools/${school.slug}`}
                  buttonLabel="Talk to a Counsellor"
                  buttonClassName="btn-primary w-full"
                  buttonId="talk-to-counsellor"
                />
                <Link href={`/counselling?school=${encodeURIComponent(school.slug)}&name=${encodeURIComponent(school.name)}`} className="btn-secondary w-full">Get Free Shortlist</Link>
              </div>
              <p className="mt-3 text-xs text-[#7a877e] leading-5">No direct school contact details shown. EduNest counsellors guide you on admissions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-12 md:py-16 bg-[#fbfaf7]">
        <div className="container-shell grid lg:grid-cols-[1fr_340px] gap-10 items-start">
          <div className="space-y-12">
            <nav aria-label="On this page" className="card bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#6b7c6f] mb-3">On this page</p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[#1f5c3a]">
                <li><a href="#about" className="hover:underline">About</a></li>
                <li><a href="#stats" className="hover:underline">Results &amp; scores</a></li>
                <li><a href="#tuition" className="hover:underline">Fees &amp; aid</a></li>
                <li><a href="#cost-estimator" className="hover:underline">Fee estimator</a></li>
                <li><a href="#academics" className="hover:underline">Curriculum</a></li>
                <li><a href="#campus-life" className="hover:underline">Hostel &amp; activities</a></li>
                <li><a href="#faq-section" className="hover:underline">FAQ</a></li>
              </ul>
            </nav>

            {/* Gallery */}
            <div className="grid gap-4">
              <div className="relative aspect-[16/8] rounded-2xl overflow-hidden bg-[#e9e6df]">
                <Image src={school.gallery[0] || school.image_url} alt={`${school.name} campus building in ${school.city}`} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 800px" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                {school.gallery.slice(1).map((img, i) => (
                  <div key={i} className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#e9e6df]">
                    <Image src={img} alt={`${school.name} campus facilities view ${i + 2}`} fill className="object-cover" sizes="300px" />
                  </div>
                ))}
              </div>
            </div>

            {/* Quick answer */}
            <div id="school-quick-answer" className="card p-7 bg-[#eef6f0] border-[#cde5d5]">
              <h2 className="text-lg font-bold text-[#1f5c3a]">At a glance: {school.name}</h2>
              <p className="mt-3 text-[#2f3f35] leading-8 text-lg">
                {school.short_description} Established in {school.founded_year} on a {school.campus_size_acres}-acre campus in {school.city}, {school.state}, {school.name} is a {school.school_type} residential school following the {school.board} curriculum for Classes {school.grade_range}. Annual fees (tuition plus hostel) are approximately {formatMoneyCompact(totalAnnualCost)}, the student-teacher ratio is {school.student_teacher_ratio}, the board pass rate is {school.graduation_rate}%, and it holds a {Number(school.rating).toFixed(1)}/5 parent rating.
              </p>
            </div>

            {/* About */}
            <article id="about" className="card p-8 bg-white">
              <h2 className="text-2xl font-bold text-[#1a2e20] mb-5">About {school.name}</h2>
              <div className="prose">
                {school.description.split("\n\n").map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { label: "Established", value: String(school.founded_year) },
                  { label: "Campus area", value: `${school.campus_size_acres} acres` },
                  { label: "Affiliated board", value: school.board },
                  { label: "Management / trust", value: school.religious_affiliation },
                  { label: "Uniform policy", value: school.uniform_required ? "Uniform required" : "House dress code" },
                  { label: "NRI / international students", value: `${school.international_students_percent}%` },
                  { label: "Acceptance rate", value: `${school.acceptance_rate}%` },
                  { label: "Medium of instruction", value: "English" },
                  { label: "Country", value: school.country },
                ].map((f) => (
                  <div key={f.label} className="p-4 rounded-xl bg-[#fbfaf7] border border-[#eeeae1]">
                    <div className="text-xs text-[#6b7c6f] uppercase tracking-wide font-semibold">{f.label}</div>
                    <div className="mt-1 font-bold text-[#1a2e20]">{f.value}</div>
                  </div>
                ))}
              </div>
            </article>

            {/* Key metrics */}
            <section id="stats" className="card p-8 bg-white">
              <h2 className="text-2xl font-bold text-[#1a2e20] mb-6">Board results &amp; student outcomes</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  { label: "Board pass rate", value: `${school.graduation_rate}%`, note: "Class 12 pass percentage" },
                  { label: "Class 12 average", value: school.board_average ? `${school.board_average}%` : "N/A", note: "Average board score" },
                  { label: "Higher studies", value: `${school.college_placement_rate}%`, note: "College/university placement" },
                  { label: "Parent satisfaction", value: `${school.parent_satisfaction}%`, note: "Would recommend school" },
                ].map((m) => (
                  <div key={m.label} className="rounded-xl border border-[#eeeae1] p-5 text-center bg-[#fbfaf7]">
                    <div className="text-3xl font-bold text-[#1f5c3a]">{m.value}</div>
                    <div className="mt-1 font-semibold text-[#2f3f35] text-sm">{m.label}</div>
                    <div className="mt-1 text-xs text-[#7a877e]">{m.note}</div>
                  </div>
                ))}
              </div>

              <h3 className="mt-8 mb-4 text-lg font-bold text-[#1a2e20]">Experience &amp; safety scores</h3>
              <div className="space-y-4">
                {[
                  { label: "Overall parent rating", value: Number(school.rating) * 20, text: `${Number(school.rating).toFixed(1)} / 5` },
                  { label: "Parent satisfaction", value: school.parent_satisfaction, text: `${school.parent_satisfaction}%` },
                  { label: "Campus & hostel safety score", value: school.safety_score, text: `${school.safety_score}/100` },
                  { label: "Higher studies placement", value: school.college_placement_rate, text: `${school.college_placement_rate}%` },
                ].map((bar) => (
                  <div key={bar.label}>
                    <div className="flex justify-between text-sm font-medium text-[#3f4d43] mb-1.5">
                      <span>{bar.label}</span>
                      <span>{bar.text}</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-[#f0ede6] overflow-hidden">
                      <div className="h-full rounded-full bg-[#1f5c3a]" style={{ width: `${Math.min(100, bar.value)}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Tuition & Financial Aid */}
            <section id="tuition" className="card p-8 bg-white">
              <h2 className="text-2xl font-bold text-[#1a2e20] mb-5">Fees structure &amp; scholarships (₹ INR)</h2>
              <div className="overflow-hidden rounded-xl border border-[#e6e1d8]">
                <table className="w-full text-sm">
                  <caption className="sr-only">Annual fee structure for {school.name}</caption>
                  <thead className="bg-[#f3f0e8] text-left text-[#3f4d43]">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Fee component</th>
                      <th className="px-5 py-3 font-semibold text-right">Amount (INR)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eeeae1]">
                    <tr><td className="px-5 py-3.5">Annual tuition fee</td><td className="px-5 py-3.5 text-right font-semibold">{formatMoney(school.tuition_yearly)}</td></tr>
                    <tr><td className="px-5 py-3.5">Hostel &amp; boarding charges (room, food, supervision)</td><td className="px-5 py-3.5 text-right font-semibold">{formatMoney(school.boarding_fee_yearly)}</td></tr>
                    <tr className="bg-[#f8f7f3] font-bold text-[#1a2e20]"><td className="px-5 py-4">Estimated total yearly fees</td><td className="px-5 py-4 text-right text-lg text-[#1f5c3a]">{formatMoney(totalAnnualCost)}</td></tr>
                    <tr><td className="px-5 py-3.5">Application / registration fee (one-time)</td><td className="px-5 py-3.5 text-right font-semibold">{formatMoney(school.application_fee)}</td></tr>
                    <tr><td className="px-5 py-3.5">Scholarships / financial aid</td><td className="px-5 py-3.5 text-right font-semibold">{school.financial_aid_available ? "Available" : "Contact admissions"}</td></tr>
                    {school.financial_aid_available && (
                      <tr><td className="px-5 py-3.5">Students receiving fee assistance</td><td className="px-5 py-3.5 text-right font-semibold">~{school.financial_aid_percent}%</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-sm text-[#6b7c6f] leading-7">
                Figures above include tuition and standard hostel/boarding. Families should also budget for books, stationery, uniforms, medical insurance, and travel home for vacations. {school.financial_aid_available ? "Contact admissions for scholarship eligibility and sibling discount policies." : ""}
              </p>
            </section>

            {stateAverages && (
              <section className="card p-8 bg-white">
                <h2 className="text-2xl font-bold text-[#1a2e20] mb-3">How {school.name} compares in {school.state}</h2>
                <p className="text-sm text-[#6b7c6f] mb-6">Benchmarked against the {stateAverages.count} boarding schools listed in {school.state}.</p>
                <div className="grid sm:grid-cols-3 gap-5">
                  <div className="p-5 rounded-xl bg-[#fbfaf7] border border-[#eeeae1]">
                    <div className="text-xs uppercase font-semibold text-[#6b7c6f]">Annual tuition</div>
                    <div className="mt-2 text-lg font-bold text-[#1a2e20]">{formatMoneyCompact(school.tuition_yearly)}</div>
                    <div className="text-xs text-[#6b7c6f] mt-1">State avg: {formatMoneyCompact(Number(stateAverages.avg_tuition))}</div>
                  </div>
                  <div className="p-5 rounded-xl bg-[#fbfaf7] border border-[#eeeae1]">
                    <div className="text-xs uppercase font-semibold text-[#6b7c6f]">Parent rating</div>
                    <div className="mt-2 text-lg font-bold text-[#1f5c3a]">{Number(school.rating).toFixed(1)} / 5</div>
                    <div className="text-xs text-[#6b7c6f] mt-1">State avg: {Number(stateAverages.avg_rating).toFixed(1)} / 5</div>
                  </div>
                  <div className="p-5 rounded-xl bg-[#fbfaf7] border border-[#eeeae1]">
                    <div className="text-xs uppercase font-semibold text-[#6b7c6f]">Student enrollment</div>
                    <div className="mt-2 text-lg font-bold text-[#1a2e20]">{school.enrollment}</div>
                    <div className="text-xs text-[#6b7c6f] mt-1">State avg: {Number(stateAverages.avg_enrollment).toLocaleString("en-IN")}</div>
                  </div>
                </div>
                <div className="mt-5">
                  <Link href={`/schools?state=${encodeURIComponent(school.state)}&sort=tuition_low`} className="text-sm font-semibold text-[#1f5c3a] hover:underline">
                    Compare all {school.state} boarding schools &rarr;
                  </Link>
                </div>
              </section>
            )}

            <div id="cost-estimator">
              <TuitionCalculator
                tuition={school.tuition_yearly}
                boardingFee={school.boarding_fee_yearly}
                aidAvailable={school.financial_aid_available}
                avgAidPercent={school.financial_aid_percent}
              />
            </div>

            {/* Curriculum & Programs */}
            <section id="academics" className="card p-8 bg-white space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-[#1a2e20] mb-3">Curriculum, boards &amp; academic programmes</h2>
                <p className="text-[#4a5a4e] leading-8">
                  {school.name} follows the <strong>{school.board}</strong> curriculum in English medium for Classes {school.grade_range}. With a {school.student_teacher_ratio} student-teacher ratio and {school.ap_courses} elective/honours subject options at senior levels, the school prepares students for both board examinations and competitive entrance tests like JEE, NEET, and CUET.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#1a2e20] mb-3">Academic programmes &amp; coaching</h3>
                <div className="flex flex-wrap gap-2">
                  {school.programs.map((p) => <span key={p} className="badge badge-green">{p}</span>)}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#1a2e20] mb-3">Second &amp; third languages offered</h3>
                <div className="flex flex-wrap gap-2">
                  {school.languages.map((l) => <span key={l} className="badge">{l}</span>)}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#1a2e20] mb-3">Affiliations &amp; memberships</h3>
                <div className="flex flex-wrap gap-2">
                  {school.accreditation.map((a) => <span key={a} className="badge badge-gold">{a}</span>)}
                </div>
              </div>
            </section>

            {/* Campus life */}
            <section id="campus-life" className="card p-8 bg-white space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-[#1a2e20] mb-3">Hostel life, sports &amp; activities</h2>
                <p className="text-[#4a5a4e] leading-8">
                  Residential life at {school.name} offers {school.boarding_type.toLowerCase()} in supervised dormitories with faculty house-parents, fixed prep (study) hours, and nutritious vegetarian and non-vegetarian meals. Weekend outings, house competitions, and festival celebrations keep hostel life engaging and disciplined.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#1a2e20] mb-3">Sports &amp; athletics ({school.sports.length})</h3>
                <div className="flex flex-wrap gap-2">
                  {school.sports.map((s) => <span key={s} className="badge bg-[#f5f3ee]">{s}</span>)}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#1a2e20] mb-3">Clubs &amp; societies ({school.clubs.length})</h3>
                <div className="flex flex-wrap gap-2">
                  {school.clubs.map((c) => <span key={c} className="badge bg-[#f5f3ee]">{c}</span>)}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#1a2e20] mb-3">Campus &amp; hostel facilities</h3>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {school.facilities.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-[#3f4d43] bg-[#fbfaf7] border border-[#eeeae1] rounded-lg px-4 py-3">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1f5c3a" strokeWidth="2.2"><path d="m5 12 4 4 10-9"/></svg>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="card p-8 bg-white">
              <h2 className="text-xl font-bold text-[#1a2e20] mb-4">School highlights</h2>
              <div className="flex flex-wrap gap-2.5">
                {school.tags.map((t) => (
                  <Link key={t} href={`/schools?q=${encodeURIComponent(t)}`} className="badge badge-green hover:bg-[#1f5c3a] hover:text-white transition-colors !py-1.5 !px-3.5">
                    #{t.replace(/[\s()]+/g, "")}
                  </Link>
                ))}
              </div>
            </section>

            <section id="faq-section" className="card p-8 bg-white">
              <Faq items={schoolFaqs} title={`${school.name} — FAQs`} />
            </section>
          </div>

          {/* Sticky sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-36 self-start">
            <div className="card p-6 bg-white">
              <h2 className="text-lg font-bold text-[#1a2e20] mb-4">Admissions guidance</h2>
              <p className="text-sm text-[#5f6f64] leading-7 mb-5">We don&apos;t publish direct school contact details. Talk to an EduNest counsellor for verified admissions steps, fee confirmation, seat availability guidance, and campus-visit planning.</p>
              <div className="space-y-3">
                <CounsellorDialog
                  schoolName={school.name}
                  schoolSlug={school.slug}
                  sourcePage={`/schools/${school.slug}`}
                  buttonLabel="Talk to a Counsellor"
                  buttonClassName="btn-primary w-full"
                />
                <Link href={`/counselling?school=${encodeURIComponent(school.slug)}&name=${encodeURIComponent(school.name)}`} className="btn-secondary w-full">Request Callback</Link>
              </div>
              <div className="mt-5 pt-5 border-t border-[#eeeae1] text-sm">
                <div className="text-[#6b7c6f] text-xs uppercase tracking-wide font-semibold">Campus location</div>
                <p className="text-[#3f4d43] mt-1 leading-6">{school.city}, {school.state}, India</p>
              </div>
            </div>

            <div className="card overflow-hidden bg-white">
              <div className="p-5 border-b border-[#eeeae1]">
                <h2 className="font-bold text-[#1a2e20]">Location &amp; map</h2>
                <p className="text-xs text-[#6b7c6f] mt-1">{school.city}, {school.state}, {school.country}</p>
              </div>
              <div className="aspect-[4/3] w-full bg-[#e9e6df]">
                <iframe
                  title={`Map of ${school.name} in ${school.city}, ${school.state}`}
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik`}
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
              <div className="p-4">
                <a
                  href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=13/${lat}/${lon}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-[#1f5c3a] hover:underline"
                >
                  Open larger map &rarr;
                </a>
              </div>
            </div>

            <div className="card p-6 bg-[#1f5c3a] text-white">
              <h2 className="font-bold text-lg">Interested in {school.name}?</h2>
              <p className="text-white/85 text-sm mt-2 leading-6">
                Get expert help with shortlisting, fee clarification, entrance timelines, and next steps for admission.
              </p>
              <CounsellorDialog
                schoolName={school.name}
                schoolSlug={school.slug}
                sourcePage={`/schools/${school.slug}`}
                buttonLabel="Talk to a Counsellor"
                buttonClassName="mt-4 inline-flex items-center justify-center w-full bg-white text-[#1f5c3a] font-semibold rounded-lg py-3 text-sm hover:bg-[#f3f0e8] transition-colors cursor-pointer"
              />
            </div>
          </aside>
        </div>
      </section>

      {/* Related schools */}
      <section className="py-16 bg-[#f3f0e8] border-t border-[#e6e1d8]">
        <div className="container-shell">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="section-kicker">Keep exploring</span>
              <h2 className="text-2xl md:text-3xl font-bold text-[#1a2e20] mt-3">Similar boarding schools to consider</h2>
            </div>
            <Link href={`/schools?state=${encodeURIComponent(school.state)}`} className="text-[#1f5c3a] font-semibold hover:underline">
              All schools in {school.state} &rarr;
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {related.map((s) => <SchoolCard key={s.id} school={s} />)}
          </div>
        </div>
      </section>
    </main>
  );
}
