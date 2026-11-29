import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, Settings2, Shield, AlertCircle, CheckCircle, ArrowRight } from 'lucide-react';

export default function UploadZone({ onAuditFile, isAuditing }) {
  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [showPolicySettings, setShowPolicySettings] = useState(false);
  const [fileError, setFileError] = useState(null);

  // Policy parameter inputs
  const [roomRentLimit, setRoomRentLimit] = useState('5000');
  const [sumInsured, setSumInsured] = useState('500000');
  const [coPay, setCoPay] = useState('0');
  const [insurerName, setInsurerName] = useState('Star Health & Allied Insurance');
  const [tpaName, setTpaName] = useState('Medi Assist TPA');

  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const validateAndSetFile = (file) => {
    setFileError(null);
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setFileError('File size exceeds the 5 MB AWS Free Tier limit. Please upload a smaller file.');
      return;
    }

    const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp', 'text/plain'];
    if (file.type && !validTypes.includes(file.type) && !file.name.endsWith('.pdf')) {
      setFileError('Supported formats: PDF, JPEG, PNG, or TXT (max 5 MB).');
      return;
    }

    setSelectedFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const handleStartAudit = () => {
    if (!selectedFile) return;

    const policyData = {
      roomRentLimitPerDay: Number(roomRentLimit) || 5000,
      sumInsured: Number(sumInsured) || 500000,
      coPayPercentage: Number(coPay) || 0,
      insurerName,
      tpaName
    };

    onAuditFile(selectedFile, policyData);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm mb-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-bold text-slate-900 tracking-tight">
          Upload Hospital Bill & Policy Details
        </h2>
        <button
          type="button"
          onClick={() => setShowPolicySettings(!showPolicySettings)}
          className="inline-flex items-center space-x-1 text-xs font-semibold text-slate-600 hover:text-emerald-700 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-md transition-colors"
        >
          <Settings2 className="w-3.5 h-3.5" />
          <span>{showPolicySettings ? 'Hide Policy Settings' : 'Customize Policy Clauses'}</span>
        </button>
      </div>

      {/* Drag & Drop Box */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-6 sm:p-8 text-center cursor-pointer transition-all ${
          dragOver
            ? 'border-emerald-500 bg-emerald-50/50'
            : selectedFile
            ? 'border-emerald-400 bg-emerald-50/20'
            : 'border-slate-300 hover:border-slate-400 bg-slate-50/50 hover:bg-slate-50'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,image/png,image/jpeg,image/webp,.txt"
          onChange={handleFileChange}
          className="hidden"
        />

        {selectedFile ? (
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mb-2">
              <CheckCircle className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-slate-900">{selectedFile.name}</p>
            <p className="text-xs text-slate-500 mt-0.5">
              {(selectedFile.size / 1024).toFixed(1)} KB • Ready to audit
            </p>
            <span className="text-[11px] text-emerald-700 font-medium underline mt-2">
              Click to replace file
            </span>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mb-2">
              <UploadCloud className="w-6 h-6" />
            </div>
            <p className="text-sm font-semibold text-slate-800">
              Drop Hospital Bill here, or <span className="text-emerald-600 font-bold">Browse</span>
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Supports PDF, JPG, PNG, or TXT • Max 5 MB (AWS Free Tier compliant)
            </p>
          </div>
        )}
      </div>

      {fileError && (
        <div className="mt-3 p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{fileError}</span>
        </div>
      )}

      {/* Optional Policy Clause Parameters */}
      {showPolicySettings && (
        <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200 animate-in fade-in duration-150">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
            Policy Clause & TPA Parameters (Optional)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block text-slate-600 font-medium mb-1">
                Room Rent Limit (₹ / day)
              </label>
              <input
                type="number"
                value={roomRentLimit}
                onChange={(e) => setRoomRentLimit(e.target.value)}
                placeholder="5000"
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
              />
              <span className="text-[10px] text-slate-400">Triggers proportionate deduction if bill exceeds this</span>
            </div>

            <div>
              <label className="block text-slate-600 font-medium mb-1">
                Sum Insured (₹)
              </label>
              <input
                type="number"
                value={sumInsured}
                onChange={(e) => setSumInsured(e.target.value)}
                placeholder="500000"
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
              />
              <span className="text-[10px] text-slate-400">Base coverage limit</span>
            </div>

            <div>
              <label className="block text-slate-600 font-medium mb-1">
                Co-pay Percentage (%)
              </label>
              <input
                type="number"
                value={coPay}
                onChange={(e) => setCoPay(e.target.value)}
                placeholder="0"
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
              />
              <span className="text-[10px] text-slate-400">Senior citizen / zonal co-pay</span>
            </div>

            <div>
              <label className="block text-slate-600 font-medium mb-1">
                Insurance Provider Name
              </label>
              <input
                type="text"
                value={insurerName}
                onChange={(e) => setInsurerName(e.target.value)}
                placeholder="Star Health / HDFC ERGO"
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-slate-600 font-medium mb-1">
                TPA Name (Third Party Administrator)
              </label>
              <input
                type="text"
                value={tpaName}
                onChange={(e) => setTpaName(e.target.value)}
                placeholder="Medi Assist / Paramount / Vidal Health"
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* Action Footer */}
      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center space-x-2 text-[11px] text-slate-500">
          <Shield className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span>Short-lived temporary processing • Auto-deleted via S3 1-day lifecycle</span>
        </div>

        <button
          type="button"
          disabled={!selectedFile || isAuditing}
          onClick={handleStartAudit}
          className={`inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl font-bold text-xs tracking-wide transition-all shadow-md ${
            !selectedFile || isAuditing
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
              : 'bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white shadow-emerald-500/20'
          }`}
        >
          <span>Audit Uploaded Bill</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
