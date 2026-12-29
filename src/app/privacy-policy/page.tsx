import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how EduNest collects and uses information submitted through counselling and enquiry forms.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-[#fbfaf7]">
      <div className="container-shell py-14 max-w-4xl">
        <nav aria-label="Breadcrumb" className="text-sm text-[#6b7c6f] mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-[#1f5c3a]">Home</Link><span>›</span><span className="text-[#3f4d43]">Privacy Policy</span>
        </nav>
        <h1 className="text-4xl font-bold text-[#1a2e20] tracking-tight">Privacy Policy</h1>
        <p className="mt-4 text-[#5f6f64] leading-8">EduNest respects your privacy. This page explains what information we collect when you use our website and counselling form.</p>
        <div className="mt-8 space-y-8 text-[#3f4d43] leading-8">
          <section><h2 className="text-2xl font-bold text-[#1a2e20] mb-2">Information we collect</h2><p>When you submit a counselling request, we may collect your name, phone number, email address, city, child&apos;s class, budget preference, board preference, selected school, and message. We also collect basic technical logs needed to operate the website.</p></section>
          <section><h2 className="text-2xl font-bold text-[#1a2e20] mb-2">How we use information</h2><p>We use your information to respond to counselling requests, provide school shortlisting guidance, improve our service, and maintain site security. We do not publish your personal contact details on public school profiles.</p></section>
          <section><h2 className="text-2xl font-bold text-[#1a2e20] mb-2">Data sharing</h2><p>We do not sell personal data. Information may be shared only with service providers or school/admissions partners when needed to fulfil your requested counselling or admission guidance, or when required by law.</p></section>
          <section><h2 className="text-2xl font-bold text-[#1a2e20] mb-2">Your choices</h2><p>You can request access, correction, or deletion of your submitted enquiry by contacting us through the counselling page. For general questions, use the <Link href="/counselling" className="text-[#1f5c3a] font-semibold hover:underline">Talk to a Counsellor</Link> form.</p></section>
          <section><h2 className="text-2xl font-bold text-[#1a2e20] mb-2">Updates</h2><p>We may update this policy from time to time. The latest version will be available at {absoluteUrl('/privacy-policy')}.</p></section>
        </div>
      </div>
    </main>
  );
}
