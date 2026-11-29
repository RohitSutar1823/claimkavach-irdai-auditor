import React from 'react';
import { AlertTriangle, CheckCircle2, TrendingDown, HelpCircle, ShieldAlert, ArrowRight } from 'lucide-react';

export default function ProportionateDeductionCard({ proportionateDeduction }) {
  if (!proportionateDeduction) return null;

  const fmt = (num) => '₹' + Number(num || 0).toLocaleString('en-IN');

  const {
    hasViolation,
    billedRent,
    roomRentCap,
    durationDays,
    excessRentPerDay,
    totalDirectRoomExcess,
    cutPercentage,
    associatedChargesSum,
    estimatedProportionateCut,
    totalImpact,
    advice
  } = proportionateDeduction;

  if (!hasViolation) {
    return (
      <div className="bg-emerald-50/50 border border-emerald-200 rounded-2xl p-4 sm:p-5 mb-6 flex items-start space-x-3 text-xs">
        <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700 shrink-0 mt-0.5">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-emerald-950 text-sm">
            Room Rent Sub-Limit Check: Passed (No Proportionate Deductions)
          </h3>
          <p className="text-emerald-800 mt-1 leading-relaxed">
            Your billed room rent of {fmt(billedRent)}/day is within or equal to your insurance policy limit of {fmt(roomRentCap)}/day. The TPA cannot levy proportionate deductions on your doctor consultation, surgery, or OT charges.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-amber-50/80 via-white to-amber-50/30 border-2 border-amber-300 rounded-2xl p-5 sm:p-6 mb-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 rounded-lg bg-amber-500 text-white">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-amber-950 tracking-tight">
            Critical Alert: Room Rent Sub-Limit Clash Triggered!
          </h3>
        </div>
        <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 self-start sm:self-auto">
          {cutPercentage.toFixed(1)}% Proportionate Cut
        </span>
      </div>

      <p className="text-xs text-amber-900 leading-relaxed mb-4">
        You chose a room at <strong>{fmt(billedRent)}/day</strong>, but your insurance policy caps room rent at <strong>{fmt(roomRentCap)}/day</strong>. Under Indian health insurance clauses, this does NOT just deduct the room rent difference — the TPA cuts <strong>{cutPercentage.toFixed(1)}%</strong> across ALL associated doctor visits, surgery, OT, and anesthesia fees!
      </p>

      {/* Two-part Financial Impact Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4 text-xs">
        
        {/* Direct Excess */}
        <div className="p-3 rounded-xl bg-white border border-amber-200">
          <div className="text-[11px] text-slate-500 font-medium">1. Direct Room Excess</div>
          <div className="text-base font-extrabold text-slate-900 mt-0.5">
            {fmt(totalDirectRoomExcess)}
          </div>
          <div className="text-[10px] text-slate-400 mt-1">
            {fmt(excessRentPerDay)}/day × {durationDays} Days
          </div>
        </div>

        {/* Associated Proportionate Cut */}
        <div className="p-3 rounded-xl bg-white border border-amber-200">
          <div className="text-[11px] text-slate-500 font-medium">2. Associated Medical Cut</div>
          <div className="text-base font-extrabold text-amber-700 mt-0.5">
            {fmt(estimatedProportionateCut)}
          </div>
          <div className="text-[10px] text-slate-400 mt-1">
            {cutPercentage.toFixed(1)}% cut on {fmt(associatedChargesSum)} doctor/OT fees
          </div>
        </div>

        {/* Total Impact */}
        <div className="p-3 rounded-xl bg-amber-500 text-white shadow-sm">
          <div className="text-[11px] text-amber-100 font-semibold">Total Financial Shock</div>
          <div className="text-lg font-black text-white mt-0.5">
            {fmt(totalImpact)}
          </div>
          <div className="text-[10px] text-amber-100 mt-1">
            Direct excess + proportionate deduction
          </div>
        </div>

      </div>

      {/* Practical Advice & IRDAI Legal Shield */}
      <div className="p-3.5 rounded-xl bg-amber-100/60 border border-amber-200 text-xs text-amber-950 flex items-start space-x-2.5">
        <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <strong className="text-amber-900 font-bold">Actionable Defense Strategy:</strong>
          <ul className="list-disc list-inside mt-1 space-y-0.5 text-amber-900/90 text-[11.5px]">
            <li>Before final discharge payment, request the hospital billing desk to re-issue the bill with a room tariff adjustment or package discount.</li>
            <li><strong>Legal Protection:</strong> Under IRDAI Circular <code className="bg-amber-200/80 px-1 py-0.2 rounded font-mono text-[10px]">IRDAI/HLT/REG/CIR/194/07/2020</code>, insurers/TPAs are legally <strong>prohibited</strong> from applying proportionate deduction to medicines, pharmacy, implants, and pathology tests!</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
