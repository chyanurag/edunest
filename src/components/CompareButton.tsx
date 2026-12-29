"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";

export function CompareButton({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const current = (searchParams.get("compare") || "").split(",").filter(Boolean);
  const isSelected = current.includes(slug);
  const disabled = !isSelected && current.length >= 3;

  function toggle() {
    const params = new URLSearchParams(searchParams.toString());
    let next: string[];
    if (isSelected) {
      next = current.filter((s) => s !== slug);
    } else {
      next = [...current, slug];
    }
    if (next.length) params.set("compare", next.join(","));
    else params.delete("compare");
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={disabled}
      title={disabled ? "You can compare up to 3 schools at a time" : isSelected ? "Remove from comparison" : "Add to comparison"}
      className={
        compact
          ? `text-xs font-semibold px-3 py-1.5 rounded-md border cursor-pointer transition-colors ${
              isSelected
                ? "bg-[#1f5c3a] text-white border-[#1f5c3a]"
                : "bg-white text-[#1f5c3a] border-[#cde5d5] hover:bg-[#e8f3ec]"
            } disabled:opacity-50 disabled:cursor-not-allowed`
          : `inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border cursor-pointer transition-colors ${
              isSelected
                ? "bg-[#1f5c3a] text-white border-[#1f5c3a]"
                : "bg-white/95 text-[#1f5c3a] border-white hover:bg-[#e8f3ec]"
            } disabled:opacity-50 disabled:cursor-not-allowed`
      }
    >
      <span>{isSelected ? "✓ Comparing" : "+ Compare"}</span>
    </button>
  );
}
