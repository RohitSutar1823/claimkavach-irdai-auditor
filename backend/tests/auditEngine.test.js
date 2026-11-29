import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { runAudit, matchIrdaiRule, evaluateProportionateDeduction, normalizeText } from '../src/auditEngine.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load datasets
const rulesPath = path.join(__dirname, '..', 'data', 'irdai_non_payables.json');
const irdaiRules = JSON.parse(fs.readFileSync(rulesPath, 'utf-8'));

const casesPath = path.join(__dirname, '..', 'data', 'synthetic_cases.json');
const syntheticCases = JSON.parse(fs.readFileSync(casesPath, 'utf-8'));

describe('ClaimKavach IRDAI Rules & Normalization', () => {
  test('IRDAI rules dataset contains 40+ rules across List I, II, III, and IV', () => {
    assert.ok(irdaiRules.length >= 40, `Expected at least 40 rules, got ${irdaiRules.length}`);
    const lists = new Set(irdaiRules.map(r => r.list));
    assert.ok(lists.has('List I'), 'Should have List I rules');
    assert.ok(lists.has('List II'), 'Should have List II rules');
    assert.ok(lists.has('List III'), 'Should have List III rules');
    assert.ok(lists.has('List IV'), 'Should have List IV rules');
  });

  test('normalizeText handles punctuation, uppercase, and extra spaces', () => {
    const input = '  Admission / Registration   Fee (Inpatient)!! ';
    const expected = 'admission registration fee inpatient';
    assert.equal(normalizeText(input), expected);
  });

  test('matchIrdaiRule accurately matches unbundled items', () => {
    const item1 = { description: 'RMO (Resident Medical Officer) Daily Visit Charges', category: 'Doctor Fees', department: 'Inpatient' };
    const match1 = matchIrdaiRule(item1, irdaiRules);
    assert.ok(match1, 'RMO should match List II');
    assert.equal(match1.list, 'List II');

    const item2 = { description: 'Sterile Surgical Gloves 6 pairs', category: 'Consumables', department: 'OT' };
    const match2 = matchIrdaiRule(item2, irdaiRules);
    assert.ok(match2, 'Sterile surgical gloves should match List III');
    assert.equal(match2.list, 'List III');

    const item3 = { description: 'Medical Records Department Documentation Fee', category: 'Admin', department: 'MRD' };
    const match3 = matchIrdaiRule(item3, irdaiRules);
    assert.ok(match3, 'MRD Documentation should match List IV');
    assert.equal(match3.list, 'List IV');
  });
});

