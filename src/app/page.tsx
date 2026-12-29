import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { getFeaturedSchools, getFilterOptions, getStateSummaries, getTopRatedSchools } from "@/lib/data";
import { SchoolCard } from "@/components/SchoolCard";
import { Faq } from "@/components/Faq";
import { CounsellorLeadForm } from "@/components/CounsellorLeadForm";
import { site, absoluteUrl } from "@/lib/site";
import { formatMoney, formatMoneyCompact } from "@/lib/format";

export const metadata: Metadata = {
  title: "Best Boarding Schools in India — Fees, Reviews & Admissions",
  description:
    "Compare 100+ boarding schools in India — CBSE, ICSE, IB and Cambridge residential schools. Check annual fees in ₹, hostel facilities, ratings, curriculum, and admission details.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Best Boarding Schools in India — Compare Fees, Boards & Reviews",
    description:
      "Discover and compare CBSE, ICSE, IB, and Cambridge boarding schools across India. Check annual fees, hostel facilities, ratings, and admissions contacts.",
    url: absoluteUrl("/"),
    type: "website",
  },
};

const faqs = [
  {
    question: "What is a boarding school in India?",
    answer:
      "A boarding school in India (also called a residential school) is a school where students both study and live on campus in supervised hostels during the academic year. Indian boarding schools typically follow CBSE, ICSE (CISCE), IB, or Cambridge (CAIE) curricula, and combine classroom learning with evening study hours (prep), sports, cultural activities, and value education. Most admit students from Class 4, 5, 6, or 9 onwards, while a few admit from Class 1.",
  },
  {
    question: "How much does a boarding school cost per year in India?",
    answer:
      "Boarding school fees in India generally range from around ₹2.5 lakh to ₹15 lakh per year for tuition plus hostel/boarding charges, depending on the board, city, infrastructure, and reputation. Elite heritage schools in hill stations can charge above ₹12 lakh annually, while well-regarded CBSE residential schools often charge ₹3 lakh to ₹7 lakh. Budget for additional one-time registration fees, books, uniforms, and pocket money. On EduNest you can compare tuition and hostel fees in rupees side by side.",
  },
  {
    question: "Which board is best for boarding schools: CBSE, ICSE, IB, or Cambridge?",
    answer:
      "There is no single best board — it depends on your child's goals. CBSE is ideal if your child plans to prepare for Indian competitive exams like JEE, NEET, or CUET. ICSE offers a broad, detailed syllabus strong in English. IB and Cambridge IGCSE/International A-Levels suit students aiming for foreign universities or a globally focused curriculum. Use our Curriculum filter on the schools page to compare options in each board.",
  },
  {
    question: "At what age can my child join a boarding school in India?",
    answer:
      "Most Indian boarding schools accept residential students from Classes 4–6 (ages 8–12), with Class 9 being the most common entry point for board and competitive-exam preparation. Some traditional schools admit younger children from Class 1 or age 6. Check each school's listed class and age range before applying to ensure your child is emotionally ready for hostel life.",
  },
  {
    question: "Do boarding schools in India offer scholarships or financial aid?",
    answer:
      "Yes. Many Indian residential schools offer merit scholarships, sports scholarships, sibling discounts, and need-based fee concessions, and a growing number also provide means-cum-merit assistance. You can filter schools on EduNest using the 'Scholarships / financial aid' checkbox and contact admissions directly to learn about eligibility.",
  },
  {
    question: "Can NRI students apply to boarding schools in India?",
    answer:
      "Yes, most Indian boarding schools welcome NRI and OCI/PIO students. Indian passport holders generally apply directly like domestic students, while foreign passport holders should confirm visa requirements with the school. Schools listed as NRI-friendly often provide additional pastoral care and international phone/video call schedules for families living abroad.",
  },
];

