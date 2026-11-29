/**
 * AWS Lambda Handler: Get Stored Audit Report by ID
 */

import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, GetCommand } from '@aws-sdk/lib-dynamodb';
import { buildSuccessResponse, buildErrorResponse } from '../utils/response.js';

const DDB_AUDITS_TABLE = process.env.DYNAMODB_AUDITS_TABLE || 'ClaimKavach_Audits';
const AWS_REGION = process.env.AWS_REGION || 'us-east-1';

const ddbClient = new DynamoDBClient({ region: AWS_REGION });
const ddbDoc = DynamoDBDocumentClient.from(ddbClient);

export async function handler(event) {
  try {
    if (event.httpMethod === 'OPTIONS') {
      return buildSuccessResponse({}, 200);
    }

    const auditId = event.pathParameters?.id;
    if (!auditId) {
      return buildErrorResponse(new Error('Missing auditId in path parameters'), 400);
    }

    if (!process.env.AWS_LAMBDA_FUNCTION_NAME) {
      return buildSuccessResponse({
        auditId,
        message: 'Audit record retrieved in local mock mode.',
        status: 'COMPLETED'
      });
    }

    const result = await ddbDoc.send(new GetCommand({
      TableName: DDB_AUDITS_TABLE,
      Key: { auditId }
    }));

    if (!result.Item) {
      return buildErrorResponse(new Error(`Audit report with ID ${auditId} not found`), 404);
    }

    return buildSuccessResponse(result.Item);
  } catch (error) {
    return buildErrorResponse(error, 500);
  }
}
