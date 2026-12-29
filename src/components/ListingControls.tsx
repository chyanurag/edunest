"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useState, useTransition, useEffect } from "react";

type Props = {
  states: { state: string; count: string }[];
  regions: { region: string; count: string }[];
  types: { school_type: string; count: string }[];
  boards: { board: string; count: string }[];
  boardingTypes: { boarding_type: string; count: string }[];
  total: number;
};

export function FilterPanel({ states, regions, types, boards, boardingTypes, total }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [q, setQ] = useState(searchParams.get("q") || "");
  const [minTuition, setMinTuition] = useState(searchParams.get("minTuition") || "");
  const [maxTuition, setMaxTuition] = useState(searchParams.get("maxTuition") || "");

  useEffect(() => {
    setQ(searchParams.get("q") || "");
    setMinTuition(searchParams.get("minTuition") || "");
    setMaxTuition(searchParams.get("maxTuition") || "");
  }, [searchParams]);

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === "all") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    params.delete("page");
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (q.trim()) params.set("q", q.trim()); else params.delete("q");
    if (minTuition.trim()) params.set("minTuition", minTuition.trim()); else params.delete("minTuition");
    if (maxTuition.trim()) params.set("maxTuition", maxTuition.trim()); else params.delete("maxTuition");
    params.delete("page");
    startTransition(() => router.push(`${pathname}?${params.toString()}`));
  }

  function clearAll() {
    startTransition(() => router.push(pathname));
  }

  const activeCount = Array.from(searchParams.keys()).filter((k) => k !== "sort" && k !== "page").length;

  return (
    <aside className="bg-white border border-[#e6e1d8] rounded-2xl p-6 lg:sticky lg:top-36 self-start max-h-[calc(100vh-10rem)] overflow-y-auto" aria-label="Filter boarding schools">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-bold text-[#1a2e20]">Refine results</h2>
        {activeCount > 0 && (
          <button type="button" onClick={clearAll} className="text-xs font-semibold text-[#1f5c3a] hover:underline cursor-pointer">
            Clear ({activeCount})
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="filter-q" className="block text-sm font-semibold text-[#3f4d43] mb-2">Keyword search</label>
          <input
            id="filter-q"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="School, city, JEE, cricket..."
            className="input"
          />
        </div>

        <div>
          <label htmlFor="filter-state" className="block text-sm font-semibold text-[#3f4d43] mb-2">State / UT</label>
          <select id="filter-state" value={searchParams.get("state") || "all"} onChange={(e) => updateParam("state", e.target.value)} className="input">
            <option value="all">All states &amp; UTs</option>
            {states.map((s) => (
              <option key={s.state} value={s.state}>{s.state} ({s.count})</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-region" className="block text-sm font-semibold text-[#3f4d43] mb-2">Region of India</label>
          <select id="filter-region" value={searchParams.get("region") || "all"} onChange={(e) => updateParam("region", e.target.value)} className="input">
            <option value="all">All regions</option>
            {regions.map((r) => (
              <option key={r.region} value={r.region}>{r.region} ({r.count})</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-board" className="block text-sm font-semibold text-[#3f4d43] mb-2">Curriculum / Board</label>
          <select id="filter-board" value={searchParams.get("board") || "all"} onChange={(e) => updateParam("board", e.target.value)} className="input">
            <option value="all">All boards</option>
            {boards.map((b) => (
              <option key={b.board} value={b.board}>{b.board} ({b.count})</option>
            ))}
          </select>
        </div>

        <div>
          <span className="block text-sm font-semibold text-[#3f4d43] mb-2">School type</span>
          <div className="grid grid-cols-3 gap-2">
            {["all", ...types.map((t) => t.school_type)].map((t) => {
              const active = (searchParams.get("type") || "all") === t;
              return (
                <button
                  type="button"
                  key={t}
                  onClick={() => updateParam("type", t)}
                  className={`px-2 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${active ? "bg-[#1f5c3a] text-white border-[#1f5c3a]" : "bg-white text-[#4a5a4e] border-[#e1ddd3] hover:border-[#1f5c3a]"}`}
                >
                  {t === "all" ? "All" : t}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="filter-boarding" className="block text-sm font-semibold text-[#3f4d43] mb-2">Boarding style</label>
          <select id="filter-boarding" value={searchParams.get("boarding") || "all"} onChange={(e) => updateParam("boarding", e.target.value)} className="input">
            <option value="all">Any boarding style</option>
            {boardingTypes.map((b) => (
              <option key={b.boarding_type} value={b.boarding_type}>{b.boarding_type} ({b.count})</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-tuition" className="block text-sm font-semibold text-[#3f4d43] mb-2">Annual budget (fees + hostel)</label>
          <select id="filter-tuition" value={searchParams.get("tuition") || "all"} onChange={(e) => updateParam("tuition", e.target.value)} className="input">
            <option value="all">All budgets</option>
            <option value="Value">Under ₹5 lakh / year</option>
            <option value="Mid-Range">₹5 lakh &ndash; ₹10 lakh / year</option>
            <option value="Premium">Above ₹10 lakh / year</option>
          </select>
        </div>

        <div>
          <div className="text-xs font-semibold text-[#3f4d43] mb-2">Annual tuition range (₹)</div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <input aria-label="Minimum tuition in rupees" type="number" step="50000" value={minTuition} onChange={(e) => setMinTuition(e.target.value)} placeholder="Min ₹" className="input !px-3 !py-2 text-sm" />
            </div>
            <div>
              <input aria-label="Maximum tuition in rupees" type="number" step="50000" value={maxTuition} onChange={(e) => setMaxTuition(e.target.value)} placeholder="Max ₹" className="input !px-3 !py-2 text-sm" />
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="filter-rating" className="block text-sm font-semibold text-[#3f4d43] mb-2">Minimum rating</label>
          <select id="filter-rating" value={searchParams.get("minRating") || "all"} onChange={(e) => updateParam("minRating", e.target.value)} className="input">
            <option value="all">Any rating</option>
            <option value="4.0">4.0 stars &amp; up</option>
            <option value="4.3">4.3 stars &amp; up</option>
            <option value="4.5">4.5 stars &amp; up</option>
            <option value="4.8">4.8 stars &amp; up</option>
          </select>
        </div>

        <label className="flex items-center gap-3 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={searchParams.get("financialAid") === "true"}
            onChange={(e) => updateParam("financialAid", e.target.checked ? "true" : "all")}
            className="w-4 h-4 accent-[#1f5c3a] rounded"
          />
          <span className="text-sm font-medium text-[#3f4d43]">Scholarships / financial aid</span>
        </label>

        <button type="submit" className="btn-primary w-full !py-2.5">Apply Filters</button>

        <div className="pt-2 text-xs text-[#7a877e] leading-5">
          Showing <strong className="text-[#3f4d43]">{total}</strong> matching schools{isPending ? " · Updating..." : ""}
        </div>
      </form>
    </aside>
  );
}

export function SortBar({ total, currentSort }: { total: number; currentSort: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentView = searchParams.get("view") || "grid";

  function onChange(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === "featured") params.delete("sort");
    else params.set("sort", value);
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
  }

  function setView(v: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (v === "grid") params.delete("view");
    else params.set("view", v);
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#e6e1d8] rounded-2xl px-5 py-4 mb-8">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <span className="font-semibold text-[#1a2e20]">{total} schools found</span>
        {searchParams.toString() && (
          <button
            type="button"
            onClick={() => router.push(currentSort && currentSort !== "featured" ? `${pathname}?sort=${currentSort}` : pathname)}
            className="text-[#1f5c3a] font-medium hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex rounded-lg border border-[#e1ddd3] overflow-hidden">
          <button type="button" onClick={() => setView("grid")} className={`px-3 py-1.5 text-xs font-semibold cursor-pointer ${currentView === "grid" ? "bg-[#1f5c3a] text-white" : "bg-white text-[#3f4d43]"}`}>Cards</button>
          <button type="button" onClick={() => setView("list")} className={`px-3 py-1.5 text-xs font-semibold cursor-pointer ${currentView === "list" ? "bg-[#1f5c3a] text-white" : "bg-white text-[#3f4d43]"}`}>Table</button>
        </div>
        <label htmlFor="sort-select" className="text-sm font-semibold text-[#3f4d43] whitespace-nowrap">Sort by</label>
        <select id="sort-select" value={currentSort} onChange={(e) => onChange(e.target.value)} className="input !w-auto !py-2 !text-sm">
          <option value="featured">Featured &amp; Rating</option>
          <option value="rating">Highest Rated</option>
          <option value="tuition_low">Fees: Low to High</option>
          <option value="tuition_high">Fees: High to Low</option>
          <option value="enrollment_low">Size: Smallest First</option>
          <option value="enrollment_high">Size: Largest First</option>
          <option value="name">Name: A to Z</option>
          <option value="newest">Newest Schools</option>
        </select>
      </div>
    </div>
  );
}

export function Pagination({ page, totalPages }: { page: number; totalPages: number }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  if (totalPages <= 1) return null;

  function hrefFor(p: number) {
    const params = new URLSearchParams(searchParams.toString());
    if (p <= 1) params.delete("page");
    else params.set("page", String(p));
    return `${pathname}${params.toString() ? `?${params.toString()}` : ""}`;
  }

  const pages: number[] = [];
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, page + 2);
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-2 mt-12">
      {page > 1 && (
        <a href={hrefFor(page - 1)} className="px-4 py-2.5 rounded-lg bg-white border border-[#e1ddd3] font-medium text-sm hover:border-[#1f5c3a] text-[#3f4d43]">
          &larr; Previous
        </a>
      )}
      {start > 1 && (
        <>
          <a href={hrefFor(1)} className="px-4 py-2.5 rounded-lg bg-white border border-[#e1ddd3] font-medium text-sm hover:border-[#1f5c3a] text-[#3f4d43]">1</a>
          {start > 2 && <span className="px-2 text-[#7a877e]">…</span>}
        </>
      )}
      {pages.map((p) => (
        <a
          key={p}
          href={hrefFor(p)}
          aria-current={p === page ? "page" : undefined}
          className={`px-4 py-2.5 rounded-lg border font-medium text-sm ${p === page ? "bg-[#1f5c3a] text-white border-[#1f5c3a]" : "bg-white border-[#e1ddd3] text-[#3f4d43] hover:border-[#1f5c3a]"}`}
        >
          {p}
        </a>
      ))}
      {end < totalPages && (
        <>
          {end < totalPages - 1 && <span className="px-2 text-[#7a877e]">…</span>}
          <a href={hrefFor(totalPages)} className="px-4 py-2.5 rounded-lg bg-white border border-[#e1ddd3] font-medium text-sm hover:border-[#1f5c3a] text-[#3f4d43]">{totalPages}</a>
        </>
      )}
      {page < totalPages && (
        <a href={hrefFor(page + 1)} className="px-4 py-2.5 rounded-lg bg-white border border-[#e1ddd3] font-medium text-sm hover:border-[#1f5c3a] text-[#3f4d43]">
          Next &rarr;
        </a>
      )}
    </nav>
  );
}