export default async function Home() {
  const [featured, filters, stateSummaries, topRated] = await Promise.all([
    getFeaturedSchools(6),
    getFilterOptions(),
    getStateSummaries(),
    getTopRatedSchools(10),
  ]);
  const stats = filters.stats;
  const topStates = stateSummaries.slice(0, 8);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "en-IN",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: site.url }],
  };

  const top10JsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Top 10 highest-rated boarding schools in India",
    itemListOrder: "https://schema.org/ItemListOrderDescending",
    numberOfItems: topRated.length,
    itemListElement: topRated.map((s, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      url: absoluteUrl(`/schools/${s.slug}`),
      name: s.name,
    })),
  };

  const homeWebPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "EduNest — Best Boarding Schools in India",
    url: absoluteUrl("/"),
    inLanguage: "en-IN",
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "#quick-answer"],
    },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(top10JsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeWebPageJsonLd) }} />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#f3f0e8]">
        <div className="absolute inset-0">
          <Image
            src="/images/campus-01.jpg"
            alt="Boarding school campus building surrounded by trees in India"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#16261b]/90 via-[#16261b]/76 to-[#16261b]/40" />
        </div>
        <div className="relative container-shell py-20 md:py-28 lg:py-32">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-[#e8dcc0] font-semibold tracking-wide uppercase text-sm mb-5">
              <span className="w-8 h-[2px] bg-[#d4ab5a]"></span>
              India&apos;s boarding school directory
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
              Find the best boarding school in India for your child
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/85 leading-8 max-w-2xl">
              Compare {stats.total}+ CBSE, ICSE, IB, and Cambridge boarding schools across India. Check fees in ₹, hostel life, board results, extracurriculars, and parent ratings &mdash; all in one place.
            </p>

            <form action="/schools" className="mt-10 bg-white rounded-2xl p-3 shadow-2xl max-w-3xl">
              <div className="grid md:grid-cols-[1fr_230px_auto] gap-3">
                <label className="block">
                  <span className="sr-only">Search by school name, city, or keyword</span>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7a877e]">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
                    </span>
                    <input
                      name="q"
                      type="text"
                      placeholder="School, city (Dehradun, Pune...), JEE..."
                      className="input !pl-11 !py-3.5 !border-[#e3dfd5] !bg-[#fbfaf7]"
                    />
                  </div>
                </label>
                <label className="block">
                  <span className="sr-only">State</span>
                  <select name="state" className="input !py-3.5 !border-[#e3dfd5] !bg-[#fbfaf7]" defaultValue="all">
                    <option value="all">All states &amp; UTs</option>
                    {filters.states.map((s) => (
                      <option key={s.state} value={s.state}>{s.state}</option>
                    ))}
                  </select>
                </label>
                <button type="submit" className="btn-primary !py-3.5 !px-8 whitespace-nowrap">
                  Search Schools
                </button>
              </div>
              <div className="mt-3 px-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#6b7c6f]">
                <span>Popular:</span>
                <Link href="/schools?board=CBSE" className="text-[#1f5c3a] hover:underline">CBSE</Link>
                <Link href="/schools?board=ICSE%20(CISCE)" className="text-[#1f5c3a] hover:underline">ICSE</Link>
                <Link href="/schools?q=Dehradun" className="text-[#1f5c3a] hover:underline">Dehradun</Link>
                <Link href="/schools?state=Himachal%20Pradesh" className="text-[#1f5c3a] hover:underline">Himachal Pradesh</Link>
                <Link href="/schools?financialAid=true" className="text-[#1f5c3a] hover:underline">Scholarships</Link>
              </div>
            </form>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-white/90">
              <div className="flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d4ab5a" strokeWidth="1.8"><path d="m5 12 4 4 10-9"/></svg>
                <span>CBSE, ICSE, IB &amp; Cambridge</span>
              </div>
              <div className="flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d4ab5a" strokeWidth="1.8"><path d="m5 12 4 4 10-9"/></svg>
                <span>Transparent fees in ₹</span>
              </div>
              <div className="flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d4ab5a" strokeWidth="1.8"><path d="m5 12 4 4 10-9"/></svg>
                <span>Free for parents</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-white border-b border-[#eae6dd]" aria-label="Key statistics">
        <div className="container-shell py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: `${stats.total}+`, label: "Boarding schools listed" },
            { value: `${stats.states}`, label: "Indian states covered" },
            { value: stats.avg_rating, label: "Average parent rating" },
            { value: `${stats.aid_count}`, label: "Schools offering scholarships" },
          ].map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <div className="text-3xl md:text-4xl font-bold text-[#1f5c3a]">{s.value}</div>
              <div className="mt-1 text-[#6b7c6f]">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* AEO ANSWER BLOCK */}
      <section className="py-14 bg-[#fbfaf7]">
        <div className="container-shell">
          <div id="quick-answer" className="max-w-4xl bg-white border border-[#e6e1d8] rounded-2xl p-8 md:p-10 shadow-sm">
            <span className="section-kicker">Quick answer</span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1a2e20] mt-4">How do I find the best boarding school in India for my child?</h2>
            <p className="mt-4 text-[#4a5a4e] leading-8 text-lg">
              To choose the best boarding school in India, start with your child&apos;s board preference (CBSE, ICSE, IB, or Cambridge), budget in rupees, and preferred state or hill-station location, then compare school safety, student-teacher ratio, hostel facilities, and Class 10/12 results. <strong>EduNest</strong> brings {stats.total}+ residential school profiles together so you can filter by board, fees, state, rating, and scholarships, and review complete admissions contacts on one page.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/schools" className="btn-primary">Start exploring schools</Link>
              <Link href="/#guides" className="btn-secondary">Compare CBSE, ICSE &amp; IB</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED SCHOOLS */}
      <section className="py-20 bg-[#fbfaf7]" id="featured">
        <div className="container-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="section-kicker">Handpicked favourites</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e20] mt-4 tracking-tight">Featured boarding schools in India</h2>
              <p className="mt-4 text-[#5f6f64] text-lg leading-8">
                Explore standout residential schools across Uttarakhand, Himachal Pradesh, Maharashtra, Rajasthan, Tamil Nadu, Karnataka, and more.
              </p>
            </div>
            <Link href="/schools" className="btn-secondary shrink-0">View all {stats.total} schools &rarr;</Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featured.map((school) => (
              <SchoolCard key={school.id} school={school} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-20 bg-[#f3f0e8]">
        <div className="container-shell">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="section-kicker">Simple &amp; supportive</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e20] mt-4 tracking-tight">How EduNest works for Indian parents</h2>
            <p className="mt-4 text-[#5f6f64] text-lg leading-8">
              Choosing a boarding school is a big family decision. Follow a clear four-step process designed for Indian and NRI parents alike.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Set your priorities", text: "Filter by board (CBSE, ICSE, IB, Cambridge), state, annual budget in ₹, boys/girls/co-ed, and boarding style to narrow your options." },
              { step: "02", title: "Explore detailed profiles", text: "Read about hostel facilities, Class 12 board averages, JEE/NEET coaching, sports, language options, and house systems in one place." },
              { step: "03", title: "Compare fees & outcomes", text: "Compare up to 3 shortlisted schools side by side on tuition, hostel charges, scholarships, ratios, and parent ratings." },
              { step: "04", title: "Talk to a counsellor", text: "Request a free callback from an EduNest counsellor for a personalised shortlist, fee guidance, and the right next steps for admission." },
            ].map((item) => (
              <div key={item.step} className="card p-7 relative">
                <div className="text-4xl font-bold text-[#d4ab5a] mb-4">{item.step}</div>
                <h3 className="text-xl font-bold text-[#1a2e20] mb-3">{item.title}</h3>
                <p className="text-[#5f6f64] leading-7">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOARDS COMPARISON + WHY CHOOSE US */}
      <section className="py-20 bg-white" id="boards-guide">
        <div className="container-shell grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="section-kicker">Curriculum guide</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e20] mt-4 tracking-tight leading-tight">
              Choosing between CBSE, ICSE, IB &amp; Cambridge for boarding school
            </h2>
            <p className="mt-5 text-[#5f6f64] text-lg leading-8">
              Your choice of board shapes your child's exam preparation and university pathway. Here is how India's major boarding school curricula compare.
            </p>
            <div className="mt-8 space-y-6">
              {[
                { board: "CBSE", tag: "JEE / NEET friendly", text: "The Central Board of Secondary Education is India's most common school board. Ideal for families focused on NCERT-based learning and national entrance exams like JEE Main/Advanced, NEET, and CUET.", count: "board=CBSE" },
                { board: "ICSE (CISCE)", tag: "Strong in English & breadth", text: "Indian Certificate of Secondary Education schools are known for detailed syllabi, strong English emphasis, and internal assessments — great preparation for liberal arts and commerce careers.", count: "board=ICSE%20(CISCE)" },
                { board: "IB & Cambridge", tag: "Global universities", text: "International Baccalaureate and Cambridge IGCSE/A-Level programmes emphasise inquiry, research, and global perspectives — suited for students targeting universities in India and abroad.", count: "board=IB" },
              ].map((b) => (
                <Link key={b.board} href={`/schools?${b.count}`} className="block p-5 rounded-xl border border-[#e6e1d8] hover:border-[#1f5c3a] transition-colors bg-[#fbfaf7]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-lg text-[#1a2e20]">{b.board}</span>
                    <span className="badge badge-green">{b.tag}</span>
                  </div>
                  <p className="mt-2 text-sm text-[#5f6f64] leading-7">{b.text}</p>
                </Link>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl bg-[#e9e6df]">
              <Image
                src="/images/campus-04.jpg"
                alt="Students on a green Indian school campus"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 md:-left-8 bg-white rounded-xl shadow-xl p-5 border border-[#e6e1d8] max-w-xs">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-bold text-2xl text-[#1f5c3a]">{stats.avg_rating} &#9733;</span>
                <span className="text-sm font-semibold text-[#4a5a4e]">average parent rating</span>
              </div>
              <p className="text-sm text-[#6b7c6f] leading-6">
                Real-style insights on academics, discipline, food, and pastoral care help parents look beyond glossy brochures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BROWSE BY STATE */}
      <section className="py-20 bg-[#fbfaf7] border-y border-[#eae6dd]" id="states">
        <div className="container-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="section-kicker">Search by location</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e20] mt-4 tracking-tight">Boarding schools by state in India</h2>
              <p className="mt-4 text-[#5f6f64] text-lg">From the hill stations of Uttarakhand and Himachal to the campuses of South India.</p>
            </div>
            <Link href="/schools" className="text-[#1f5c3a] font-semibold hover:underline">Browse all {stats.states} states &rarr;</Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {topStates.map((s) => (
              <Link
                key={s.state}
                href={`/states/${s.state.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className="card p-6 hover:border-[#1f5c3a] hover:shadow-md transition-all group"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-[#1a2e20] group-hover:text-[#1f5c3a]">{s.state}</h3>
                  <span className="text-[#1f5c3a]">&rarr;</span>
                </div>
                <p className="text-sm text-[#6b7c6f] mt-1">{s.region} India</p>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="badge badge-green">{s.count} schools</span>
                  <span className="text-[#8a6518] font-semibold">&#9733; {s.avg_rating}</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Boarding schools in Dehradun", href: "/schools?q=Dehradun", desc: "Explore schools in India's 'School Capital'" },
              { label: "CBSE residential schools", href: "/schools?board=CBSE", desc: "NCERT curriculum with strong entrance-exam prep" },
              { label: "Girls boarding schools", href: "/schools?type=Girls", desc: "Safe, empowering campuses for girls" },
              { label: "Affordable (under ₹5 lakh)", href: "/schools?tuition=Value", desc: "Budget-friendly boarding with scholarships" },
            ].map((c) => (
              <Link key={c.href} href={c.href} className="p-5 rounded-xl bg-[#f3f0e8] hover:bg-[#e8f3ec] transition-colors">
                <h3 className="font-bold text-[#1a2e20]">{c.label}</h3>
                <p className="text-sm text-[#5f6f64] mt-1">{c.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TOP 10 RANKING */}
      <section id="top-rated" className="py-20 bg-white">
        <div className="container-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="section-kicker">2026 rankings</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e20] mt-4 tracking-tight">Top 10 highest-rated boarding schools in India</h2>
              <p className="mt-4 text-[#5f6f64] text-lg leading-8">
                Ranked by parent reviews and ratings. Compare fees, board curriculum, and class size before shortlisting.
              </p>
            </div>
            <Link href="/schools?sort=rating" className="btn-secondary shrink-0">See all by rating &rarr;</Link>
          </div>
          <div className="card overflow-hidden bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[760px]">
                <caption className="sr-only">Top 10 highest-rated boarding schools in India</caption>
                <thead className="bg-[#f3f0e8] text-left">
                  <tr>
                    <th className="px-6 py-4 font-semibold text-[#3f4d43]">Rank</th>
                    <th className="px-6 py-4 font-semibold text-[#3f4d43]">School</th>
                    <th className="px-6 py-4 font-semibold text-[#3f4d43]">Location</th>
                    <th className="px-6 py-4 font-semibold text-[#3f4d43]">Board</th>
                    <th className="px-6 py-4 font-semibold text-[#3f4d43]">Annual tuition</th>
                    <th className="px-6 py-4 font-semibold text-[#3f4d43]">Rating</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eeeae1]">
                  {topRated.map((s, idx) => (
                    <tr key={s.id} className="hover:bg-[#fbfaf7]">
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold ${idx < 3 ? "bg-[#1f5c3a] text-white" : "bg-[#f3f0e8] text-[#3f4d43]"}`}>
                          {idx + 1}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <Link href={`/schools/${s.slug}`} className="font-bold text-[#1a2e20] hover:text-[#1f5c3a] hover:underline">{s.name}</Link>
                        <div className="text-xs text-[#6b7c6f] mt-0.5">{s.school_type} • Classes {s.grade_range}</div>
                      </td>
                      <td className="px-6 py-4 text-[#4a5a4e]">{s.city}, {s.state}</td>
                      <td className="px-6 py-4 text-[#4a5a4e] font-medium">{s.board}</td>
                      <td className="px-6 py-4 font-semibold text-[#1f5c3a]">{formatMoney(s.tuition_yearly)}</td>
                      <td className="px-6 py-4 font-bold text-[#8a6518]">&#9733; {Number(s.rating).toFixed(1)} <span className="text-xs font-normal text-[#6b7c6f]">({s.review_count})</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* GUIDES / CONTENT */}
      <section id="guides" className="py-20 bg-[#fbfaf7] border-t border-[#eae6dd]">
        <div className="container-shell">
          <div className="max-w-3xl mb-12">
            <span className="section-kicker">Parent guides &amp; insights</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e20] mt-4 tracking-tight">Planning for boarding school in India</h2>
            <p className="mt-4 text-[#5f6f64] text-lg leading-8">
              Practical advice on fees and budgeting, admissions documents, and what hostel life is really like.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <article className="card overflow-hidden">
              <div className="p-7">
                <span className="badge badge-gold mb-4">Fees &amp; Budget</span>
                <h3 className="text-xl font-bold text-[#1a2e20] mb-3">Understanding boarding school fees</h3>
                <p className="text-[#5f6f64] leading-7">
                  Annual fees in India usually split into tuition fees and hostel/boarding charges (food, lodging, laundry, and pastoral supervision). Always budget extra for registration fees, caution deposit, books, uniforms, and travel home during holidays.
                </p>
                <p className="mt-4 text-sm font-semibold text-[#1f5c3a]">
                  Listed tuition range: {formatMoneyCompact(Number(filters.stats.min_tuition))} &ndash; {formatMoneyCompact(Number(filters.stats.max_tuition))}
                </p>
              </div>
            </article>
            <article className="card overflow-hidden">
              <div className="p-7">
                <span className="badge badge-green mb-4">Admissions</span>
                <h3 className="text-xl font-bold text-[#1a2e20] mb-3">Application process &amp; documents</h3>
                <p className="text-[#5f6f64] leading-7">
                  Applications typically open between September and March for the April academic session. Most schools conduct a written entrance test (English, Maths, Science/General Knowledge) followed by an interaction and a campus visit.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[#4a5a4e]">
                  <li>• Birth certificate &amp; Aadhaar card</li>
                  <li>• Transfer Certificate (TC) &amp; report cards</li>
                  <li>• Passport-size photos &amp; medical fitness certificate</li>
                </ul>
              </div>
            </article>
            <article className="card overflow-hidden">
              <div className="p-7">
                <span className="badge mb-4">Hostel Life</span>
                <h3 className="text-xl font-bold text-[#1a2e20] mb-3">What daily life in a hostel looks like</h3>
                <p className="text-[#5f6f64] leading-7">
                  A typical day starts with morning PT/yoga around 5:30–6:30 AM, followed by breakfast and assembly. Classes run till afternoon, with sports and clubs in the evening, supervised prep/study after dinner, and fixed lights-out times. House-parents and tutors supervise each dormitory wing.
                </p>
                <p className="mt-4 text-sm text-[#4a5a4e]">
                  Ask schools about phone-call schedules, holiday breaks, and medical care during your campus visit.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* PARENT VOICES */}
      <section className="py-20 bg-white">
        <div className="container-shell">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="section-kicker">Family experiences</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e20] mt-4 tracking-tight">Supporting Indian &amp; NRI families on every step</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { quote: "Filtering by CBSE and fee range under ₹8 lakh helped us shortlist schools in Dehradun and Pune without calling dozens of offices. The fee breakdown table is very clear.", name: "Ananya & Rohit S.", role: "Parents of a Class 6 student, Bengaluru" },
              { quote: "As an NRI family in Dubai, we wanted a school in India that understood international kids. Comparing past-paper board results and hostel support side by side made our decision much easier.", name: "Farah K.", role: "NRI parent, UAE" },
              { quote: "The board comparison guide helped us decide between ICSE and IB, and having direct admissions phone numbers meant we booked campus visits within a week.", name: "Vikram M.", role: "Parent of a Class 9 student, Mumbai" },
            ].map((t) => (
              <figure key={t.name} className="card p-8">
                <div className="text-[#d4ab5a] text-2xl leading-none mb-4">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <blockquote className="text-[#3f4d43] leading-8 italic">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 border-t border-[#eeeae1] pt-4">
                  <div className="font-bold text-[#1a2e20]">{t.name}</div>
                  <div className="text-sm text-[#6b7c6f] mt-0.5">{t.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-[#f3f0e8]">
        <div className="container-shell">
          <Faq items={faqs} title="Frequently asked questions about boarding schools in India" />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#1f5c3a] text-white">
        <div className="container-shell grid lg:grid-cols-[1fr_420px] gap-10 items-start">
          <div>
            <span className="section-kicker !text-[#d4e7da] before:!bg-[#d4ab5a]">Start your shortlist</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 tracking-tight">Find the right boarding school with expert guidance</h2>
            <p className="mt-4 text-white/85 text-lg leading-8 max-w-2xl">
              Compare schools, understand real fee structures, and get a personalised shortlist based on your child&apos;s class, board preference, budget, and location.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/schools" className="inline-flex items-center justify-center bg-white text-[#1f5c3a] font-semibold rounded-lg px-7 py-3.5 hover:bg-[#f3f0e8] transition-colors">Browse Schools</Link>
              <Link href="/counselling" className="inline-flex items-center justify-center border border-white/40 text-white font-semibold rounded-lg px-7 py-3.5 hover:bg-white/10 transition-colors">Talk to a Counsellor</Link>
            </div>
            <div className="mt-8 grid sm:grid-cols-3 gap-4 text-sm text-white/85">
              <div className="bg-white/10 rounded-xl p-4 border border-white/10"><strong className="block text-white mb-1">Free for parents</strong>Shortlisting and guidance with no public contact details.</div>
              <div className="bg-white/10 rounded-xl p-4 border border-white/10"><strong className="block text-white mb-1">India-focused</strong>CBSE, ICSE, IB &amp; Cambridge boarding schools.</div>
              <div className="bg-white/10 rounded-xl p-4 border border-white/10"><strong className="block text-white mb-1">Fast callback</strong>Share your needs and an EduNest counsellor will reach out.</div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 md:p-7 text-[#1a2e20] shadow-2xl">
            <CounsellorLeadForm title="Talk to a Counsellor" subtitle="Get a free personalised shortlist and admissions guidance." sourcePage="/" compact />
          </div>
        </div>
      </section>
    </main>
  );
}
