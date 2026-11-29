/**
 * AWS Lambda Handler: Seed IRDAI Master Circular Non-Payable Rules into DynamoDB
 */

import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, BatchWriteCommand } from '@aws-sdk/lib-dynamodb';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSuccessResponse, buildErrorResponse } from '../utils/response.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rulesPath = path.join(__dirname, '..', '..', 'data', 'irdai_non_payables.json');
const irdaiRules = JSON.parse(fs.readFileSync(rulesPath, 'utf-8'));

const DDB_RULES_TABLE = process.env.DYNAMODB_RULES_TABLE || 'ClaimKavach_IrdaiRules';
const AWS_REGION = process.env.AWS_REGION || 'us-east-1';

const ddbClient = new DynamoDBClient({ region: AWS_REGION });
const ddbDoc = DynamoDBDocumentClient.from(ddbClient);

export async function handler(event) {
  try {
    if (event.httpMethod === 'OPTIONS') {
      return buildSuccessResponse({}, 200);
    }

    if (!process.env.AWS_LAMBDA_FUNCTION_NAME) {
      return buildSuccessResponse({
        message: 'Seeded in local mock mode.',
        count: irdaiRules.length,
        rules: irdaiRules.map(r => ({ id: r.id, name: r.name, list: r.list }))
      });
    }

    // DynamoDB batchWrite allows maximum 25 items per request
    const batchSize = 25;
    let seededCount = 0;

    for (let i = 0; i < irdaiRules.length; i += batchSize) {
      const chunk = irdaiRules.slice(i, i + batchSize);
      const putRequests = chunk.map(rule => ({
        PutRequest: {
          Item: {
            ...rule,
            updatedAt: new Date().toISOString()
          }
        }
      }));

      await ddbDoc.send(new BatchWriteCommand({
        RequestItems: {
          [DDB_RULES_TABLE]: putRequests
        }
      }));

      seededCount += chunk.length;
    }

    return buildSuccessResponse({
      message: 'Successfully seeded IRDAI Non-Payables into DynamoDB.',
      tableName: DDB_RULES_TABLE,
      count: seededCount,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return buildErrorResponse(error, 500);
  }
}
