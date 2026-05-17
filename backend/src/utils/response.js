// Centralized response formatting for consistent API responses

// Format successful response
export const successResponse = (data, message = 'Success') => {
	return {
		success: true,
		message,
		data,
		timestamp: new Date().toISOString(),
	};
};

// Format error response
export const errorResponse = (error, statusCode = 500) => {
	return {
		success: false,
		message: error.message || error || 'An error occurred',
		error: error.message || error || 'Unknown error',
		timestamp: new Date().toISOString(),
		statusCode,
	};
};

// Log request details for debugging
export const logRequest = (method, path, data = null) => {
	console.log(`[${new Date().toISOString()}] ${method} ${path}`, data ? JSON.stringify(data) : '');
};

// Log error with context
export const logError = (context, error) => {
	console.error(`[${new Date().toISOString()}] ERROR: ${context}`, error.message || error);
};
