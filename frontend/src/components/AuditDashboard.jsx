import React from 'react';
import { IndianRupee, ShieldAlert, AlertTriangle, CheckCircle, FileText, Building2, Calendar, User, Sparkles } from 'lucide-react';

export default function AuditDashboard({ auditData, onOpenLetters }) {
  if (!auditData) return null;

  const {
    patientName,
    hospitalName,
    billNumber,
    admissionDate,
    dischargeDate,
    durationDays,
    roomCategory,
    metrics = {},
    executionMode
  } = auditData;

  const fmt = (num) => '₹' + Number(num || 0).toLocaleString('en-IN');

  return (
    <div className="mb-6 space-y-4">
      {/* Patient & Hospital Info Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Audit Completed
              </span>
              <span className="text-xs text-slate-400">
                ID: {auditData.auditId}
              </span>
              {executionMode && (
                <span className="text-[11px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                  {executionMode}
                </span>
              )}
            </div>
            <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center space-x-2">
              <span>{hospitalName}</span>
            </h2>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300 pt-1">
              <span className="flex items-center space-x-1">
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span>Patient: <strong>{patientName}</strong></span>
              </span>
              <span className="flex items-center space-x-1">
                <FileText className="w-3.5 h-3.5 text-slate-400" />
                <span>Bill #: <strong>{billNumber}</strong></span>
              </span>
              <span className="flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Stay: {admissionDate} to {dischargeDate} ({durationDays} Days)</span>
              </span>
              <span className="text-slate-400">
                Ward: <strong className="text-slate-200">{roomCategory}</strong>
              </span>
            </div>
          </div>

          {/* Quick Action: Open Dispute Toolkit */}
          <button
            onClick={onOpenLetters}
            className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-5 py-2.5 rounded-xl font-bold text-xs tracking-wide shadow-lg shadow-emerald-500/20 transition-all self-start lg:self-center shrink-0 ring-2 ring-emerald-400/20"
          >
            <FileText className="w-4 h-4" />
            <span>Generate Ready Dispute Letters</span>
          </button>
        </div>
      </div>

      {/* Top 3 Executive Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Total Billed */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
            Total Billed Hospital Amount
          </div>
          <div className="text-2xl font-black text-slate-900 tracking-tight">
            {fmt(metrics.totalBilledAmount)}
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Gross inpatient invoice presented by hospital
          </p>
        </div>

        {/* Disputable Overcharges (The Hero Metric!) */}
        <div className="bg-gradient-to-br from-rose-50 via-white to-orange-50 rounded-2xl p-5 border-2 border-rose-400 shadow-md relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-rose-800 uppercase tracking-wider flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5 text-rose-600" />
                <span>Total Claim Impact / At Risk</span>
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-600 text-white animate-pulse">
                Save Up To
              </span>
            </div>
            <div className="text-3xl font-black text-rose-700 tracking-tight">
              {fmt(metrics.totalDisputableAmount)}
            </div>
          </div>

          {/* Explicit Sub-figures Breakdown */}
          <div className="mt-3 pt-2.5 border-t border-rose-200/80 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
            <div className="bg-rose-100/70 rounded-lg p-2 border border-rose-200">
              <div className="text-rose-900 font-semibold text-[10.5px]">Direct IRDAI Overcharges (Disputable)</div>
              <div className="text-xs font-black text-rose-800 mt-0.5">{fmt(metrics.redFlaggedAmount)}</div>
              <div className="text-[10px] text-rose-700 font-medium">{metrics.redCount} unbundled items</div>
            </div>
            <div className="bg-amber-100/70 rounded-lg p-2 border border-amber-200">
              <div className="text-amber-900 font-semibold text-[10.5px]">Room Rent Proportionate Exposure</div>
              <div className="text-xs font-black text-amber-800 mt-0.5">{fmt(metrics.amberRiskAmount)}</div>
              <div className="text-[10px] text-amber-700 font-medium">{metrics.amberCount} items affected</div>
            </div>
          </div>
        </div>

        {/* Legitimate Payable */}
        <div className="bg-emerald-50/60 rounded-2xl p-5 border border-emerald-200 shadow-sm relative overflow-hidden">
          <div className="text-xs font-semibold text-emerald-800 uppercase tracking-wider mb-1">
            Legitimate Payable Amount
          </div>
          <div className="text-2xl font-black text-emerald-900 tracking-tight">
            {fmt(metrics.greenPayableAmount)}
          </div>
          <p className="text-xs text-emerald-700 mt-1">
            Fair claim amount after reversing unbundled items
          </p>
        </div>

      </div>

      {/* 3 Risk Tiers Breakdown Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        
        {/* Red Tier */}
        <div className="bg-white rounded-xl p-3.5 border-l-4 border-l-rose-500 border border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-rose-100 text-rose-700">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-800">Red: IRDAI Non-Payable</div>
              <div className="text-[11px] text-slate-500">Unbundled & Subsumed</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-extrabold text-rose-600">{fmt(metrics.redFlaggedAmount)}</div>
            <div className="text-[10px] font-semibold text-slate-400">{metrics.redCount} items</div>
          </div>
        </div>

        {/* Amber Tier */}
        <div className="bg-white rounded-xl p-3.5 border-l-4 border-l-amber-500 border border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-amber-100 text-amber-700">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-800">Amber: Room Rent Risk</div>
              <div className="text-[11px] text-slate-500">Proportionate Deduction</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-extrabold text-amber-600">{fmt(metrics.amberRiskAmount)}</div>
            <div className="text-[10px] font-semibold text-slate-400">{metrics.amberCount} items affected</div>
          </div>
        </div>

        {/* Green Tier */}
        <div className="bg-white rounded-xl p-3.5 border-l-4 border-l-emerald-500 border border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-emerald-100 text-emerald-700">
              <CheckCircle className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-800">Green: Verified Payable</div>
              <div className="text-[11px] text-slate-500">Compliant with IRDAI</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-extrabold text-emerald-600">
              {metrics.greenCount} items
            </div>
            <div className="text-[10px] font-semibold text-slate-400">Medically Valid</div>
          </div>
        </div>

      </div>
    </div>
  );
}
