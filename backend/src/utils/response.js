/**
 * Standard HTTP responses for AWS Lambda behind API Gateway HTTP API
 */

export const corsHeaders = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With'
};

export function buildSuccessResponse(data, statusCode = 200) {
  return {
    statusCode,
    headers: corsHeaders,
    body: JSON.stringify(data)
  };
}

export function buildErrorResponse(error, statusCode = 500) {
  console.error('[Lambda Error]:', error);
  return {
    statusCode,
    headers: corsHeaders,
    body: JSON.stringify({
      error: error.name || 'InternalServerError',
      message: error.message || 'An unexpected error occurred during audit processing.',
      timestamp: new Date().toISOString()
    })
  };
}
