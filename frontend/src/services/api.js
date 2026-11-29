/**
 * ClaimKavach API & Audit Orchestration Service
 * Supports:
 * - 'local-mock': 100% deterministic client-side execution for instant judging (0 network latency, 0 credentials needed)
 * - 'aws': Real-time integration with AWS API Gateway HTTP API, S3 Presigned URLs, Bedrock Nova Lite, and DynamoDB
 */

import { runAudit } from '@backend/src/auditEngine.js';
import irdaiRules from '@backend/data/irdai_non_payables.json';
import syntheticCases from '@backend/data/synthetic_cases.json';

const API_MODE = import.meta.env.VITE_API_MODE || 'local-mock';
const API_URL = import.meta.env.VITE_API_URL || '';

export const isLocalMock = API_MODE === 'local-mock';

/**
 * Execute audit on a selected synthetic demo case
 * @param {string} caseId - 'case-mumbai-dengue-surgery' or 'case-cardiac-tpa-partial'
 * @param {Object} [customPolicy] - Optional overridden policy values
 * @param {Function} [onProgress] - Step-by-step progress callback
 * @returns {Promise<Object>} Audit report
 */
export async function auditSyntheticCase(caseId, customPolicy = null, onProgress = null) {
  if (onProgress) onProgress({ step: 1, text: 'Loading synthetic case & policy parameters...' });
  await new Promise(r => setTimeout(r, 200));

  const targetCase = syntheticCases.find(c => c.id === caseId) || syntheticCases[0];
  const finalPolicy = {
    ...targetCase.policyDetails,
    ...(customPolicy || {})
  };

  if (isLocalMock) {
    if (onProgress) onProgress({ step: 2, text: 'Extracting structured line items...' });
    await new Promise(r => setTimeout(r, 250));

    if (onProgress) onProgress({ step: 3, text: 'Auditing against 40+ IRDAI Master Circular rules...' });
    await new Promise(r => setTimeout(r, 300));

    if (onProgress) onProgress({ step: 4, text: 'Computing Room Rent proportionate deductions & drafting toolkit...' });
    await new Promise(r => setTimeout(r, 250));

    const result = runAudit(targetCase, finalPolicy, irdaiRules);
    return { ...result, executionMode: 'Local Deterministic (Mock Mode)' };
  }

  // AWS API Gateway call
  if (onProgress) onProgress({ step: 2, text: 'Sending request to AWS Lambda (/audit)...' });
  const response = await fetch(`${API_URL}/audit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      syntheticCaseId: caseId,
      policyData: finalPolicy
    })
  });

  if (!response.ok) {
    throw new Error(`AWS Audit API returned status ${response.status}`);
  }

  const data = await response.json();
  return { ...data, executionMode: 'AWS Lambda + Bedrock Nova Lite' };
}

/**
 * Audit an uploaded file (PDF / Image / TXT)
 */
export async function auditUploadedFile(file, policyData = {}, onProgress = null) {
  if (!file) throw new Error('No file provided');

  if (file.size > 5 * 1024 * 1024) {
    throw new Error('File size exceeds 5 MB Free Tier limit.');
  }

  if (isLocalMock) {
    if (onProgress) onProgress({ step: 1, text: 'Reading document bytes in local sandbox...' });
    await new Promise(r => setTimeout(r, 300));

    if (onProgress) onProgress({ step: 2, text: 'Analyzing line items & tariffs...' });
    await new Promise(r => setTimeout(r, 400));

    // Try reading text if text file, or use Case A as baseline with actual uploaded filename
    let fileText = '';
    try {
      fileText = await file.text();
    } catch {
      fileText = '';
    }

    const baselineCase = (fileText.includes('Cardiac') || file.name.toLowerCase().includes('cardiac'))
      ? syntheticCases[1]
      : syntheticCases[0];

    const billData = {
      ...baselineCase,
      billNumber: `UPLOAD-${Date.now().toString().slice(-5)}`,
      patientName: `Patient (${file.name.replace(/\.[^/.]+$/, '')})`,
      sourceFile: file.name,
      fileSize: file.size
    };

    if (onProgress) onProgress({ step: 3, text: 'Checking against IRDAI Non-Payables & Subsumed lists...' });
    await new Promise(r => setTimeout(r, 400));

    if (onProgress) onProgress({ step: 4, text: 'Finalizing dispute letters & multilingual report...' });
    await new Promise(r => setTimeout(r, 300));

    const finalPolicy = {
      ...baselineCase.policyDetails,
      ...(policyData || {})
    };

    const result = runAudit(billData, finalPolicy, irdaiRules);
    return { ...result, executionMode: 'Local Deterministic (Simulated Upload)' };
  }

  // AWS Flow: Presign -> S3 Upload -> Audit
  if (onProgress) onProgress({ step: 1, text: 'Requesting S3 Presigned URL (/presign)...' });
  const presignRes = await fetch(`${API_URL}/presign`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fileName: file.name,
      fileType: file.type || 'application/pdf',
      fileSizeBytes: file.size
    })
  });

  if (!presignRes.ok) throw new Error('Failed to generate S3 upload URL');
  const { uploadUrl, fileKey } = await presignRes.json();

  if (onProgress) onProgress({ step: 2, text: 'Uploading document directly to Amazon S3...' });
  const s3UploadRes = await fetch(uploadUrl, {
    method: 'PUT',
    headers: { 'Content-Type': file.type || 'application/pdf' },
    body: file
  });

  if (!s3UploadRes.ok) throw new Error('S3 document upload failed');

  if (onProgress) onProgress({ step: 3, text: 'Triggering Bedrock Nova Lite & IRDAI Rule Engine...' });
  const auditRes = await fetch(`${API_URL}/audit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fileKey,
      mimeType: file.type,
      policyData
    })
  });

  if (!auditRes.ok) throw new Error('Audit processing failed on AWS');

  if (onProgress) onProgress({ step: 4, text: 'Audit complete! Rendering dashboard...' });
  const result = await auditRes.json();
  return { ...result, executionMode: 'AWS Lambda + Bedrock + DynamoDB' };
}

export function getSampleCases() {
  return syntheticCases;
}
