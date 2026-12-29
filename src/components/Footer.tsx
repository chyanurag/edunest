import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-[#16261b] text-white mt-0">
      <div className="container-shell py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#2f7a52] text-[#f0d492] flex items-center justify-center">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <ellipse cx="9" cy="8.5" rx="2" ry="2.6" fill="currentColor" stroke="none"/>
                <ellipse cx="15" cy="8.5" rx="2" ry="2.6" fill="currentColor" stroke="none"/>
                <path d="M3 12h18c0 5-4.03 9-9 9s-9-4-9-9Z" fill="#2f7a52"/>
                <path d="M4.2 14.5c2.6 1.4 5-1 7.8.4 2.8 1.4 5.2-1 7.8.4"/>
                <path d="M5.8 17.8c2.2 1 4.2-.8 6.2.2 2 1 4-.8 6.2.2"/>
              </svg>
            </div>
            <div className="font-bold text-2xl tracking-tight">Edu<span className="text-[#f0d492]">Nest</span></div>
          </div>
          <p className="text-white/75 leading-7 mb-5">
            India&apos;s trusted guide to boarding schools. Compare CBSE, ICSE, IB, and Cambridge residential schools by fees, hostel life, curriculum, and parent ratings.
          </p>
          <div className="mt-5">
            <Link href={site.counsellorHref} className="inline-flex items-center justify-center rounded-lg bg-[#f0d492] text-[#16261b] font-semibold px-5 py-3 hover:bg-[#f6e2a8] transition-colors">
              {site.counsellorLabel}
            </Link>
            <p className="mt-3 text-sm text-white/65 leading-6">Get personalised shortlisting and admissions guidance. No direct contact details shared publicly.</p>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4">Explore by curriculum</h3>
          <ul className="space-y-3 text-white/75">
            <li><Link className="hover:text-white" href="/schools">All Boarding Schools in India</Link></li>
            <li><Link className="hover:text-white" href="/boarding-schools/cbse">CBSE Boarding Schools</Link></li>
            <li><Link className="hover:text-white" href="/boarding-schools/icse">ICSE Boarding Schools</Link></li>
            <li><Link className="hover:text-white" href="/boarding-schools/ib">IB Boarding Schools</Link></li>
            <li><Link className="hover:text-white" href="/boarding-schools/cambridge-igcse">Cambridge IGCSE Boarding Schools</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4">Popular destinations</h3>
          <ul className="space-y-3 text-white/75">
            <li><Link className="hover:text-white" href="/states/uttarakhand">Boarding Schools in Uttarakhand</Link></li>
            <li><Link className="hover:text-white" href="/states/himachal-pradesh">Boarding Schools in Himachal Pradesh</Link></li>
            <li><Link className="hover:text-white" href="/states/rajasthan">Boarding Schools in Rajasthan</Link></li>
            <li><Link className="hover:text-white" href="/states/maharashtra">Boarding Schools in Maharashtra</Link></li>
            <li><Link className="hover:text-white" href="/states/tamil-nadu">Boarding Schools in Tamil Nadu</Link></li>
            <li><Link className="hover:text-white" href="/schools?region=North">North India Boarding Schools</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4">For Parents</h3>
          <ul className="space-y-3 text-white/75">
            <li><Link className="hover:text-white" href="/counselling">Talk to a Counsellor</Link></li>
            <li><Link className="hover:text-white" href="/#how-it-works">How It Works</Link></li>
            <li><Link className="hover:text-white" href="/#guides">Parent Guides &amp; CBSE vs ICSE</Link></li>
            <li><Link className="hover:text-white" href="/#top-rated">Top 10 Rankings</Link></li>
            <li><Link className="hover:text-white" href="/#faq">Frequently Asked Questions</Link></li>
            <li><Link className="hover:text-white" href="/schools?tuition=Value">Affordable Boarding Schools</Link></li>
            <li><Link className="hover:text-white" href="/privacy-policy">Privacy Policy</Link></li>
            <li><Link className="hover:text-white" href="/terms">Terms of Use</Link></li>
          </ul>
          <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
            <p className="text-sm text-white/80 leading-6">
              <span className="font-semibold text-white">Our mission:</span> make the boarding school search in India clear, honest, and stress-free for every family.
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-shell py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-sm text-white/60">
          <p>&copy; {new Date().getFullYear()} {site.name}. Serving families across India &amp; the Indian diaspora.</p>
          <p>School profiles are demonstration data. Always verify fees and details with the school directly.</p>
        </div>
      </div>
    </footer>
  );
}
