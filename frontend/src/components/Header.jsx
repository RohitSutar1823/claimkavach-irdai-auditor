import React, { useState } from 'react';
import { ShieldCheck, Cloud, Server, ExternalLink, Info, CheckCircle2 } from 'lucide-react';

export default function Header({ onOpenArchitecture }) {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
        {/* Brand Logo & Name */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/20 ring-2 ring-emerald-400/30">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-emerald-400 bg-clip-text text-transparent">
                ClaimKavach
              </span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                IRDAI Auditor
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Indian Hospital Bill & TPA Insurance Claim Deductions Auditor
            </p>
          </div>
        </div>

        {/* Hackathon & AWS Badges */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          <div className="hidden md:flex items-center space-x-2 text-xs bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/60 text-slate-300">
            <span className="inline-block w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            <span className="font-medium text-slate-200">AWS Campus to Cloud</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-400">Techfest, IIT Bombay</span>
          </div>

          <button
            onClick={onOpenArchitecture}
            className="inline-flex items-center space-x-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 active:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-200 transition-colors shadow-sm"
            title="View AWS Serverless Architecture"
          >
            <Cloud className="w-3.5 h-3.5 text-emerald-400" />
            <span>AWS Stack</span>
          </button>
        </div>
      </div>
    </header>
  );
}
