import React from 'react';
import { X, Cloud, Cpu, Database, HardDrive, Shield, CheckCircle, Zap } from 'lucide-react';
import { isLocalMock } from '../services/api';

export default function AwsArchitectureBanner({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl max-w-3xl w-full p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <Cloud className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">
              AWS Serverless Architecture & Tech Stack
            </h3>
            <p className="text-xs text-slate-400">
              AWS Campus to Cloud Hackathon (Techfest, IIT Bombay) — 100% Free Tier Friendly
            </p>
          </div>
        </div>

        {/* Current Execution Mode Indicator */}
        <div className="mb-6 p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className={`w-2.5 h-2.5 rounded-full ${isLocalMock ? 'bg-amber-400' : 'bg-emerald-400'} animate-pulse`}></span>
            <span className="text-xs font-semibold text-slate-200">
              Active Mode: {isLocalMock ? 'Local Deterministic (Simulated & Fast Demo)' : 'Live AWS Cloud Backend'}
            </span>
          </div>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-700 text-slate-300 font-mono">
            {isLocalMock ? 'VITE_API_MODE=local-mock' : 'VITE_API_MODE=aws'}
          </span>
        </div>

        {/* 5-Step Pipeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-6 text-xs">
          
          <div className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/60 flex items-start space-x-3">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 shrink-0">
              <HardDrive className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-slate-200">1. Amazon S3 Storage</div>
              <div className="text-slate-400 mt-0.5">
                Presigned direct upload URLs with 5 MB file size limit and strict 24-hour lifecycle auto-deletion for patient privacy.
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/60 flex items-start space-x-3">
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 shrink-0">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-slate-200">2. Amazon Bedrock (Nova Lite)</div>
              <div className="text-slate-400 mt-0.5">
                Converse API using <code className="text-purple-300">us.amazon.nova-lite-v1:0</code> for multimodal bill JSON extraction, capped at 1,500 tokens.
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/60 flex items-start space-x-3">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-slate-200">3. AWS Lambda & API Gateway</div>
              <div className="text-slate-400 mt-0.5">
                Serverless HTTP API (v2) routes to Node.js 20.x Lambda functions with least-privilege IAM policies.
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/60 flex items-start space-x-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-slate-200">4. Amazon DynamoDB</div>
              <div className="text-slate-400 mt-0.5">
                On-Demand tables: <code className="text-emerald-300">ClaimKavach_IrdaiRules</code> (40+ rules) and <code className="text-emerald-300">ClaimKavach_Audits</code>.
              </div>
            </div>
          </div>

        </div>

        {/* Deterministic Guardrail Callout */}
        <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-800/50 text-xs text-emerald-200 flex items-start space-x-2.5 mb-5">
          <Shield className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-white">Strict Financial Determinism:</strong> All ₹ sums, IRDAI List matching, and Room Rent Proportionate Deductions are calculated via deterministic JavaScript algorithms — zero financial hallucination.
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors"
          >
            Close Overview
          </button>
        </div>

      </div>
    </div>
  );
}
