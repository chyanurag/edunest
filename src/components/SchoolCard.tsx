import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { SchoolListItem } from "@/lib/types";
import { CompareButton } from "./CompareButton";
import { formatMoney } from "@/lib/format";

export function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <div className="flex items-center gap-1" aria-label={`Rated ${rating} out of 5`}>
      <div className="flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} width="14" height="14" viewBox="0 0 20 20" fill={i < full ? "currentColor" : "none"} stroke="currentColor" className={i < full ? "text-[#d89b2b]" : "text-[#d6d0c4]"}>
            <path d="M10 2.5l2.47 4.73 5.23.76-3.78 3.68.89 5.2L10 14.77l-4.81 2.1.89-5.2L2.3 7.99l5.23-.76L10 2.5z" />
          </svg>
        ))}
      </div>
      <span className="text-sm font-semibold text-[#2f3f35]">{Number(rating).toFixed(1)}</span>
    </div>
  );
}

export function SchoolCard({ school }: { school: SchoolListItem }) {
  return (
    <article className="card group hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex flex-col h-full">
      <Link href={`/schools/${school.slug}`} className="block relative aspect-[4/3] overflow-hidden bg-[#e9e6df]">
        <Image
          src={school.image_url}
          alt={`${school.name} campus in ${school.city}, ${school.state}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
          {school.featured && <span className="badge badge-gold shadow-sm">Featured</span>}
          <span className="badge bg-white/95 text-[#2f3f35] shadow-sm">{school.board}</span>
        </div>
        <div className="absolute bottom-3 left-3 flex gap-2">
          <span className="badge bg-[#1a2e20]/80 text-white backdrop-blur-sm">{school.school_type}</span>
        </div>
      </Link>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-2">
          <p className="text-sm text-[#6b7c6f] flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="shrink-0"><path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.7"/></svg>
            {school.city}, {school.state}
          </p>
          <div className="flex items-center gap-1.5 shrink-0">
            <Stars rating={Number(school.rating)} />
            <span className="text-xs text-[#7a877e]">({school.review_count})</span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-[#1a2e20] leading-snug mb-2 group-hover:text-[#1f5c3a] transition-colors">
          <Link href={`/schools/${school.slug}`}>{school.name}</Link>
        </h3>
        <p className="text-sm text-[#5f6f64] leading-6 mb-4 line-clamp-2">{school.short_description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          <span className="badge">{school.school_type === "Co-ed" ? "Co-ed" : school.school_type}</span>
          {school.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="badge">{tag}</span>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3 py-4 border-t border-b border-[#ece8df] text-center mt-auto">
          <div>
            <div className="text-xs text-[#7a877e] mb-1">Classes</div>
            <div className="font-semibold text-[#24352a] text-sm">{school.grade_range}</div>
          </div>
          <div>
            <div className="text-xs text-[#7a877e] mb-1">Students</div>
            <div className="font-semibold text-[#24352a] text-sm">{school.enrollment}</div>
          </div>
          <div>
            <div className="text-xs text-[#7a877e] mb-1">Ratio</div>
            <div className="font-semibold text-[#24352a] text-sm">{school.student_teacher_ratio}</div>
          </div>
        </div>

        <div className="flex items-end justify-between gap-3 mt-4">
          <div>
            <div className="text-xs text-[#7a877e] mb-0.5">Total annual fees</div>
            <div className="text-lg font-bold text-[#1a2e20]">{formatMoney(school.tuition_yearly + school.boarding_fee_yearly)}</div>
            <div className="text-xs text-[#7a877e]">Tuition {formatMoney(school.tuition_yearly)}</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <Link href={`/schools/${school.slug}`} className="inline-flex items-center gap-1.5 text-[#1f5c3a] font-semibold text-sm hover:gap-2.5 transition-all">
              View details
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 12h14m-6-5 5 5-5 5"/></svg>
            </Link>
            <div className="flex items-center gap-2">
              <Link href={`/counselling?school=${encodeURIComponent(school.slug)}&name=${encodeURIComponent(school.name)}`} className="text-xs font-semibold px-3 py-1.5 rounded-md border border-[#d4ab5a] text-[#8a6518] bg-[#fffaf0] hover:bg-[#f8efd8] transition-colors">Get Counselling</Link>
              <Suspense fallback={null}>
                <CompareButton slug={school.slug} compact />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
