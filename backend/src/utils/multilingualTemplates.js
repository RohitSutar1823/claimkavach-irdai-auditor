/**
 * ClaimKavach Multilingual Patient Explainer & Dispute Letter Templates
 * Supports English, Hindi (हिन्दी), and Marathi (मराठी)
 */

export function generateMultilingualSummaries(auditData) {
  const {
    patientName,
    hospitalName,
    billNumber,
    metrics,
    proportionateDeduction,
    flaggedRedItems = []
  } = auditData;

  const fmt = (num) => '₹' + Number(num || 0).toLocaleString('en-IN');

  const redTotal = fmt(metrics.redFlaggedAmount);
  const totalBilled = fmt(metrics.totalBilledAmount);
  const totalDisputable = fmt(metrics.totalDisputableAmount);
  const roomImpact = proportionateDeduction?.hasViolation
    ? fmt(proportionateDeduction.totalImpact)
    : '₹0';

  // Top 3 flagged items for brief mention
  const topFlagsEn = flaggedRedItems.slice(0, 3).map(i => `${i.description} (${fmt(i.amount)})`).join(', ');
  const topFlagsHi = flaggedRedItems.slice(0, 3).map(i => `${i.description} (${fmt(i.amount)})`).join(', ');
  const topFlagsMr = flaggedRedItems.slice(0, 3).map(i => `${i.description} (${fmt(i.amount)})`).join(', ');

  const en = {
    language: 'English',
    title: 'Hospital Bill Audit & TPA Discrepancy Summary',
    patientGreeting: `Audit findings for ${patientName} at ${hospitalName} (Bill #${billNumber}).`,
    headline: `Potential Disputable Amount: ${totalDisputable} out of total bill ${totalBilled}.`,
    keyFindings: [
      `Found ${flaggedRedItems.length} line items totaling ${redTotal} billed under IRDAI Non-Payable or Subsumed categories (e.g. ${topFlagsEn || 'administrative or unbundled consumables'}). Hospitals must bundle these into basic room or procedure tariffs under IRDAI Master Circular guidelines.`,
      proportionateDeduction?.hasViolation
        ? `Room Rent Sub-limit Clash: Billed room rent (${fmt(proportionateDeduction.billedRent)}/day) exceeds your policy cap (${fmt(proportionateDeduction.roomRentCap)}/day). This triggers a ${(proportionateDeduction.cutPercentage).toFixed(1)}% proportionate deduction across associated doctor, OT, and anesthesia charges, risking an additional deduction of ~${fmt(proportionateDeduction.estimatedProportionateCut)}!`
        : `Room Rent Limit: Billed room rent is within your policy limit. No proportionate deductions apply.`
    ],
    immediateActionSteps: [
      'Present the Hospital Billing Desk Letter before clearing the final discharge payment.',
      'Request the billing desk to merge unbundled surgical consumables into procedure charges and waive administrative charges.',
      'If the TPA has already deducted these amounts on the settlement sheet, file the formal TPA / Ombudsman Grievance Letter attached.'
    ]
  };

  const hi = {
    language: 'हिन्दी',
    title: 'अस्पताल बिल ऑडिट एवं बीमा कटौती सारांश',
    patientGreeting: `${hospitalName} में ${patientName} के अस्पताल बिल (बिल सं. #${billNumber}) की ऑडिट रिपोर्ट।`,
    headline: `कुल बिल ${totalBilled} में से संभावित आपत्तिजनक (कटौती योग्य) राशि: ${totalDisputable}`,
    keyFindings: [
      `आपके बिल में ${flaggedRedItems.length} ऐसे शुल्क (कुल ${redTotal}) पाए गए हैं जो IRDAI के नियमों के तहत 'अदेय' (Non-Payable) या पहले से कमरे/ऑपरेशन चार्ज में सम्मिलित (Subsumed) हैं (जैसे: ${topFlagsHi || 'एडमिशन शुल्क या ग्लव्स/कंज्यूमेबल्स'})। अस्पताल इन्हें अलग से मरीज से नहीं वसूल सकता।`,
      proportionateDeduction?.hasViolation
        ? `कमरे के किराए की सीमा का उल्लंघन: आपके द्वारा लिए गए कमरे का किराया (${fmt(proportionateDeduction.billedRent)}/दिन) आपकी पॉलिसी सीमा (${fmt(proportionateDeduction.roomRentCap)}/दिन) से अधिक है। इसके कारण बीमा कंपनी डॉक्टर फीस और ओटी चार्ज पर ${(proportionateDeduction.cutPercentage).toFixed(1)}% की अनुपातिक कटौती (Proportionate Deduction) कर सकती है, जिससे ~${fmt(proportionateDeduction.estimatedProportionateCut)} का अतिरिक्त नुकसान हो सकता है!`
        : `कमरे का किराया आपकी पॉलिसी सीमा के भीतर है। कोई अनुपातिक कटौती लागू नहीं होगी।`
    ],
    immediateActionSteps: [
      'डिस्चार्ज का अंतिम भुगतान करने से पहले अस्पताल के बिलिंग काउंटर पर हमारा तैयार किया गया पत्र प्रस्तुत करें।',
      'बिलिंग काउंटर से कहें कि IRDAI मास्टर सर्कुलर के अनुसार ग्लव्स, एडमिशन फीस और रिकॉर्ड फीस को प्रक्रिया शुल्क में समाहित करें।',
      'यदि बीमा कंपनी (TPA) ने यह कटौती पहले ही कर दी है, तो संलग्न औपचारिक शिकायत पत्र बीमा लोकपाल (Ombudsman) या बीमा कंपनी को भेजें।'
    ]
  };

  const mr = {
    language: 'मराठी',
    title: 'रुग्णालय बिल ऑडिट व विमा वजावट पडताळणी सारांश',
    patientGreeting: `${hospitalName} मधील ${patientName} यांच्या बिलाचा (बिल क्र. #${billNumber}) तपशीलवार ऑडिट अहवाल.`,
    headline: `एकूण बिल ${totalBilled} पैकी आक्षेपार्ह (बचत करता येणारी) रक्कम: ${totalDisputable}`,
    keyFindings: [
      `आपल्या बिलामध्ये ${flaggedRedItems.length} अशा नोंदी आढळल्या आहेत (एकूण ${redTotal}), ज्या IRDAI च्या मार्गदर्शक तत्त्वानुसार 'अदेय' किंवा आधीच रूम/शस्त्रक्रिया शुल्कात समाविष्ट (Subsumed) आहेत (उदा. ${topFlagsMr || 'प्रवेश शुल्क, हातमोजे किंवा प्रशासकीय खर्च'})। रुग्णालय हे शुल्क स्वतंत्रपणे आकारू शकत नाही.`,
      proportionateDeduction?.hasViolation
        ? `खोली भाडे मर्यादा उल्लंघन: रुग्णालयाने आकारलेले रूम भाडे (${fmt(proportionateDeduction.billedRent)}/दिवस) आपल्या पॉलिसी मर्यादेपेक्षा (${fmt(proportionateDeduction.roomRentCap)}/दिवस) जास्त आहे. यामुळे टीपीएकडून डॉक्टर फी व शस्त्रक्रिया खर्चावर ${(proportionateDeduction.cutPercentage).toFixed(1)}% प्रमाणबद्ध वजावट (Proportionate Deduction) होऊन ~${fmt(proportionateDeduction.estimatedProportionateCut)} चा अतिरिक्त आर्थिक फटका बसू शकतो!`
        : `खोलीचे भाडे पॉलिसी मर्यादेत आहे. कोणतीही प्रमाणबद्ध वजावट होणार नाही.`
    ],
    immediateActionSteps: [
      'डिस्चार्जचे अंतिम पेमेंट करण्यापूर्वी रुग्णालयाच्या बिलिंग डेस्कवर आमचे आक्षेप पत्र सादर करा.',
      'IRDAI मास्टर परिपत्रकाचा हवाला देऊन अनाधिकृतपणे आकारलेले प्रशासकीय व साहित्य शुल्क रद्द करण्याची मागणी करा.',
      'विमा कंपनीने (TPA) आधीच कपात केली असल्यास, सोबत जोडलेले तक्रार पत्र विमा लोकपाल (Insurance Ombudsman) किंवा कंपनीच्या तक्रार निवारण कक्षात सादर करा.'
    ]
  };

  return { en, hi, mr };
}

