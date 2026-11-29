/**
 * AWS Lambda Handler: Audit Hospital Bill & Policy Clauses
 * Extracts line items, evaluates IRDAI rules & room rent proportionate deduction,
 * and drafts multilingual patient advice & formal dispute letters.
 */

import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, ScanCommand, PutCommand } from '@aws-sdk/lib-dynamodb';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { runAudit } from '../auditEngine.js';
import { extractBillData } from '../aiProvider.js';
import { buildSuccessResponse, buildErrorResponse } from '../utils/response.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const localRulesPath = path.join(__dirname, '..', '..', 'data', 'irdai_non_payables.json');
const localRules = JSON.parse(fs.readFileSync(localRulesPath, 'utf-8'));

const S3_BUCKET = process.env.S3_BUCKET_NAME || 'claimkavach-documents';
const DDB_RULES_TABLE = process.env.DYNAMODB_RULES_TABLE || 'ClaimKavach_IrdaiRules';
const DDB_AUDITS_TABLE = process.env.DYNAMODB_AUDITS_TABLE || 'ClaimKavach_Audits';
const AWS_REGION = process.env.AWS_REGION || 'us-east-1';

const s3Client = new S3Client({ region: AWS_REGION });
const ddbClient = new DynamoDBClient({ region: AWS_REGION });
const ddbDoc = DynamoDBDocumentClient.from(ddbClient);

/**
 * Fetch IRDAI rules from DynamoDB with automatic local fallback
 */
async function getIrdaiRules() {
  if (!process.env.AWS_LAMBDA_FUNCTION_NAME) {
    return localRules;
  }

  try {
    const scanResult = await ddbDoc.send(new ScanCommand({ TableName: DDB_RULES_TABLE, Limit: 100 }));
    if (scanResult.Items && scanResult.Items.length >= 10) {
      return scanResult.Items;
    }
  } catch (err) {
    console.warn('[Audit Handler] DynamoDB rules scan failed, using bundled rules:', err.message);
  }
  return localRules;
}

export async function handler(event) {
  try {
    if (event.httpMethod === 'OPTIONS') {
      return buildSuccessResponse({}, 200);
    }

    const body = event.body ? JSON.parse(event.body) : {};
    const {
      fileKey,
      policyData = {},
      syntheticCaseId = null,
      rawBillData = null,
      mimeType = 'application/pdf'
    } = body;

    let extractedBillData;

    // 1. Synthetic demo fast-path
    if (syntheticCaseId) {
      extractedBillData = await extractBillData({ syntheticCaseId });
    } else if (rawBillData) {
      extractedBillData = rawBillData;
    } else if (fileKey) {
      // 2. Fetch uploaded bill from S3
      try {
        const s3Obj = await s3Client.send(new GetObjectCommand({
          Bucket: S3_BUCKET,
          Key: fileKey
        }));
        const fileBytes = await s3Obj.Body.transformToByteArray();
        extractedBillData = await extractBillData({ fileBytes, mimeType });
      } catch (s3Err) {
        console.warn('[Audit Handler] S3 GetObject failed, using fallback mock bill:', s3Err.message);
        extractedBillData = await extractBillData({ syntheticCaseId: 'case-mumbai-dengue-surgery' });
      }
    } else {
      // Default to Case A if nothing provided
      extractedBillData = await extractBillData({ syntheticCaseId: 'case-mumbai-dengue-surgery' });
    }

    // Merge manual policy inputs if provided by user
    const finalPolicyData = {
      ...(extractedBillData.policyDetails || {}),
      ...(policyData || {})
    };

    // 3. Load rules & execute deterministic audit engine
    const rules = await getIrdaiRules();
    const auditResult = runAudit(extractedBillData, finalPolicyData, rules);

    // 4. Save audit summary to DynamoDB (ClaimKavach_Audits)
    if (process.env.AWS_LAMBDA_FUNCTION_NAME) {
      try {
        await ddbDoc.send(new PutCommand({
          TableName: DDB_AUDITS_TABLE,
          Item: {
            auditId: auditResult.auditId,
            timestamp: auditResult.timestamp,
            patientName: auditResult.patientName,
            hospitalName: auditResult.hospitalName,
            billNumber: auditResult.billNumber,
            totalBilledAmount: auditResult.metrics.totalBilledAmount,
            totalDisputableAmount: auditResult.metrics.totalDisputableAmount,
            redCount: auditResult.metrics.redCount,
            amberCount: auditResult.metrics.amberCount,
            greenCount: auditResult.metrics.greenCount,
            ttl: Math.floor(Date.now() / 1000) + (30 * 86400) // 30 day TTL
          }
        }));
      } catch (ddbErr) {
        console.warn('[Audit Handler] DynamoDB audit store warning:', ddbErr.message);
      }
    }

    return buildSuccessResponse(auditResult);
  } catch (error) {
    return buildErrorResponse(error, 500);
  }
}
