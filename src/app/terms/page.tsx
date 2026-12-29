import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms governing use of the EduNest website and counselling services.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <main className="bg-[#fbfaf7]">
      <div className="container-shell py-14 max-w-4xl">
        <nav aria-label="Breadcrumb" className="text-sm text-[#6b7c6f] mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-[#1f5c3a]">Home</Link><span>›</span><span className="text-[#3f4d43]">Terms of Use</span>
        </nav>
        <h1 className="text-4xl font-bold text-[#1a2e20] tracking-tight">Terms of Use</h1>
        <div className="mt-8 space-y-8 text-[#3f4d43] leading-8">
          <section><h2 className="text-2xl font-bold text-[#1a2e20] mb-2">Informational use</h2><p>EduNest provides school discovery and counselling support for informational purposes. School fees, availability, admission criteria, and policies can change; always confirm final details with the relevant school before making decisions.</p></section>
          <section><h2 className="text-2xl font-bold text-[#1a2e20] mb-2">No guarantee of admission</h2><p>EduNest does not guarantee admission, scholarships, seat availability, or outcomes. Counselling guidance is provided to assist families in shortlisting and planning.</p></section>
          <section><h2 className="text-2xl font-bold text-[#1a2e20] mb-2">User submissions</h2><p>When you submit a form, you agree to provide accurate information and consent to be contacted regarding your enquiry.</p></section>
          <section><h2 className="text-2xl font-bold text-[#1a2e20] mb-2">Intellectual property</h2><p>Site content, branding, and design are owned by EduNest or used with permission. You may not copy or reuse content for commercial purposes without permission.</p></section>
          <section><h2 className="text-2xl font-bold text-[#1a2e20] mb-2">Contact</h2><p>For questions about these terms, please use the <Link href="/counselling" className="text-[#1f5c3a] font-semibold hover:underline">counselling form</Link>.</p></section>
        </div>
      </div>
    </main>
  );
}
