import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="container-shell py-28 text-center">
      <p className="text-[#1f5c3a] font-bold uppercase tracking-widest text-sm">Error 404</p>
      <h1 className="text-4xl md:text-5xl font-bold text-[#1a2e20] mt-4">We couldn&apos;t find that page</h1>
      <p className="mt-5 text-[#5f6f64] text-lg max-w-xl mx-auto">
        The school or page you&apos;re looking for may have moved. Try browsing our complete boarding school directory.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/" className="btn-secondary">Go home</Link>
        <Link href="/schools" className="btn-primary">Browse all schools</Link>
      </div>
    </main>
  );
}
