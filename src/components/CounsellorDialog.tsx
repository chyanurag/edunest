"use client";

import { useEffect, useState } from "react";
import { CounsellorLeadForm } from "./CounsellorLeadForm";

export function CounsellorDialog({
  schoolName,
  schoolSlug,
  sourcePage,
  buttonLabel = "Talk to a Counsellor",
  buttonClassName = "btn-primary w-full",
  buttonId,
}: {
  schoolName?: string;
  schoolSlug?: string;
  sourcePage?: string;
  buttonLabel?: string;
  buttonClassName?: string;
  buttonId?: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button id={buttonId} type="button" onClick={() => setOpen(true)} className={buttonClassName}>
        {buttonLabel}
      </button>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Talk to a Counsellor">
          <div className="absolute inset-0 bg-[#16261b]/60 backdrop-blur-[2px]" onClick={() => setOpen(false)} />
          <div className="relative w-full max-w-3xl max-h-[calc(100vh-2rem)] overflow-y-auto rounded-2xl bg-[#fbfaf7] shadow-2xl border border-[#e6e1d8]">
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#fbfaf7]/95 backdrop-blur border-b border-[#e6e1d8] rounded-t-2xl">
              <div className="font-bold text-[#1a2e20]">EduNest Counselling</div>
              <button type="button" onClick={() => setOpen(false)} className="p-2 rounded-lg hover:bg-[#f0ede6] text-[#3f4d43]" aria-label="Close">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6 6 18"/></svg>
              </button>
            </div>
            <div className="p-6 md:p-8">
              <CounsellorLeadForm schoolName={schoolName} schoolSlug={schoolSlug} sourcePage={sourcePage} compact />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
