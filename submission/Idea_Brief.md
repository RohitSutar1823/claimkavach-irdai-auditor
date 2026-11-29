# ClaimKavach (क्लेम कवच) — Idea Brief
### Indian Hospital Bill & TPA Insurance Claim Deductions Auditor
**AWS Campus to Cloud Hackathon | Techfest, IIT Bombay**

---

### Team & Competition Identification
- **Competition:** AWS Campus to Cloud Hackathon (Techfest, IIT Bombay)
- **Competition ID:** `AWS-8E407217C8DA`
- **Team ID:** `TM-7B4C01C563F`
- **Team Name:** `CloudPulse`
- **Team Leader:** Rohit Sutar (`rohit1823sutar@gmail.com`)
- **AWS Builder Center Alias:** `rohitsutar1823`
- **GitHub Repository:** [https://github.com/RohitSutar1823/claimkavach-irdai-auditor](https://github.com/RohitSutar1823/claimkavach-irdai-auditor)
- **Live Production App (AWS Amplify):** [https://prod.d17hrm0fnssbqy.amplifyapp.com](https://prod.d17hrm0fnssbqy.amplifyapp.com)
- **Live API Gateway HTTP API v2:** `https://5v5rgbv3dc.execute-api.us-east-1.amazonaws.com`

---

## 1. The Real-World Problem in India

India has over **500 million citizens** covered under commercial and government health insurance schemes. Yet, during hospital discharge, middle-class Indian families routinely experience **₹10,000 to ₹1,00,000+ in surprise out-of-pocket deductions**.

This financial trauma stems from three systemic structural issues:

### A. Unbundled IRDAI Non-Payable Items
Under the **IRDAI Master Circular on Standardization of Health Insurance Contracts** (Circular Ref: `IRDAI/HLT/REG/CIR/194/07/2020` & `IRDAI/HLT/REG/CIR/193/07/2020`), Annexure I defines items that insurers cannot deduct if the hospital is contracted to provide treatment:
- **List I:** Optional / Non-payable items (luxuries, toiletries, baby food).
- **List II:** Items subsumed into **Room Charges** (admission fees, registration fees, nursing charges, RMO duty charges, infection control charges, linen/sanitizer charges).
- **List III:** Items subsumed into **Procedure Charges** (sterile surgical gloves billed separately from surgeon fees, OT drapes, surgical blades, cautery plates, sterilization/CSSD charges).
- **List IV:** Items subsumed into **Costs of Treatment** (routine pharmacy consumables, cotton, gauze, syringes, TPA desk processing charges).

Despite statutory guidelines, private hospitals routinely unbundle and bill these items separately under ambiguous headers, leaving patients to absorb the deductions.

### B. The Room Rent Sub-Limit Trap (Proportionate Deductions)
Most health policies feature a **Room Rent Sub-Limit** (typically 1% of Sum Insured, e.g., ₹5,000/day on a ₹5,00,000 policy). When a patient chooses a room priced at ₹7,500/day, they mistakenly believe they will only pay the ₹2,500/day difference (₹10,000 for 4 days). 

In reality, the TPA applies a **proportionate deduction**:
$$\text{Proportionate Cut Ratio} = 1 - \frac{\text{Policy Cap (₹5,000)}}{\text{Billed Rent (₹7,500)}} = 33.33\%$$

This 33.33% penalty is levied across **ALL associated charges** — including surgeon fees, anesthesiologist fees, operation theatre charges, and nursing care — transforming a ₹10,000 room upgrade into an unexpected **₹34,000 to ₹60,000 out-of-pocket blow**.

### C. Discharge-Day Cognitive Stress & Asymmetry
Hospital discharge typically takes 4 to 8 hours. Patients and their families are emotionally exhausted, desperate to return home, and completely unequipped to analyze 15-page itemized medical invoices or draft formal legal appeals to the hospital billing desk, TPA, or Insurance Ombudsman under pressure.

---

## 2. Who ClaimKavach Helps

1. **Middle-Class Policyholders & Families:** Empowers families to audit complex hospital bills before making final discharge payments, identifying disputable deductions in seconds.
2. **Vernacular & Elderly Citizens:** Delivers clear, empathetic explanations in **English, हिन्दी (Hindi), and मराठी (Marathi)**, translating dense medical-billing jargon into plain-language advice with a 3-step action script for the billing counter.
3. **Senior Citizens & Vulnerable Patients:** Bridges the information asymmetry between commercial healthcare providers, TPAs, and ordinary insured citizens.
4. **TPA Claim Navigators & Patient Advocates:** Accelerates the dispute resolution cycle by auto-generating legally backed dispute letters.

---

## 3. How ClaimKavach Works

ClaimKavach blends AWS Cloud capabilities with mathematical precision:

```
[ Hospital Bill (PDF / Scan) or 1-Click Synthetic Demo ]
                           │
                           ▼
 [ Amazon Bedrock Nova Lite (us.amazon.nova-lite-v1:0) ]
        • Multimodal Extraction of Line Items & Tariffs
        • Structured JSON Output conforming to strict schema
                           │
                           ▼
     [ Deterministic IRDAI Audit Engine (Node.js) ]
        • Zero LLM Arithmetic: Math calculated deterministically
        • Matches items against 42 DynamoDB IRDAI Rules (List I-IV)
        • Computes Room Rent Proportionate Penalties
                           │
                           ▼
               [ Risk Tier Classification ]
   🔴 Red: Unbundled IRDAI Non-Payables (List I, II, III, IV)
   🟡 Amber: Proportionate Deduction / Room Rent Risk
   🟢 Green: Legitimate Payable Inpatient Charges
                           │
                           ▼
         [ Multilingual Patient Guidance & Action Toolkit ]
   • Natural Explainer in English, हिन्दी (Hindi), and मराठी (Marathi)
   • Hospital Billing Desk Revision Request Letter
   • TPA Grievance & Insurance Ombudsman Legal Appeal
```

### Core Innovations:
1. **Zero-Hallucination Deterministic Engine:** LLMs are known to hallucinate numbers. ClaimKavach strictly uses Bedrock Nova Lite for entity extraction and natural language drafting, while **100% of financial totals, overcharge sums, and proportionate penalties are computed by deterministic code**.
2. **Sub-second 1-Click Synthetic Audits:** Hackathon judges can click **Case A (Mumbai Multi-Specialty ₹1,48,500 bill with ₹56,000 disputable impact)** or **Case B (Bengaluru Cardiac ₹2,85,000 claim with ₹25,100 disputable impact)** to experience the full extraction, audit, and toolkit in under 2 seconds.
3. **Actionable Legal Dispute Toolkit:** Pre-populates formal letters with exact regulatory citations (e.g., *IRDAI Master Circular Ref: IRDAI/HLT/REG/CIR/194/07/2020 Annexure I, List III Item 22: Sterile Gloves subsumed in procedure charges*), ready to copy or download.

---

## 4. Real-World Impact & Why Everyone Cares

- **Immediate Rupee Savings:** Average recovery of **₹15,000 to ₹60,000+** per inpatient hospitalization, preventing families from draining emergency savings or taking high-interest personal loans on discharge day.
- **National Financial Inclusion:** Aligns with IRDAI’s vision of **"Insurance for All by 2047"** and supports the Government of India’s **Bima Trinity** (Bima Sugam, Bima Vistaar, Bima Bharosa) initiative by restoring consumer trust in health insurance.
- **Consumer Empowerment:** Shuts down the coercive "pay first, dispute later" tactic used by hospital billing desks by providing instant, indisputable legal pushback before the patient leaves the hospital premises.
- **Enterprise Scalability:** Built entirely on AWS Serverless primitives (API Gateway, Lambda, DynamoDB, S3, Amplify) running within the AWS Free Tier, capable of scaling to millions of daily claims at near-zero marginal cost.
