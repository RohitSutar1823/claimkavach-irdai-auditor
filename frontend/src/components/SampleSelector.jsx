import React from 'react';
import { PlayCircle, FileText, AlertTriangle, ShieldCheck, Printer, Sparkles, ArrowRight } from 'lucide-react';

export default function SampleSelector({ onSelectSample, activeSampleId, isAuditing }) {
  const openSampleBill = () => {
    // Open the printable HTML invoice in a new tab
    window.open('/samples/sample_mumbai_hospital_bill.html', '_blank');
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm mb-6">
      
      {/* Prominent PII & Synthetic Data Banner */}
      <div className="mb-4 p-2.5 px-3.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
          <span className="font-extrabold tracking-tight">Synthetic Demo Data — No Real PII</span>
        </div>
        <span className="text-[11px] text-emerald-800 bg-white/90 px-2.5 py-0.5 rounded-full border border-emerald-200 font-medium self-start sm:self-auto">
          DPDP Act 2023 Compliant • Fictitious Indian Patient & Hospital Profiles
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <h2 className="text-base font-bold text-slate-900 tracking-tight">
              1-Click Instant Synthetic Demos (Built for Hackathon Judges)
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Test the full extraction, deterministic IRDAI audit, ₹ math, and dispute toolkit in under 2 seconds.
          </p>
        </div>

        {/* View / Print Synthetic Bill Button */}
        <button
          onClick={openSampleBill}
          className="inline-flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-700 rounded-lg transition-colors border border-slate-200 self-start sm:self-auto shrink-0"
          title="Open printable A4 hospital bill to test manual drag-and-drop upload"
        >
          <Printer className="w-3.5 h-3.5 text-slate-600" />
          <span>View/Print Sample Bill (A4 PDF)</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Case A */}
        <div
          onClick={() => !isAuditing && onSelectSample('case-mumbai-dengue-surgery')}
          className={`relative group rounded-xl p-4.5 border-2 transition-all cursor-pointer text-left ${
            activeSampleId === 'case-mumbai-dengue-surgery'
              ? 'border-emerald-500 bg-emerald-50/40 shadow-sm ring-1 ring-emerald-500/30'
              : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50/60 bg-white'
          }`}
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
              ⭐ Recommended for Judges
            </span>
            <span className="text-[10px] font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
              Synthetic Demo • No Real PII
            </span>
          </div>

          <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
            Case A: Mumbai Multi-Specialty Dengue / Laparoscopy Bill
          </h3>

          <div className="flex items-baseline space-x-2 my-2">
            <span className="text-xl font-extrabold text-slate-900">₹1,48,500</span>
            <span className="text-xs text-rose-600 font-semibold bg-rose-50 px-2 py-0.5 rounded">
              ₹56,000 Disputable
            </span>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed mb-3">
            <strong>Apex Multispecialty Hospital:</strong> Contains 7 unbundled IRDAI non-payables (gloves, RMO, diet, sanitizer, admission fee) + <strong>Room Rent sub-limit clash</strong> (₹7,500/day billed vs ₹5,000 cap triggering 33.3% proportionate deduction risk).
          </p>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs font-semibold text-emerald-600 group-hover:text-emerald-700">
            <span className="flex items-center space-x-1">
              <PlayCircle className="w-3.5 h-3.5" />
              <span>Audit Case A Now</span>
            </span>
            <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Case B */}
        <div
          onClick={() => !isAuditing && onSelectSample('case-cardiac-tpa-partial')}
          className={`relative group rounded-xl p-4.5 border-2 transition-all cursor-pointer text-left ${
            activeSampleId === 'case-cardiac-tpa-partial'
              ? 'border-emerald-500 bg-emerald-50/40 shadow-sm ring-1 ring-emerald-500/30'
              : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50/60 bg-white'
          }`}
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
              Cardiac / Ortho Case
            </span>
            <span className="text-[10px] font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
              Synthetic Demo • No Real PII
            </span>
          </div>

          <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
            Case B: Bengaluru Cardiac Cashless TPA Partial Approval
          </h3>

          <div className="flex items-baseline space-x-2 my-2">
            <span className="text-xl font-extrabold text-slate-900">₹2,85,000</span>
            <span className="text-xs text-rose-600 font-semibold bg-rose-50 px-2 py-0.5 rounded">
              ₹25,100 Disputable
            </span>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed mb-3">
            <strong>CareWell Heart Institute:</strong> Cashless claim with unbundled OT surgical drapes, electrosurgical cautery plates, CSSD sterilization charges, and unindicated duplicate lab investigations.
          </p>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs font-semibold text-emerald-600 group-hover:text-emerald-700">
            <span className="flex items-center space-x-1">
              <PlayCircle className="w-3.5 h-3.5" />
              <span>Audit Case B Now</span>
            </span>
            <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
}