describe('Case A: Mumbai Multi-Specialty Hospital Bill Audit (₹1,48,500)', () => {
  const caseA = syntheticCases.find(c => c.id === 'case-mumbai-dengue-surgery');

  test('Case A data is loaded properly', () => {
    assert.ok(caseA, 'Case A must exist in synthetic cases');
    assert.equal(caseA.totalBilledAmount, 148500);
  });

  test('Audit flags 7 IRDAI non-payable / subsumed line items (Red tier)', () => {
    const audit = runAudit(caseA, caseA.policyDetails, irdaiRules);

    assert.equal(audit.metrics.totalBilledAmount, 148500);
    assert.equal(audit.metrics.redCount, 7, 'Should flag exactly 7 red items');

    // Expected red items sum:
    // Admission fee: 2500
    // MRD fee: 1800
    // RMO visit: 6000
    // Sterile gloves: 2400
    // Attendant diet: 3600
    // Infection control: 4500
    // Welcome kit: 1200
    // Total Red = 22,000
    assert.equal(audit.metrics.redFlaggedAmount, 22000, 'Red items should sum to ₹22,000');
  });

  test('Audit detects Room Rent Sub-limit violation & computes proportionate deduction math', () => {
    const audit = runAudit(caseA, caseA.policyDetails, irdaiRules);
    const prop = audit.proportionateDeduction;

    assert.ok(prop.hasViolation, 'Violation must be detected');
    assert.equal(prop.billedRent, 7500);
    assert.equal(prop.roomRentCap, 5000);
    assert.equal(prop.excessRentPerDay, 2500);
    assert.equal(prop.totalDirectRoomExcess, 10000, 'Direct room excess for 4 days @ 2500/day = 10,000');
    
    // Cut ratio = (7500 - 5000) / 7500 = 1/3 (33.333%)
    assert.ok(Math.abs(prop.cutPercentage - 33.333) < 0.1);

    // Associated charges subject to proportionate deduction:
    // Doctor consultation (18,000) + Procedure OT (42,000) + Anesthesia (12,000) = 72,000
    assert.equal(prop.associatedChargesSum, 72000);

    // Estimated proportionate cut = 72,000 * (1/3) = 24,000
    assert.equal(prop.estimatedProportionateCut, 24000);

    // Total impact = 10,000 direct + 24,000 proportionate = 34,000
    assert.equal(prop.totalImpact, 34000);
    assert.equal(audit.metrics.amberRiskAmount, 34000);

    // Total disputable = 22,000 (Red) + 34,000 (Amber) = 56,000
    assert.equal(audit.metrics.totalDisputableAmount, 56000);
  });

  test('Doctor & Procedure items are tagged as Amber due to proportionate risk', () => {
    const audit = runAudit(caseA, caseA.policyDetails, irdaiRules);
    const amberItems = audit.auditedLineItems.filter(i => i.status === 'AMBER');
    assert.equal(amberItems.length, 3, 'Doctor visits, OT suite, and Anesthesiologist fee should be Amber');
  });

  test('Generates complete Multilingual Summaries in English, Hindi, and Marathi', () => {
    const audit = runAudit(caseA, caseA.policyDetails, irdaiRules);
    const { en, hi, mr } = audit.multilingualSummary;

    assert.ok(en.headline.includes('₹56,000'), 'English summary must cite ₹56,000 disputable');
    assert.ok(hi.headline.includes('₹56,000'), 'Hindi summary must cite ₹56,000 disputable');
    assert.ok(mr.headline.includes('₹56,000'), 'Marathi summary must cite ₹56,000 disputable');

    assert.ok(en.keyFindings.length >= 2);
    assert.ok(hi.keyFindings.length >= 2);
    assert.ok(mr.keyFindings.length >= 2);
  });

  test('Generates ready-to-send dispute letters with placeholders and IRDAI citations', () => {
    const audit = runAudit(caseA, caseA.policyDetails, irdaiRules);
    const { hospitalDeskLetter, tpaOmbudsmanLetter } = audit.disputeLetters;

    assert.ok(hospitalDeskLetter.includes('Apex Multispecialty Hospital'));
    assert.ok(hospitalDeskLetter.includes('APX-MUM-2024-8921'));
    assert.ok(hospitalDeskLetter.includes('IRDAI Master Circular Annexure I'));

    assert.ok(tpaOmbudsmanLetter.includes('Medi Assist TPA Pvt Ltd'));
    assert.ok(tpaOmbudsmanLetter.includes('SYN-POL-9912048'));
    assert.ok(tpaOmbudsmanLetter.includes('Insurance Ombudsman'));
  });
});

describe('Case B: Bengaluru Cardiac / Orthopedic Cashless Partial Approval (₹2,85,000)', () => {
  const caseB = syntheticCases.find(c => c.id === 'case-cardiac-tpa-partial');

  test('Case B has no room rent violation (billed ₹7,000 <= limit ₹8,000)', () => {
    const audit = runAudit(caseB, caseB.policyDetails, irdaiRules);
    assert.equal(audit.proportionateDeduction.hasViolation, false);
    assert.equal(audit.metrics.amberRiskAmount, 0);
  });

  test('Case B flags unbundled OT consumables, admin overhead, and duplicate lab charge', () => {
    const audit = runAudit(caseB, caseB.policyDetails, irdaiRules);
    
    // Line items flagged:
    // OT Drapes & Scrub suits: 5500 (List III)
    // Cautery plate: 3200 (List III)
    // CSSD sterilization: 4800 (List III)
    // Betadine OT prep: 1800 (List III)
    // Admin overhead: 3500 (List IV)
    // TPA desk fee: 2500 (List IV)
    // BMW waste: 1900 (List II)
    // Duplicate CBC: half of 3800 = 1900
    // Total Red = 5500 + 3200 + 4800 + 1800 + 3500 + 2500 + 1900 + 1900 = 25,100
    assert.ok(audit.metrics.redCount >= 7, `Expected at least 7 flagged red items, got ${audit.metrics.redCount}`);
    assert.ok(audit.metrics.redFlaggedAmount > 20000, `Expected over ₹20,000 flagged, got ${audit.metrics.redFlaggedAmount}`);
  });
});
