import axios from 'axios';
import { logError } from '../utils/response.js';

// Create axios instance for n8n communication
const n8nClient = axios.create({
	timeout: 30000, // 30 second timeout for n8n workflow
	headers: {
		'Content-Type': 'application/json',
	},
});

/**
 * Send request to n8n workflow and get generated content
 * The n8n workflow acts as an AI Agent that:
 * 1. Receives the request
 * 2. Processes the prompt
 * 3. Calls OpenAI API
 * 4. Formats and returns the response
 *
 * @param {string} topic - The content topic
 * @param {string} tone - The desired tone (professional, casual, etc.)
 * @param {string} audience - Target audience for the content
 * @returns {Object} Response with generated social media content
 */
export const generateContentViaAgent = async (topic, tone, audience) => {
	const webhookUrl = process.env.N8N_WEBHOOK_URL;

	if (!webhookUrl) {
		throw new Error(
			'n8n webhook URL not configured. Set N8N_WEBHOOK_URL in .env file'
		);
	}

	try {
		console.log(`[n8n Agent] Sending request to n8n workflow...`);
		console.log(`[n8n Agent] Topic: ${topic}, Tone: ${tone}, Audience: ${audience}`);

		// Send request to n8n webhook
		const response = await n8nClient.post(webhookUrl, {
			topic,
			tone,
			audience,
		});

		// Extract the data from n8n response
		const n8nData = response.data;

		console.log(`[n8n Agent] Response received from n8n workflow`);

		// n8n should return either:
		// 1. Direct data object with linkedin/instagram fields
		// 2. Wrapped response with data property
		const data = n8nData.data || n8nData;

		return {
			success: true,
			data,
			source: 'n8n-agent',
			timestamp: new Date().toISOString(),
		};
	} catch (error) {
		logError('n8n Agent Communication Error', error);

		// Provide specific error messages based on error type
		if (error.code === 'ECONNREFUSED') {
			throw new Error(
				'Cannot connect to n8n. Make sure n8n is running on port 5678 and the workflow is active'
			);
		}

		if (error.response?.status === 404) {
			throw new Error(
				'n8n webhook not found. Check the webhook path in your n8n workflow'
			);
		}

		if (error.response?.status === 400) {
			throw new Error(
				`n8n workflow error: ${error.response.data?.message || 'Invalid request'}`
			);
		}

		if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
			throw new Error(
				'n8n workflow took too long to respond. Try again or check n8n workflow performance'
			);
		}

		throw error;
	}
};
