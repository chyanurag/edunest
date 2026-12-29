import Link from "next/link";
import { site } from "@/lib/site";

const nav = [
  { href: "/", label: "Home" },
  { href: "/schools", label: "Find Schools" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#guides", label: "Guides" },
  { href: "/#faq", label: "FAQ" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-[#e8e3d9]">
      <div className="bg-[#16422a] text-white text-sm">
        <div className="container-shell flex items-center justify-between gap-4 py-2">
          <p className="hidden sm:block text-white/90">
            Trusted by Indian and NRI families exploring boarding schools across India
          </p>
          <div className="flex items-center gap-4 ml-auto">
            <Link href={site.counsellorHref} className="inline-flex items-center gap-2 font-semibold text-[#f2dfb0] hover:text-white transition-colors">
              <span className="w-2 h-2 rounded-full bg-[#7fd6a2] animate-pulse" aria-hidden="true"></span>
              {site.counsellorLabel}
            </Link>
          </div>
        </div>
      </div>
      <div className="container-shell flex items-center justify-between gap-6 py-4">
        <Link href="/" className="flex items-center gap-3 group" aria-label="EduNest home">
          <div className="w-10 h-10 rounded-xl bg-[#1f5c3a] text-[#f0d492] flex items-center justify-center shadow-sm group-hover:bg-[#175232] transition-colors">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <ellipse cx="9" cy="8.5" rx="2" ry="2.6" fill="currentColor" stroke="none"/>
              <ellipse cx="15" cy="8.5" rx="2" ry="2.6" fill="currentColor" stroke="none"/>
              <path d="M3 12h18c0 5-4.03 9-9 9s-9-4-9-9Z" fill="#1f5c3a"/>
              <path d="M4.2 14.5c2.6 1.4 5-1 7.8.4 2.8 1.4 5.2-1 7.8.4"/>
              <path d="M5.8 17.8c2.2 1 4.2-.8 6.2.2 2 1 4-.8 6.2.2"/>
            </svg>
          </div>
          <div className="leading-tight">
            <div className="font-bold text-2xl tracking-tight text-[#1a2e20]">
              Edu<span className="text-[#1f5c3a]">Nest</span>
            </div>
            <div className="text-[10px] text-[#6b7c6f] tracking-wider uppercase font-semibold">India Boarding School Guide</div>
          </div>
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[15px] font-medium text-[#3f4d43] hover:text-[#1f5c3a] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href={site.counsellorHref} className="btn-secondary !py-2.5 !px-5 hidden md:inline-flex">
            {site.counsellorLabel}
          </Link>
          <Link href="/schools" className="btn-primary !py-2.5 !px-5 hidden sm:inline-flex">
            Browse Schools
          </Link>
          <details className="lg:hidden relative">
            <summary className="list-none cursor-pointer p-2 rounded-md border border-[#d9d4c9] text-[#3f4d43] hover:border-[#1f5c3a]">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
              <span className="sr-only">Open menu</span>
            </summary>
            <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-[#e6e1d8] rounded-xl shadow-lg p-3">
              <nav className="flex flex-col" aria-label="Mobile navigation">
                {nav.map((item) => (
                  <Link key={item.href} href={item.href} className="px-3 py-2.5 rounded-md hover:bg-[#f6f8f6] text-[#3f4d43] font-medium">
                    {item.label}
                  </Link>
                ))}
                <Link href={site.counsellorHref} className="btn-secondary mt-2 !w-full">{site.counsellorLabel}</Link>
                <Link href="/schools" className="btn-primary mt-2 !w-full">Browse Schools</Link>
              </nav>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
