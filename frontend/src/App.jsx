import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SampleSelector from './components/SampleSelector';
import UploadZone from './components/UploadZone';
import ProcessingStatus from './components/ProcessingStatus';
import AuditDashboard from './components/AuditDashboard';
import ProportionateDeductionCard from './components/ProportionateDeductionCard';
import FlaggedItemsTable from './components/FlaggedItemsTable';
import MultilingualSummary from './components/MultilingualSummary';
import DisputeLetterModal from './components/DisputeLetterModal';
import AwsArchitectureBanner from './components/AwsArchitectureBanner';
import Footer from './components/Footer';

import { auditSyntheticCase, auditUploadedFile } from './services/api';

export default function App() {
  const [activeSampleId, setActiveSampleId] = useState('case-mumbai-dengue-surgery');
  const [isAuditing, setIsAuditing] = useState(false);
  const [processingStep, setProcessingStep] = useState(1);
  const [processingText, setProcessingText] = useState('');
  const [auditData, setAuditData] = useState(null);
  const [isArchitectureOpen, setIsArchitectureOpen] = useState(false);
  const [isLettersModalOpen, setIsLettersModalOpen] = useState(false);
  const [auditError, setAuditError] = useState(null);

  // Auto-run Case A on load for immediate judge review
  useEffect(() => {
    handleSelectSample('case-mumbai-dengue-surgery');
  }, []);

  const handleSelectSample = async (caseId) => {
    setActiveSampleId(caseId);
    setIsAuditing(true);
    setAuditError(null);
    setAuditData(null); // Clean state reset: prevent stale case data flash

    try {
      const result = await auditSyntheticCase(caseId, null, ({ step, text }) => {
        setProcessingStep(step);
        setProcessingText(text);
      });
      setAuditData(result);
    } catch (err) {
      console.error('Audit failed:', err);
      setAuditError(err.message || 'Audit execution encountered an error.');
    } finally {
      setIsAuditing(false);
    }
  };

  const handleAuditFile = async (file, policyData) => {
    setActiveSampleId(null);
    setIsAuditing(true);
    setAuditError(null);
    setAuditData(null); // Clean state reset: prevent stale case data flash

    try {
      const result = await auditUploadedFile(file, policyData, ({ step, text }) => {
        setProcessingStep(step);
        setProcessingText(text);
      });
      setAuditData(result);
    } catch (err) {
      console.error('File audit failed:', err);
      setAuditError(err.message || 'File audit execution failed.');
    } finally {
      setIsAuditing(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans selection:bg-emerald-500 selection:text-white">
      {/* Top Header */}
      <Header onOpenArchitecture={() => setIsArchitectureOpen(true)} />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        
        {/* Hero Section */}
        <div className="mb-6 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-3 border border-emerald-200 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>IRDAI Master Circular & Health Insurance Clause Auditor</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Stop Hospital Discharge Overcharges & <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              TPA Proportionate Deductions
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-2.5 max-w-2xl mx-auto leading-relaxed">
            Audit hospital bills against 40+ IRDAI non-payable rules, calculate exact Room Rent sub-limit penalties, and generate ready-to-send dispute letters in English, हिन्दी, or मराठी.
          </p>
        </div>

        {/* 1-Click Synthetic Sample Selector for Judges */}
        <SampleSelector
          onSelectSample={handleSelectSample}
          activeSampleId={activeSampleId}
          isAuditing={isAuditing}
        />

        {/* Real Document Upload Zone */}
        <UploadZone
          onAuditFile={handleAuditFile}
          isAuditing={isAuditing}
        />

        {/* Animated Processing State */}
        {isAuditing && (
          <ProcessingStatus
            currentStep={processingStep}
            statusText={processingText}
          />
        )}

        {/* Error Alert if any */}
        {auditError && (
          <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center justify-between">
            <span><strong>Audit Error:</strong> {auditError}</span>
            <button
              onClick={() => handleSelectSample('case-mumbai-dengue-surgery')}
              className="text-rose-700 underline font-bold"
            >
              Reload Sample A
            </button>
          </div>
        )}

        {/* Audit Results Section */}
        {auditData && !isAuditing && (
          <div className="animate-in fade-in duration-300">
            {/* Executive Dashboard & Metrics */}
            <AuditDashboard
              auditData={auditData}
              onOpenLetters={() => setIsLettersModalOpen(true)}
            />

            {/* Room Rent Proportionate Deduction Alert */}
            <ProportionateDeductionCard
              proportionateDeduction={auditData.proportionateDeduction}
            />

            {/* Multilingual Patient Explainer (English / हिन्दी / मराठी) */}
            <MultilingualSummary
              multilingualSummary={auditData.multilingualSummary}
            />

            {/* Detailed Itemized Line Items Table with IRDAI Rules */}
            <FlaggedItemsTable
              auditedLineItems={auditData.auditedLineItems}
            />
          </div>
        )}

      </main>

      {/* Footer */}
      <Footer />

      {/* Dispute Letter Modal */}
      <DisputeLetterModal
        isOpen={isLettersModalOpen}
        onClose={() => setIsLettersModalOpen(false)}
        disputeLetters={auditData?.disputeLetters}
        patientName={auditData?.patientName}
      />

      {/* AWS Serverless Architecture Modal */}
      <AwsArchitectureBanner
        isOpen={isArchitectureOpen}
        onClose={() => setIsArchitectureOpen(false)}
      />
    </div>
  );
}
