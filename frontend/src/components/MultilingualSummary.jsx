import React, { useState } from 'react';
import { Languages, HelpCircle, CheckCircle2, ArrowRight } from 'lucide-react';

export default function MultilingualSummary({ multilingualSummary }) {
  const [activeLang, setActiveLang] = useState('en');

  if (!multilingualSummary) return null;

  const currentSummary = multilingualSummary[activeLang] || multilingualSummary.en;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 mb-6">
      
      {/* Header & Language Switcher Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-2">
          <Languages className="w-5 h-5 text-emerald-600" />
          <div>
            <h2 className="text-base font-bold text-slate-900 tracking-tight">
              Patient Explainer & Immediate Action Plan
            </h2>
            <p className="text-xs text-slate-500">
              Clear, empathetic breakdown in your preferred language
            </p>
          </div>
        </div>

        {/* Language Tabs */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl self-start sm:self-auto border border-slate-200">
          <button
            onClick={() => setActiveLang('en')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
              activeLang === 'en'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            English
          </button>
          <button
            onClick={() => setActiveLang('hi')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
              activeLang === 'hi'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            हिन्दी
          </button>
          <button
            onClick={() => setActiveLang('mr')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
              activeLang === 'mr'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            मराठी
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="pt-4 space-y-4 text-xs">
        
        {/* Headline callout */}
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
          <div className="font-semibold text-emerald-800 text-[11px] uppercase tracking-wider mb-0.5">
            {currentSummary.title}
          </div>
          <div className="text-sm font-extrabold text-emerald-900">
            {currentSummary.headline}
          </div>
          <div className="text-emerald-700 mt-1">
            {currentSummary.patientGreeting}
          </div>
        </div>

        {/* Key Findings */}
        <div>
          <h3 className="font-bold text-slate-800 uppercase tracking-wider text-[11px] mb-2">
            {activeLang === 'hi'
              ? 'प्रमुख ऑडिट निष्कर्ष (क्या गलत चार्ज किया गया है)'
              : activeLang === 'mr'
              ? 'महत्त्वाचे ऑडिट निष्कर्ष (काय चुकीचे आकारले आहे)'
              : 'Key Audit Findings (What was wrongly billed)'}
          </h3>
          <div className="space-y-2">
            {currentSummary.keyFindings.map((finding, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 leading-relaxed flex items-start space-x-2.5"
              >
                <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 font-bold flex items-center justify-center shrink-0 mt-0.5 text-[10px]">
                  {idx + 1}
                </span>
                <span className="text-xs leading-relaxed">{finding}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Immediate 3 Action Steps at Hospital Billing Desk */}
        <div>
          <h3 className="font-bold text-emerald-900 uppercase tracking-wider text-[11px] mb-2 flex items-center space-x-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>
              {activeLang === 'hi'
                ? 'डिस्चार्ज काउंटर पर तुरंत करने योग्य 3 कदम'
                : activeLang === 'mr'
                ? 'डिस्चार्ज काऊंटरवर त्वरित करायची ३ पावले'
                : '3 Immediate Action Steps at the Hospital Billing Desk'}
            </span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {currentSummary.immediateActionSteps.map((step, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-white border border-slate-200 shadow-xs flex items-start space-x-2"
              >
                <span className="font-extrabold text-emerald-700 shrink-0">#{idx + 1}</span>
                <span className="text-slate-700 text-xs leading-normal">{step}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
