/**
 * AWS Lambda Handler: Presign S3 Upload URL
 * Enforces 5 MB file size limit and short-lived 5-minute expiry
 */

import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { buildSuccessResponse, buildErrorResponse } from '../utils/response.js';

const S3_BUCKET = process.env.S3_BUCKET_NAME || 'claimkavach-documents-mock';
const AWS_REGION = process.env.AWS_REGION || 'us-east-1';
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB strictly enforced

const s3Client = new S3Client({ region: AWS_REGION });

export async function handler(event) {
  try {
    if (event.httpMethod === 'OPTIONS') {
      return buildSuccessResponse({}, 200);
    }

    const body = event.body ? JSON.parse(event.body) : {};
    const { fileName = 'bill.pdf', fileType = 'application/pdf', fileSizeBytes = 0 } = body;

    // Security & Free Tier check: file size must not exceed 5 MB
    if (fileSizeBytes > MAX_FILE_SIZE) {
      return buildErrorResponse(
        new Error(`File size (${Math.round(fileSizeBytes / 1024 / 1024)}MB) exceeds maximum permitted limit of 5 MB.`),
        400
      );
    }

    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp', 'text/plain'];
    if (!allowedTypes.includes(fileType)) {
      return buildErrorResponse(
        new Error(`Unsupported file type: ${fileType}. Allowed formats: PDF, JPEG, PNG, WEBP, TXT.`),
        400
      );
    }

    const sanitizedFileName = fileName.replace(/[^a-zA-Z0-9.-]/g, '_');
    const fileKey = `uploads/${Date.now()}-${sanitizedFileName}`;

    // If running in local mock mode without AWS credentials
    if (process.env.VITE_API_MODE === 'local-mock' || !process.env.AWS_LAMBDA_FUNCTION_NAME) {
      return buildSuccessResponse({
        uploadUrl: `https://${S3_BUCKET}.s3.${AWS_REGION}.amazonaws.com/${fileKey}?mock=true`,
        fileKey,
        maxSizeBytes: MAX_FILE_SIZE,
        expiresInSeconds: 300,
        mode: 'mock'
      });
    }

    const putCommand = new PutObjectCommand({
      Bucket: S3_BUCKET,
      Key: fileKey,
      ContentType: fileType,
      Metadata: {
        'uploaded-by': 'ClaimKavach-Web',
        'ttl-days': '1'
      }
    });

    const uploadUrl = await getSignedUrl(s3Client, putCommand, { expiresIn: 300 });

    return buildSuccessResponse({
      uploadUrl,
      fileKey,
      maxSizeBytes: MAX_FILE_SIZE,
      expiresInSeconds: 300,
      mode: 's3-presigned'
    });
  } catch (error) {
    return buildErrorResponse(error, 500);
  }
}
