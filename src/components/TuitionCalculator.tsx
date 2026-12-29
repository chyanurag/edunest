"use client";

import { useState } from "react";
import { formatMoney } from "@/lib/format";

export function TuitionCalculator({
  tuition,
  boardingFee,
  aidAvailable,
  avgAidPercent,
}: {
  tuition: number;
  boardingFee: number;
  aidAvailable: boolean;
  avgAidPercent: number;
}) {
  const [aidPercent, setAidPercent] = useState(aidAvailable ? Math.min(avgAidPercent || 30, 100) : 0);
  const total = tuition + boardingFee;
  const discount = Math.round((total * aidPercent) / 100);
  const net = total - discount;

  return (
    <div className="card p-8 bg-white">
      <h2 className="text-2xl font-bold text-[#1a2e20] mb-2">Interactive fee & scholarship estimator</h2>
      <p className="text-[#6b7c6f] text-sm mb-6">
        Adjust the scholarship or fee-concession percentage to estimate how financial aid could reduce your family&apos;s total annual fees (tuition + hostel).
      </p>
      <label htmlFor="aid-slider" className="flex items-center justify-between text-sm font-semibold text-[#3f4d43] mb-2">
        <span>Scholarship / fee concession (% of total fees)</span>
        <span className="text-[#1f5c3a] text-lg font-bold">{aidPercent}%</span>
      </label>
      <input
        id="aid-slider"
        type="range"
        min={0}
        max={100}
        step={5}
        value={aidPercent}
        onChange={(e) => setAidPercent(Number(e.target.value))}
        className="w-full accent-[#1f5c3a] cursor-pointer"
      />
      <div className="grid sm:grid-cols-3 gap-4 mt-6">
        <div className="rounded-xl bg-[#fbfaf7] border border-[#eeeae1] p-4">
          <div className="text-xs text-[#6b7c6f] font-semibold uppercase tracking-wide">Annual fees (before aid)</div>
          <div className="text-xl font-bold text-[#1a2e20] mt-1">{formatMoney(total)}</div>
        </div>
        <div className="rounded-xl bg-[#fbfaf7] border border-[#eeeae1] p-4">
          <div className="text-xs text-[#6b7c6f] font-semibold uppercase tracking-wide">Scholarship savings</div>
          <div className="text-xl font-bold text-[#c89b3c] mt-1">&minus;{formatMoney(discount)}</div>
        </div>
        <div className="rounded-xl bg-[#e8f3ec] border border-[#cde5d5] p-4">
          <div className="text-xs text-[#1f5c3a] font-semibold uppercase tracking-wide">Estimated fees to pay</div>
          <div className="text-xl font-bold text-[#1f5c3a] mt-1">{formatMoney(net)}</div>
        </div>
      </div>
      <p className="mt-4 text-xs text-[#7a877e] leading-5">
        Illustrative estimate only (in INR). Actual scholarships and sibling/merit concessions are awarded at the school&apos;s discretion after reviewing your application and income documents.
      </p>
    </div>
  );
}
