"use client";

import { useState } from "react";

type Props = {
  schoolName?: string;
  schoolSlug?: string;
  sourcePage?: string;
  compact?: boolean;
  title?: string;
  subtitle?: string;
};

const initial = {
  parentName: "",
  phone: "",
  email: "",
  city: "",
  studentClass: "",
  budget: "",
  board: "",
  message: "",
};

export function CounsellorLeadForm({
  schoolName,
  schoolSlug,
  sourcePage,
  compact = false,
  title = "Talk to a Counsellor",
  subtitle = "Get a free shortlist, fee guidance, and admission support from an EduNest counsellor.",
}: Props) {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          schoolName: schoolName || "",
          schoolSlug: schoolSlug || "",
          sourcePage: sourcePage || (typeof window !== "undefined" ? window.location.pathname : ""),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("success");
      setForm(initial);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div className={compact ? "" : "card p-8 bg-white"}>
        <div className="rounded-2xl bg-[#e8f3ec] border border-[#cde5d5] p-6">
          <div className="w-12 h-12 rounded-full bg-[#1f5c3a] text-white flex items-center justify-center text-xl font-bold mb-4">✓</div>
          <h3 className="text-2xl font-bold text-[#1a2e20]">Request received</h3>
          <p className="mt-2 text-[#4a5a4e] leading-7">
            Thank you{form.parentName ? `, ${form.parentName}` : ""}. An EduNest counsellor will contact you shortly to help{schoolName ? ` with ${schoolName}` : " you shortlist the right schools"}.
          </p>
          <button type="button" className="btn-secondary mt-5" onClick={() => setStatus("idle")}>Submit another request</button>
        </div>
      </div>
    );
  }

  const field = "input";
  return (
    <div className={compact ? "" : "card p-8 bg-white"}>
      <div className="mb-6">
        <span className="section-kicker">Free counselling</span>
        <h2 className="text-2xl md:text-3xl font-bold text-[#1a2e20] mt-3">{title}</h2>
        <p className="mt-2 text-[#5f6f64] leading-7">{subtitle}</p>
        {schoolName && (
          <p className="mt-3 text-sm font-semibold text-[#1f5c3a]">Enquiry for: {schoolName}</p>
        )}
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="block text-sm font-semibold text-[#3f4d43] mb-1.5">Parent name *</span>
            <input className={field} required value={form.parentName} onChange={(e) => setForm({ ...form, parentName: e.target.value })} placeholder="Your full name" autoComplete="name" />
          </label>
          <label className="block">
            <span className="block text-sm font-semibold text-[#3f4d43] mb-1.5">Mobile number *</span>
            <input className={field} required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 XXXXX XXXXX" autoComplete="tel" inputMode="tel" />
          </label>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="block text-sm font-semibold text-[#3f4d43] mb-1.5">Email (optional)</span>
            <input className={field} type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" autoComplete="email" />
          </label>
          <label className="block">
            <span className="block text-sm font-semibold text-[#3f4d43] mb-1.5">City</span>
            <input className={field} value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="e.g. Mumbai, Delhi" autoComplete="address-level2" />
          </label>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          <label className="block">
            <span className="block text-sm font-semibold text-[#3f4d43] mb-1.5">Child&apos;s class</span>
            <select className={field} value={form.studentClass} onChange={(e) => setForm({ ...form, studentClass: e.target.value })}>
              <option value="">Select class</option>
              {["Class 1","Class 2","Class 3","Class 4","Class 5","Class 6","Class 7","Class 8","Class 9","Class 10","Class 11","Class 12"].map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="block text-sm font-semibold text-[#3f4d43] mb-1.5">Preferred board</span>
            <select className={field} value={form.board} onChange={(e) => setForm({ ...form, board: e.target.value })}>
              <option value="">Any board</option>
              <option value="CBSE">CBSE</option>
              <option value="ICSE">ICSE (CISCE)</option>
              <option value="IB">IB</option>
              <option value="Cambridge IGCSE">Cambridge IGCSE</option>
              <option value="State Board">State Board</option>
            </select>
          </label>
          <label className="block">
            <span className="block text-sm font-semibold text-[#3f4d43] mb-1.5">Annual budget</span>
            <select className={field} value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })}>
              <option value="">Select budget</option>
              <option value="Under ₹5 lakh">Under ₹5 lakh</option>
              <option value="₹5-10 lakh">₹5–10 lakh</option>
              <option value="₹10-15 lakh">₹10–15 lakh</option>
              <option value="Above ₹15 lakh">Above ₹15 lakh</option>
              <option value="Need guidance">Need guidance</option>
            </select>
          </label>
        </div>
        <label className="block">
          <span className="block text-sm font-semibold text-[#3f4d43] mb-1.5">What do you need help with? (optional)</span>
          <textarea className={`${field} min-h-28`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us about preferred location, entrance exams, hostel needs, etc." />
        </label>

        {error && <p className="text-sm text-[#b44] bg-[#fff5f5] border border-[#f2d7d7] rounded-lg px-4 py-3">{error}</p>}

        <button type="submit" disabled={status === "loading"} className="btn-primary w-full sm:w-auto !px-8 disabled:opacity-70 disabled:cursor-not-allowed">
          {status === "loading" ? "Submitting..." : "Get Free Counselling"}
        </button>
        <p className="text-xs text-[#7a877e] leading-5">
          By submitting, you agree to be contacted by EduNest counsellors about school shortlisting and admissions guidance. We do not publish your details.
        </p>
      </form>
    </div>
  );
}
