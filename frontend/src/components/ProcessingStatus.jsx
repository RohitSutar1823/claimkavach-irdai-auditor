import React from 'react';
import { CloudUpload, Cpu, ShieldAlert, FileText, CheckCircle2, Loader2 } from 'lucide-react';

export default function ProcessingStatus({ currentStep = 1, statusText = 'Processing audit...' }) {
  const steps = [
    { num: 1, label: 'Upload to S3', icon: CloudUpload, desc: 'Short-lived presigned upload (5 MB limit)' },
    { num: 2, label: 'Bedrock Nova Lite', icon: Cpu, desc: 'Multimodal extraction & line item parsing' },
    { num: 3, label: 'IRDAI Rules & DDB', icon: ShieldAlert, desc: '40+ Non-Payable & Subsumed checks' },
    { num: 4, label: 'Dispute Toolkit', icon: FileText, desc: 'Proportionate math & multilingual drafting' },
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white mb-6 shadow-xl animate-in fade-in duration-200">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2.5">
          <Loader2 className="w-5 h-5 text-emerald-400 animate-spin" />
          <h3 className="text-sm font-bold tracking-tight text-white">
            Auditing Bill Against IRDAI Master Circular & Policy Clauses...
          </h3>
        </div>
        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
          Step {currentStep} of 4
        </span>
      </div>

      <p className="text-xs text-slate-300 font-medium mb-6 bg-slate-800/80 p-2.5 rounded-lg border border-slate-700/60 flex items-center space-x-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span>{statusText}</span>
      </p>

      {/* 4-Step Tracker */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {steps.map((step) => {
          const Icon = step.icon;
          const isDone = currentStep > step.num;
          const isCurrent = currentStep === step.num;

          return (
            <div
              key={step.num}
              className={`p-3.5 rounded-xl border transition-all ${
                isDone
                  ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200'
                  : isCurrent
                  ? 'bg-slate-800 border-emerald-400 text-white shadow-lg ring-1 ring-emerald-400/30'
                  : 'bg-slate-800/40 border-slate-800 text-slate-500'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div
                  className={`p-1.5 rounded-lg ${
                    isDone
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : isCurrent
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-700/50 text-slate-500'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : isCurrent ? (
                  <Loader2 className="w-3.5 h-3.5 text-emerald-400 animate-spin" />
                ) : (
                  <span className="text-[10px] font-mono text-slate-600">{step.num}</span>
                )}
              </div>
              <div className="font-semibold text-xs">{step.label}</div>
              <div className="text-[11px] text-slate-400 mt-0.5 leading-snug">{step.desc}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
