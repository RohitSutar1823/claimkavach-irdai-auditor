# ClaimKavach (क्लेम कवच) 🛡️
### Indian Hospital Bill & TPA Insurance Claim Deductions Auditor
**AWS Campus to Cloud Hackathon | Techfest, IIT Bombay**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-AWS%20Amplify-success?style=for-the-badge&logo=amazonaws)](https://prod.d17hrm0fnssbqy.amplifyapp.com)
[![Demo Video](https://img.shields.io/badge/Demo%20Video-Watch%20(2m%2047s)-red?style=for-the-badge&logo=googledrive)](https://drive.google.com/drive/folders/1qzzuuCM1QnCOK73hIpYc7v3hp1_C9DN6?usp=sharing)
[![API Gateway](https://img.shields.io/badge/API%20Gateway-Live%20v2%20HTTP%20API-blue?style=for-the-badge&logo=amazonapigateway)](https://5v5rgbv3dc.execute-api.us-east-1.amazonaws.com/audit)
[![Unit Tests](https://img.shields.io/badge/Unit%20Tests-11%20Passed%20(100%25)-emerald?style=for-the-badge&logo=node.js)](https://github.com)
[![AWS Architecture](https://img.shields.io/badge/AWS-100%25%20Free%20Tier%20Friendly-orange?style=for-the-badge&logo=amazon-aws)](https://aws.amazon.com)
[![Budget Alert](https://img.shields.io/badge/AWS%20Budget-$5%20Active%20Cap-teal?style=for-the-badge&logo=amazon-aws)](https://aws.amazon.com)

> 🌐 **Live Public Web App:** [https://prod.d17hrm0fnssbqy.amplifyapp.com](https://prod.d17hrm0fnssbqy.amplifyapp.com)  
> 🎥 **Demo Video & Hackathon Submission Folder (Google Drive):** [Watch `Demo_Video.mp4` (2m 47s, 1080p Captioned) & View Round 1 Deliverables](https://drive.google.com/drive/folders/1qzzuuCM1QnCOK73hIpYc7v3hp1_C9DN6?usp=sharing)  
> ⚡ **Live API Gateway Endpoint:** `https://5v5rgbv3dc.execute-api.us-east-1.amazonaws.com`  
> 📄 **Interactive Printable Demo Bill:** [Mumbai Multi-Specialty Hospital Bill (A4 PDF)](https://prod.d17hrm0fnssbqy.amplifyapp.com/samples/sample_mumbai_hospital_bill.html)

---

## 1. Executive Summary & Problem Statement

Indian families routinely face **₹10,000 to ₹1,00,000+ in unexpected out-of-pocket deductions** during hospital discharge due to three structural issues in Indian healthcare financing:

1. **Unbundled IRDAI Non-Payables:** Hospitals bill consumables (gloves, cotton, welcome kits, sanitary pads, administrative fees, medical records charges) separately, even though the **IRDAI Master Circular on Standardization of Health Insurance Contracts (Annexure I)** explicitly mandates that they be subsumed into Room Rent or Procedure Charges.
2. **Room Rent Sub-limit Clash:** Patients unknowingly choose a room tariff exceeding their policy limit (e.g., ₹7,500/day billed vs. ₹5,000/day policy cap). Under Indian policy clauses, this does not just deduct the ₹2,500/day difference — it triggers a **proportionate deduction (33.3% cut)** across **ALL associated doctor visits, OT charges, surgeon fees, and anesthesia**, causing financial catastrophe.
3. **Discharge-Day Asymmetry & Stress:** Patients and their families cannot decode dense 15-page hospital bills or write formal IRDAI / Insurance Ombudsman dispute letters under discharge-day stress.

**ClaimKavach** solves this:
- **1-Click Synthetic Audits:** Instant sub-second evaluation for hackathon judges with two realistic Indian cases.
- **Document Drag-and-Drop:** Upload real bills (PDF/JPG/PNG, max 5 MB).
- **Deterministic IRDAI Audit Engine:** 100% mathematical precision for financial calculations — zero LLM hallucinations in arithmetic.
- **Multilingual Explainer:** Explains billing discrepancies in simple **English, हिन्दी (Hindi), or मराठी (Marathi)** with immediate 3-step action plans for the discharge desk.
- **Actionable Dispute Toolkit:** Generates ready-to-send **Hospital Billing Desk Revision Requests** and formal **TPA / Insurance Ombudsman Grievance Drafts**.

---

## 2. AWS Serverless Architecture

ClaimKavach is designed to be **100% AWS Free Tier compliant**, strictly avoiding high-cost services, sandbox services, or TRAI DLT registration blockers (No Amazon Textract, No Amazon Transcribe, No Amazon Translate, No Amazon SES, No Amazon SNS SMS).

```mermaid
flowchart TD
    User["👨‍⚕️ Patient / Policyholder / Judge"]
    
    subgraph Frontend_Amplify["Frontend (React 18 + Vite + Tailwind CSS)"]
        UI["High-Trust Fintech UI\n• 1-Click Synthetic Samples\n• Drag-and-Drop Bill Upload\n• Red / Amber / Green Badges\n• Multilingual Explainer (EN/HI/MR)"]
    end

    subgraph AWS_Cloud["AWS Cloud (us-east-1) — 100% Free Tier Friendly"]
        APIGW["Amazon API Gateway\n(HTTP API v2 with CORS)"]
        
        subgraph Lambdas["AWS Lambda (Node.js 20.x)"]
            PresignFn["/presign\nGenerates short-lived PUT URL"]
            AuditFn["/audit\nOrchestrates Extraction & Audit"]
            GetAuditFn["/audit/{id}\nRetrieves stored report"]
            SeedFn["/seed-rules\nPopulates IRDAI Table"]
        end

        S3["Amazon S3 Bucket\n• 5 MB Max File Size\n• 24-Hour Lifecycle Auto-Deletion Rule\n(Zero Patient PII Retention)"]
        
        Bedrock["Amazon Bedrock (Converse API)\nus.amazon.nova-lite-v1:0\n(Multimodal JSON Extraction, maxTokens: 1500)"]
        
        subgraph DynamoDB["Amazon DynamoDB (PAY_PER_REQUEST)"]
            RulesTable["ClaimKavach_IrdaiRules\n(40+ IRDAI Annexure I Rules)"]
            AuditsTable["ClaimKavach_Audits\n(Anonymized Audit Summaries with TTL)"]
        end
    end

    subgraph Audit_Core["Deterministic Audit Core"]
        Engine["Deterministic IRDAI Engine\n• Annexure I: List I, II, III, IV Check\n• Room Rent Proportionate Formula\n• Multilingual Templating Engine"]
    end

    User -->|Visits App / Uploads Bill| UI
    UI -->|1. Request Presigned URL| APIGW
    APIGW --> PresignFn
    PresignFn -->|Generates PUT URL| S3
    UI -->|2. Upload Document Direct to S3 (<=5MB)| S3
    UI -->|3. Trigger Audit| APIGW
    APIGW --> AuditFn
    AuditFn -->|Fetch Document Bytes| S3
    AuditFn -->|Extract Structured Line Items| Bedrock
    AuditFn -->|Query 40+ Non-Payable Rules| RulesTable
    AuditFn -->|Run Deterministic Math| Engine
    AuditFn -->|Persist Audit Record| AuditsTable
    AuditFn -->|4. Return Full Audit & Letters| UI
```

### AWS Service Utilization Summary:
| Service | Purpose | Free Tier / Cost Guardrail |
| :--- | :--- | :--- |
| **Amazon Bedrock** | Multimodal line item extraction & JSON parsing | Amazon Nova Lite (`us.amazon.nova-lite-v1:0`), conservative `maxTokens: 1500`, temperature 0.1 |
| **Amazon API Gateway** | Low-latency HTTP API with CORS | Free Tier: 1,000,000 requests/month free |
| **AWS Lambda** | Serverless compute (Node.js 20.x) | Free Tier: 1,000,000 requests & 3.2M seconds compute/month free |
| **Amazon S3** | Presigned document storage (5 MB cap) | 1-Day Lifecycle Expiration Rule automatically deletes uploads for privacy & zero storage cost |
| **Amazon DynamoDB** | Rules & audit log storage | Free Tier: On-Demand (`PAY_PER_REQUEST`), 25 GB free storage |

---

## 3. Deterministic IRDAI Audit Rules & Financial Math

ClaimKavach adheres to a strict engineering guardrail: **Never trust an LLM to perform financial arithmetic.**

All ₹ totals, overcharge sums, and proportionate deduction math are calculated deterministically in JavaScript using `backend/src/auditEngine.js`.

### IRDAI Master Circular (Annexure I) Schedule:
1. **List I (Non-Payable / Excluded Items):**
   - Personal comfort items that cannot be claimed unless specifically endorsed (Admission kits, baby food, mineral water, toiletries, thermometer billed as consumable).
2. **List II (Items Subsumed into Room Charges):**
   - RMO (Resident Medical Officer) visit charges, routine nursing charges, room cleaning/housekeeping, biomedical waste management (BMW), and infection control surcharges. Hospitals **cannot** charge these separately when Room Rent is billed.
3. **List III (Items Subsumed into Procedure Charges):**
   - Sterile surgical gloves, cotton/gauze/bandages, surgical blades, scrub suits, surgical gowns, OT antiseptic prep (Betadine), and instrument autoclave/CSSD sterilization.
4. **List IV (Items Subsumed into Costs of Treatment):**
   - Inpatient admission charges, registration fees, Medical Records Department (MRD) documentation charges, discharge summary fees, routine specimen containers, and TPA desk coordination charges.

### Room Rent Sub-Limit Proportionate Deduction Formula:
$$\text{Proportionate Cut Ratio} = \frac{\text{Billed Room Rent} - \text{Policy Room Rent Cap}}{\text{Billed Room Rent}}$$

$$\text{Estimated Proportionate Cut} = \text{Associated Medical Fees} \times \text{Proportionate Cut Ratio}$$

$$\text{Total Financial Shock} = \text{Direct Room Excess} + \text{Estimated Proportionate Cut}$$

> **Legal Shield:** Under IRDAI Circular `IRDAI/HLT/REG/CIR/194/07/2020`, insurers/TPAs are legally **prohibited** from applying proportionate deductions on pharmacy, medicines, surgical implants, or diagnostic investigations. ClaimKavach enforces this rule in the audit computation and dispute letters.

---

## 4. 1-Click Synthetic Demos for Hackathon Judges

To ensure a seamless, zero-friction judging experience without requiring live API keys or cloud setup, ClaimKavach includes two realistic **100% synthetic cases**:

### 🏥 Case A: Mumbai Multi-Specialty Dengue / Laparoscopy Discharge Bill
- **Hospital:** Apex Multispecialty Hospital, Andheri West, Mumbai
- **Total Billed Amount:** **₹1,48,500**
- **Disputable Overcharges Flagged:** **₹56,000**
- **Findings:**
  - 7 Unbundled IRDAI Non-Payables (**₹22,000**): Admission fee (₹2,500), MRD file fee (₹1,800), Sterile gloves (₹2,400), RMO charges (₹6,000), Attendant diet (₹3,600), Infection control surcharge (₹4,500), Welcome kit (₹1,200).
  - **Room Rent Sub-limit Clash (₹34,000):** Billed room rent (₹7,500/day) vs. Policy limit (₹5,000/day) triggers a **33.3% proportionate cut** on Doctor consultation (₹18,000), OT charges (₹42,000), and Anesthesia fees (₹12,000) = **₹24,000** cut + **₹10,000** direct room excess!

### 🫀 Case B: Bengaluru Cardiac Cashless TPA Partial Approval
- **Hospital:** CareWell Heart & Orthopedic Institute, Bengaluru
- **Total Billed Amount:** **₹2,85,000**
- **Disputable Overcharges Flagged:** **₹25,100**
- **Findings:**
  - Unbundled OT Consumables outside procedure package (IRDAI List III): Gowns & drapes (₹5,500), Electrosurgical cautery plate (₹3,200), CSSD sterilization (₹4,800), Betadine OT prep (₹1,800).
  - Administrative overhead (₹3,500), TPA desk fee (₹2,500), Bio-medical waste (₹1,900).
  - Unindicated duplicate lab test (₹1,900 duplicate waste).
  - **Zero Room Rent Violation:** Billed rent (₹7,000/day) is within policy cap (₹8,000/day).

### 📄 Printable Synthetic Hospital Invoice:
Judges can open [`samples/sample_mumbai_hospital_bill.html`](file:///c:/Users/DELL/OneDrive/Desktop/Campus%20to%20Cloud%20Hackathon%202/samples/sample_mumbai_hospital_bill.html) in their browser, click **"Print to PDF"**, and test drag-and-drop file upload live with a realistic Indian hospital discharge bill.

---

## 5. Local Setup & Quick Start Guide

### Step 1: Run the Automated Unit Test Suite
Verify that all 11 unit tests pass:
```bash
node --test backend/tests/auditEngine.test.js
```
Expected output:
```text
✔ ClaimKavach IRDAI Rules & Normalization
✔ Case A: Mumbai Multi-Specialty Hospital Bill Audit (₹1,48,500)
✔ Case B: Bengaluru Cardiac / Orthopedic Cashless Partial Approval (₹2,85,000)
ℹ tests 11 | pass 11 | fail 0
```

### Step 2: Start the Frontend Application
Navigate into `frontend/` and launch the local Vite development server:
```bash
cd frontend
npm run dev
```
Open **`http://localhost:5173`** in your browser. The app runs in `local-mock` mode by default, executing the exact same deterministic audit engine locally with instant response times.

### Step 3: Run the Production Build Verification
To verify the production bundle:
```bash
cd frontend
npm run build
```

---

## 6. AWS SAM Deployment Guide (Live Cloud Backend)

When you are ready to deploy ClaimKavach to live AWS infrastructure:

### Prerequisites:
- AWS CLI configured with credentials (`aws configure`)
- AWS SAM CLI installed (`sam --version`)
- Model access enabled for **Amazon Nova Lite (`us.amazon.nova-lite-v1:0`)** in AWS Bedrock Console (`us-east-1`)

### 1. Build and Deploy SAM Template:
```bash
cd backend
sam build
sam deploy --guided
```
Provide the stack parameters:
- **Stack Name:** `claimkavach-stack`
- **AWS Region:** `us-east-1`
- **BedrockModelId:** `us.amazon.nova-lite-v1:0`

### 2. Seed IRDAI Rules into DynamoDB:
Once the stack finishes deploying, invoke the `/seed-rules` endpoint once using curl:
```bash
curl -X POST https://<Your-HttpApi-Id>.execute-api.us-east-1.amazonaws.com/seed-rules
```
This populates the 40+ IRDAI Master Circular rules into the `ClaimKavach_IrdaiRules` table.

### 3. Connect Frontend to AWS API Gateway:
In `frontend/.env`, switch to cloud mode:
```env
VITE_API_MODE=aws
VITE_API_URL=https://<Your-HttpApi-Id>.execute-api.us-east-1.amazonaws.com
VITE_AWS_REGION=us-east-1
```
Rebuild and deploy the frontend to **AWS Amplify** or **Amazon S3 + CloudFront**:
```bash
cd frontend
npm run build
```

---

## 7. $5 AWS Budget Alert Configuration Guide

To ensure zero surprise bills and strict adherence to the hackathon's Free Tier guidelines, follow these steps to set up an automated **$5 AWS Budget Alert**:

1. Log in to the **AWS Management Console** and navigate to **AWS Budgets** (`https://console.aws.amazon.com/billing/home#/budgets`).
2. Click **Create budget** -> Select **Cost budget (Recommended)**.
3. Configure the budget parameters:
   - **Period:** Monthly
   - **Budget renewal type:** Recurring budget
   - **Budgeting method:** Fixed
   - **Budgeted amount:** `$5.00`
4. Set up Threshold Alerts:
   - **Alert 1 (Actual):** Exceeds **80% ($4.00)** -> Enter your email address.
   - **Alert 2 (Forecasted):** Forecasted to exceed **100% ($5.00)** -> Enter your email address.
5. Click **Confirm budget**. AWS will now automatically email you if spending approaches $5.

---

## 8. Data Privacy & DPDP Act Compliance Declaration

- **100% Synthetic Demo Data:** All sample patient names (e.g., Rahul S. Mehta, Priya K. Sharma), policy numbers, and bill numbers are fictitious.
- **Zero Sensitive PII Retention:** ClaimKavach never requests, parses, or stores Aadhaar numbers, PAN cards, or permanent patient identity documents.
- **Short-Lived Processing:** Uploaded hospital bills are stored with an Amazon S3 **1-day auto-deletion lifecycle rule**.
- **Compliance with Indian DPDP Act 2023:** Built strictly adhering to the principle of purpose limitation and minimal data retention.

---

## 9. Repository Structure

```
ClaimKavach/
├── backend/
│   ├── data/
│   │   ├── irdai_non_payables.json         # 40+ IRDAI Annexure I rules (List I, II, III, IV)
│   │   └── synthetic_cases.json            # Case A (₹1,48,500) and Case B (₹2,85,000)
│   ├── src/
│   │   ├── auditEngine.js                  # Deterministic ₹ arithmetic & rule matcher
│   │   ├── aiProvider.js                   # Bedrock Nova Lite Converse API + Fallback adapter
│   │   ├── handlers/
│   │   │   ├── presign.js                  # S3 presigned PUT URL generator (5 MB cap)
│   │   │   ├── audit.js                    # Core audit orchestrator Lambda
│   │   │   ├── getAudit.js                 # Audit retrieval Lambda
│   │   │   └── seedRules.js                # One-click DynamoDB rule seeder
│   │   └── utils/
│   │       ├── response.js                 # CORS HTTP response helpers
│   │       └── multilingualTemplates.js    # English, Hindi, and Marathi templates & dispute letters
│   ├── tests/
│   │   └── auditEngine.test.js             # Automated test suite (11 unit tests)
│   ├── package.json
│   └── template.yaml                       # AWS SAM CloudFormation template (us-east-1)
├── frontend/
│   ├── public/
│   │   ├── samples/
│   │   │   └── sample_mumbai_hospital_bill.html # Printable A4 synthetic bill for demos
│   │   └── shield.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx                  # Top navigation & hackathon badges
│   │   │   ├── SampleSelector.jsx          # 1-click synthetic demo selector
│   │   │   ├── UploadZone.jsx              # Drag-and-drop bill upload + policy inputs
│   │   │   ├── ProcessingStatus.jsx        # 4-step pipeline status tracker
│   │   │   ├── AuditDashboard.jsx          # Top metrics & risk tier breakdown
│   │   │   ├── ProportionateDeductionCard.jsx # Room rent sub-limit analysis
│   │   │   ├── FlaggedItemsTable.jsx       # Filterable itemized IRDAI rule table
│   │   │   ├── MultilingualSummary.jsx     # English, Hindi, and Marathi explainer
│   │   │   ├── DisputeLetterModal.jsx      # Ready hospital & TPA dispute letters
│   │   │   ├── AwsArchitectureBanner.jsx   # Interactive AWS stack modal
│   │   │   └── Footer.jsx                  # Regulatory references & privacy notice
│   │   ├── services/
│   │   │   └── api.js                      # Dual local-mock and AWS API Gateway client
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .env.example
├── samples/
│   └── sample_mumbai_hospital_bill.html    # Standalone printable synthetic hospital bill
└── README.md
```

---

*ClaimKavach was built with ❤️ for the AWS Campus to Cloud Hackathon (Techfest, IIT Bombay).*
