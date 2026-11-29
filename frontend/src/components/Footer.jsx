import React from 'react';
import { Shield, Lock, Award, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 text-xs py-10 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center space-x-2 text-white font-bold text-sm">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>ClaimKavach (क्लेम कवच)</span>
            </div>
            <p className="text-slate-400 text-xs mt-1">
              Indian Hospital Bill & TPA Insurance Claim Deductions Auditor
            </p>
          </div>

          <div className="flex items-center space-x-2 text-xs bg-slate-800/80 px-3.5 py-2 rounded-xl border border-slate-700 text-slate-300">
            <Award className="w-4 h-4 text-amber-400 shrink-0" />
            <span>AWS Campus to Cloud Hackathon — Techfest, IIT Bombay</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-[11px] leading-relaxed text-slate-400">
          <div>
            <h4 className="text-slate-200 font-semibold mb-1 flex items-center space-x-1.5">
              <span>IRDAI Regulatory Alignment</span>
            </h4>
            <p>
              Audits line items against the <strong>IRDAI Master Circular on Standardization of Health Insurance Contracts (Annexure I)</strong> covering List I (Non-Payables), List II (Room Subsumed), List III (Procedure Subsumed), and List IV (Treatment Subsumed).
            </p>
          </div>

          <div>
            <h4 className="text-slate-200 font-semibold mb-1 flex items-center space-x-1.5">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Patient Privacy & Zero PII Retention</span>
            </h4>
            <p>
              Documents are processed directly in your browser or uploaded to an Amazon S3 bucket with a strict <strong>1-day auto-deletion lifecycle rule</strong>. No Aadhaar, PAN, or health records are permanently retained.
            </p>
          </div>

          <div>
            <h4 className="text-slate-200 font-semibold mb-1 flex items-center space-x-1.5">
              <span>AWS Free Tier Serverless Architecture</span>
            </h4>
            <p>
              Built using Amazon API Gateway HTTP API, AWS Lambda (Node.js 20.x), Amazon Bedrock Nova Lite (<code className="text-purple-300">us.amazon.nova-lite-v1:0</code>), Amazon S3, and Amazon DynamoDB On-Demand.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 text-center text-slate-500 text-[10px]">
          © {new Date().getFullYear()} ClaimKavach. Developed for Techfest IIT Bombay Hackathon. Synthetic data used for demonstrations.
        </div>

      </div>
    </footer>
  );
}
