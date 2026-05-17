import { generateContentViaAgent } from '../services/n8nService.js';
import {
	validateGenerateRequest,
	validateN8nResponse,
} from '../utils/validation.js';
import { successResponse, errorResponse, logRequest, logError } from '../utils/response.js';

/**
 * POST /api/generate
 * Generate social media content through n8n AI Agent workflow
 */
export const generateContent = async (req, res) => {
	try {
		// Log incoming request
		logRequest('POST', '/api/generate', req.body);

		// Validate request body
		const validation = validateGenerateRequest(req.body);
		if (!validation.valid) {
			const errorMessage = validation.errors.join(', ');
			console.warn(`[Validation] ${errorMessage}`);
			return res.status(400).json(
				errorResponse(new Error(errorMessage), 400)
			);
		}

		const { topic, tone, audience } = validation.data;

		console.log(`[Content Generation] Starting workflow for topic: "${topic}"`);

		// Call n8n AI Agent workflow to generate content
		const result = await generateContentViaAgent(topic, tone, audience);

		// Validate the n8n response structure
		const responseValidation = validateN8nResponse(result);
		if (!responseValidation.valid) {
			logError('Response Validation', responseValidation.error);
			return res.status(500).json(
				errorResponse(
					new Error(
						`Invalid n8n response: ${responseValidation.error}`
					),
					500
				)
			);
		}

		console.log(`[Content Generation] Successfully generated content`);

		// Return successful response with generated content
		return res.status(200).json(
			successResponse(result.data, 'Content generated successfully via n8n Agent')
		);
	} catch (error) {
		logError('Content Generation Error', error);

		// Handle specific error scenarios
		if (error.message.includes('n8n')) {
			return res.status(503).json(
				errorResponse(
					new Error(error.message),
					503 // Service Unavailable
				)
			);
		}

		if (error.message.includes('timeout')) {
			return res.status(408).json(
				errorResponse(
					new Error('Request timeout. n8n workflow is taking too long.'),
					408
				)
			);
		}

		// Generic error response
		return res.status(500).json(
			errorResponse(
				new Error(error.message || 'Failed to generate content'),
				500
			)
		);
	}
};

/**
 * GET /api/health
 * Health check endpoint to verify backend is running
 */
export const healthCheck = (req, res) => {
	res.status(200).json(
		successResponse(
			{
				status: 'healthy',
				backend: 'running',
				timestamp: new Date().toISOString(),
			},
			'Server is healthy'
		)
	);
};

/**
 * GET /api/status
 * Detailed status endpoint showing backend and n8n connection status
 */
export const statusCheck = async (req, res) => {
	const status = {
		backend: 'running',
		n8nUrl: process.env.N8N_WEBHOOK_URL || 'not configured',
		timestamp: new Date().toISOString(),
	};

	res.status(200).json(successResponse(status, 'Status check complete'));
};
