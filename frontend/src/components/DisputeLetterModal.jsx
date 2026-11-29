import React, { useState } from 'react';
import { X, Copy, Check, Download, Printer, FileText, Building, ShieldCheck } from 'lucide-react';

export default function DisputeLetterModal({ isOpen, onClose, disputeLetters, patientName }) {
  if (!isOpen || !disputeLetters) return null;

  const [activeTab, setActiveTab] = useState('hospital'); // 'hospital' | 'tpa'
  const [copied, setCopied] = useState(false);

  const activeContent = activeTab === 'hospital'
    ? disputeLetters.hospitalDeskLetter
    : disputeLetters.tpaOmbudsmanLetter;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadTxt = () => {
    const filename = activeTab === 'hospital'
      ? `Hospital_Dispute_Request_${patientName || 'Patient'}.txt`
      : `TPA_Ombudsman_Grievance_${patientName || 'Patient'}.txt`;

    const blob = new Blob([activeContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>${activeTab === 'hospital' ? 'Hospital Billing Desk Dispute Request' : 'TPA & Insurance Ombudsman Grievance'}</title>
          <style>
            body { font-family: monospace; padding: 40px; white-space: pre-wrap; font-size: 13px; line-height: 1.5; color: #111; }
          </style>
        </head>
        <body>${activeContent}</body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl border border-slate-200 flex flex-col max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 tracking-tight">
                ClaimKavach Dispute Resolution Toolkit
              </h3>
              <p className="text-xs text-slate-500">
                Formal legal drafts citing IRDAI Master Circular & Consumer Rights
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Controls & Action Buttons */}
        <div className="px-5 py-3 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-white">
          {/* Tabs */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveTab('hospital')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center space-x-1.5 ${
                activeTab === 'hospital'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900'
              }`}
            >
              <Building className="w-3.5 h-3.5" />
              <span>1. Hospital Billing Desk Request</span>
            </button>
            <button
              onClick={() => setActiveTab('tpa')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center space-x-1.5 ${
                activeTab === 'tpa'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>2. TPA & Ombudsman Grievance</span>
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopy}
              className="inline-flex items-center space-x-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Text'}</span>
            </button>
            <button
              onClick={handleDownloadTxt}
              className="inline-flex items-center space-x-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download .txt</span>
            </button>
            <button
              onClick={handlePrint}
              className="inline-flex items-center space-x-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>

        {/* Letter Text Preview Area */}
        <div className="p-5 flex-1 overflow-y-auto bg-slate-50/70">
          <div className="p-4 sm:p-5 bg-white border border-slate-200 rounded-xl shadow-xs font-mono text-[11.5px] leading-relaxed text-slate-800 whitespace-pre-wrap select-all">
            {activeContent}
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 px-5 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-[11px] text-slate-500">
          <span>Clean template with privacy placeholders: <code>[Claim ID]</code>, <code>[Mobile Number]</code>.</span>
          <button
            onClick={onClose}
            className="px-3 py-1.5 text-xs font-bold text-slate-700 hover:text-slate-900"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