export function generateDisputeLetters(auditData) {
  const {
    patientName = '[Patient Name]',
    hospitalName = '[Hospital Name]',
    billNumber = '[Bill Number]',
    admissionDate = '[Admission Date]',
    dischargeDate = '[Discharge Date]',
    metrics = {},
    flaggedRedItems = [],
    proportionateDeduction = {},
    policyDetails = {}
  } = auditData;

  const fmt = (num) => '₹' + Number(num || 0).toLocaleString('en-IN');
  const currentDate = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  // 1. Hospital Billing Desk Letter
  const flaggedItemsTableText = flaggedRedItems.map((item, idx) => 
    `${idx + 1}. ${item.description}\n   Amount: ${fmt(item.amount)} | Category: ${item.category}\n   IRDAI Reference: ${item.legalReference || 'IRDAI Master Circular Annexure I'}\n   Reason: ${item.explanation}`
  ).join('\n\n');

  const hospitalDeskLetter = `Date: ${currentDate}

To,
The In-Charge / Medical Superintendent / Billing Department,
${hospitalName}

Subject: Request for Revision and Rectification of Final Inpatient Discharge Bill #${billNumber} for Patient: ${patientName}

Respected Sir/Madam,

I am writing with reference to the hospitalization of ${patientName} at your esteemed hospital (Bill Number: ${billNumber}, Admission: ${admissionDate}, Discharge: ${dischargeDate}).

Upon reviewing the itemized discharge bill, we noted that several charges have been levied contrary to the standardized billing guidelines notified by the Insurance Regulatory and Development Authority of India (IRDAI) under the Master Circular on Standardization of Health Insurance Contracts (Annexure I):

${flaggedItemsTableText || '1. Unbundled consumables and administrative charges levied separately.'}

SUMMARY OF DISPUTED OVERCHARGES:
- Total Disputed / Subsumed Line Items: ${fmt(metrics.redFlaggedAmount || 0)}
- Total Billed Amount: ${fmt(metrics.totalBilledAmount || 0)}
- Adjusted Legitimate Payable Bill: ${fmt((metrics.totalBilledAmount || 0) - (metrics.redFlaggedAmount || 0))}

LEGAL AND REGULATORY RECTIFICATION REQUEST:
1. Under IRDAI Master Circular Annexure I (List II, List III, and List IV), routine consumables such as sterile surgical gloves, registration charges, medical records documentation, and resident medical officer (RMO) visits are strictly subsumed into Room Rent and Procedure/Operation Theatre charges and CANNOT be billed separately to the patient.
2. In accordance with the Consumer Protection Act and Fair Healthcare Billing norms, we respectfully request that these unbundled charges totaling ${fmt(metrics.redFlaggedAmount || 0)} be either rolled into the respective standard package tariffs or waived from the final invoice prior to payment clearance.

Kindly issue a rectified final invoice reflecting the revised payable total so that discharge formalities and insurance settlement may proceed smoothly.

Thanking you,

Yours sincerely,

_____________________________
${patientName} / Authorized Family Member
Contact: [Mobile Number]
Email: [Email Address]
Address: [Patient City / Address]`;

  // 2. TPA / Insurer Grievance & Insurance Ombudsman Letter
  const tpaOmbudsmanLetter = `Date: ${currentDate}

To,
The Grievance Redressal Officer (GRO) / Claim Review Committee,
${policyDetails.insurerName || '[Insurance Company Name]'} / ${policyDetails.tpaName || '[Third Party Administrator - TPA Name]'}
(Copy to: Office of the Insurance Ombudsman / IRDAI Bima Bharosa Portal)

Subject: Formal Grievance & Dispute regarding Disallowed Amounts / Arbitrary Deductions for Claim ID: [Claim ID] | Policy No: ${policyDetails.policyNumber || '[Policy Number]'}

Patient Name: ${patientName}
Hospital Name: ${hospitalName}
Hospital Bill No: ${billNumber}
Hospitalization Period: ${admissionDate} to ${dischargeDate}
Total Billed Amount: ${fmt(metrics.totalBilledAmount || 0)}
Arbitrary / Disputed Deduction Amount: ${fmt(metrics.totalDisputableAmount || 0)}

Respected Sir/Madam,

I hereby lodge a formal dispute against the arbitrary deductions and settlement shortfall applied to the above-referenced cashless/reimbursement health insurance claim.

1. DISALLOWED CONSUMABLES & SUBSUMED EXPENSES:
The TPA / Claim Processor has deducted an amount of ${fmt(metrics.redFlaggedAmount || 0)} citing 'Non-Medical Items / Consumables'. As per IRDAI guidelines:
- If the hospital is a network hospital under cashless facility, the insurer and TPA are mandated to ensure that network hospitals adhere to standard IRDAI billing schedules. Passing unbundled hospital overheads onto the insured without proper justification violates IRDAI circulars on cashless claim facilitation.
- Medically indispensable items used during surgery and in-patient treatment must not be summarily rejected without clinical audit.

${proportionateDeduction?.hasViolation ? `2. UNJUST ROOM RENT PROPORTIONATE DEDUCTION:
The TPA has indicated/applied a proportionate deduction of ${(proportionateDeduction.cutPercentage || 0).toFixed(1)}% due to Room Rent limit (${fmt(proportionateDeduction.roomRentCap)}/day allowed vs ${fmt(proportionateDeduction.billedRent)}/day billed).
- In accordance with IRDAI Circular IRDAI/HLT/REG/CIR/194/07/2020, insurers are expressly restricted from applying proportionate deduction on medicines, pharmacy, surgical implants, diagnostic investigations, and medical consumables where room differential is not linked.
- The proportionate reduction, if any, can strictly be applied solely to associated medical practitioner and OT charges, and NOT indiscriminately across the entire invoice.` : ''}

SCHEDULE OF DISPUTED AMOUNTS:
- Total Disputable Items Flagged: ${fmt(metrics.totalDisputableAmount || 0)}
- Legitimate Claim Entitlement: ${fmt((metrics.totalBilledAmount || 0) - (metrics.redFlaggedAmount || 0))}

RELIEF SOUGHT:
I respectfully request your Grievance Redressal Cell to:
1. Re-open and audit Claim ID: [Claim ID] in light of the IRDAI Master Circular Annexure I and the Consumer Charter.
2. Direct the network hospital to absorb unbundled non-payables as per network agreement, or reimburse the deducted amount of ${fmt(metrics.totalDisputableAmount || 0)} to my bank account.
3. In the event of non-resolution within 30 days, please note that this matter will be escalated to the Insurance Ombudsman under Rule 14 of the Insurance Ombudsman Rules, 2017, and registered on the IRDAI Bima Bharosa portal.

Looking forward to an expeditious and fair resolution.

Yours faithfully,

_____________________________
Policyholder: ${patientName}
Policy Number: ${policyDetails.policyNumber || '[Policy Number]'}
Claim Number: [Claim ID]
Contact: [Mobile Number]
Email: [Email Address]`;

  return { hospitalDeskLetter, tpaOmbudsmanLetter };
}
