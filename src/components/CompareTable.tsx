import Link from "next/link";
import { School } from "@/lib/types";
import { formatMoney } from "@/lib/format";

export function CompareTable({ schools, hrefForRemove, clearHref }: { schools: School[]; hrefForRemove: (slug: string) => string; clearHref: string }) {
  if (!schools.length) return null;

  const rows: Array<{ label: string; render: (s: School) => React.ReactNode }> = [
    { label: "Location", render: (s) => `${s.city}, ${s.state}` },
    { label: "Curriculum / Board", render: (s) => <strong>{s.board}</strong> },
    { label: "School type", render: (s) => s.school_type },
    { label: "Boarding style", render: (s) => s.boarding_type },
    { label: "Classes", render: (s) => s.grade_range },
    { label: "Yearly tuition", render: (s) => <strong className="text-[#1f5c3a]">{formatMoney(s.tuition_yearly)}</strong> },
    { label: "Hostel & boarding fee", render: (s) => formatMoney(s.boarding_fee_yearly) },
    { label: "Total yearly fees", render: (s) => <strong className="text-[#1a2e20]">{formatMoney(s.tuition_yearly + s.boarding_fee_yearly)}</strong> },
    { label: "Registration / application fee", render: (s) => formatMoney(s.application_fee) },
    { label: "Rating", render: (s) => `${Number(s.rating).toFixed(1)} / 5 (${s.review_count} reviews)` },
    { label: "Enrollment", render: (s) => `${s.enrollment} students` },
    { label: "Student-teacher ratio", render: (s) => s.student_teacher_ratio },
    { label: "Acceptance rate", render: (s) => `${s.acceptance_rate}%` },
    { label: "Board pass rate", render: (s) => `${s.graduation_rate}%` },
    { label: "Class 12 average", render: (s) => (s.board_average ? `${s.board_average}%` : "N/A") },
    { label: "Higher education placement", render: (s) => `${s.college_placement_rate}%` },
    { label: "Scholarships / financial aid", render: (s) => (s.financial_aid_available ? `Yes (${s.financial_aid_percent}% receive aid)` : "Contact school") },
    { label: "Campus size", render: (s) => `${s.campus_size_acres} acres` },
    { label: "Founded", render: (s) => String(s.founded_year) },
  ];

  const ordered = schools;

  return (
    <section className="card bg-white p-6 md:p-8 mb-10 border-2 border-[#1f5c3a]/20" aria-label="School comparison">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#1a2e20]">Compare your selected schools</h2>
          <p className="text-sm text-[#6b7c6f] mt-1">Side-by-side comparison of {ordered.length} selected boarding school{ordered.length > 1 ? "s" : ""}. You can compare up to 3 at once.</p>
        </div>
        <Link href={clearHref} className="btn-secondary !py-2 !px-4 text-sm">Clear comparison</Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse min-w-[640px]">
          <thead>
            <tr className="border-b border-[#e6e1d8]">
              <th className="text-left py-4 pr-4 font-semibold text-[#6b7c6f] w-52 align-bottom">Feature</th>
              {ordered.map((s) => (
                <th key={s.slug} className="text-left py-4 px-4 align-top">
                  <Link href={`/schools/${s.slug}`} className="text-base font-bold text-[#1f5c3a] hover:underline block">{s.name}</Link>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Link href={hrefForRemove(s.slug)} scroll={false} className="text-xs font-medium text-[#b44] hover:underline">Remove</Link>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#eeeae1]">
            {rows.map((r) => (
              <tr key={r.label} className="hover:bg-[#fbfaf7]">
                <td className="py-3.5 pr-4 font-medium text-[#4a5a4e]">{r.label}</td>
                {ordered.map((s) => (
                  <td key={s.slug} className="py-3.5 px-4 text-[#2f3f35]">{r.render(s)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
