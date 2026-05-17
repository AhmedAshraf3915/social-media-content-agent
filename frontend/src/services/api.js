import axios from 'axios';

// Create axios instance for API communication
const API_BASE_URL = '/api'; // Uses Vite proxy to http://localhost:5000/api

const apiClient = axios.create({
	baseURL: API_BASE_URL,
	headers: {
		'Content-Type': 'application/json',
	},
	timeout: 60000, // 60 second timeout for long n8n workflows
});

/**
 * Generate social media content
 * @param {string} topic - The content topic
 * @param {string} tone - Desired tone (professional, casual, humorous, inspirational, educational)
 * @param {string} audience - Target audience
 * @returns {Promise<{success: boolean, data?: Object, error?: string}>}
 */
export const generateContent = async (topic, tone, audience) => {
	try {
		const response = await apiClient.post('/generate', {
			topic,
			tone,
			audience,
		});

		if (response.data.success) {
			return {
				success: true,
				data: response.data.data,
			};
		} else {
			return {
				success: false,
				error: response.data.message || 'Failed to generate content',
			};
		}
	} catch (error) {
		console.error('API Error:', error);

		// Handle different error scenarios
		if (error.response) {
			// Server responded with error status
			const status = error.response.status;
			const message = error.response.data?.message || error.response.statusText;

			if (status === 400) {
				return {
					success: false,
					error: `Validation error: ${message}`,
				};
			} else if (status === 503) {
				return {
					success: false,
					error: 'Service unavailable. Check if backend and n8n are running.',
				};
			} else if (status === 408) {
				return {
					success: false,
					error: 'Request timeout. Please try again.',
				};
			}

			return {
				success: false,
				error: message || 'Server error',
			};
		} else if (error.request) {
			// Request made but no response
			return {
				success: false,
				error: 'No response from server. Make sure backend is running on port 5000.',
			};
		} else {
			// Request setup error
			return {
				success: false,
				error: error.message || 'An unexpected error occurred',
			};
		}
	}
};

/**
 * Check if backend is healthy
 * @returns {Promise<boolean>}
 */
export const checkHealth = async () => {
	try {
		const response = await apiClient.get('/health', { timeout: 5000 });
		return response.data.success === true;
	} catch {
		return false;
	}
};

/**
 * Get backend status information
 * @returns {Promise<{success: boolean, data?: Object, error?: string}>}
 */
export const getStatus = async () => {
	try {
		const response = await apiClient.get('/status');
		if (response.data.success) {
			return {
				success: true,
				data: response.data.data,
			};
		}
		return { success: false, error: 'Could not fetch status' };
	} catch (error) {
		return { success: false, error: error.message };
	}
};

export default apiClient;
