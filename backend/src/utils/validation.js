// Validation helper functions for request validation

// Validate content generation request
export const validateGenerateRequest = (data) => {
	const errors = [];

	// Check topic
	if (!data.topic || typeof data.topic !== 'string') {
		errors.push('Topic is required and must be a string');
	} else if (data.topic.trim().length < 3) {
		errors.push('Topic must be at least 3 characters long');
	} else if (data.topic.length > 500) {
		errors.push('Topic must not exceed 500 characters');
	}

	// Check tone
	const validTones = ['professional', 'casual', 'humorous', 'inspirational', 'educational'];
	if (!data.tone || !validTones.includes(data.tone)) {
		errors.push(`Tone must be one of: ${validTones.join(', ')}`);
	}

	// Check audience
	if (!data.audience || typeof data.audience !== 'string') {
		errors.push('Audience is required and must be a string');
	} else if (data.audience.trim().length < 3) {
		errors.push('Audience must be at least 3 characters long');
	} else if (data.audience.length > 500) {
		errors.push('Audience must not exceed 500 characters');
	}

	if (errors.length > 0) {
		return { valid: false, errors };
	}

	return {
		valid: true,
		data: {
			topic: data.topic.trim(),
			tone: data.tone,
			audience: data.audience.trim(),
		},
	};
};

// Validate n8n response structure
export const validateN8nResponse = (response) => {
	if (!response || typeof response !== 'object') {
		return { valid: false, error: 'Invalid response format' };
	}

	const { data } = response;

	if (!data || typeof data !== 'object') {
		return { valid: false, error: 'Response data is missing' };
	}

	if (!data.linkedin || typeof data.linkedin !== 'object') {
		return { valid: false, error: 'LinkedIn content is missing' };
	}

	if (!data.instagram || typeof data.instagram !== 'object') {
		return { valid: false, error: 'Instagram content is missing' };
	}

	// Check LinkedIn fields
	if (!data.linkedin.post || typeof data.linkedin.post !== 'string') {
		return { valid: false, error: 'LinkedIn post is missing or invalid' };
	}

	if (!Array.isArray(data.linkedin.hashtags)) {
		return { valid: false, error: 'LinkedIn hashtags must be an array' };
	}

	if (!data.linkedin.cta || typeof data.linkedin.cta !== 'string') {
		return { valid: false, error: 'LinkedIn CTA is missing or invalid' };
	}

	// Check Instagram fields
	if (!data.instagram.caption || typeof data.instagram.caption !== 'string') {
		return { valid: false, error: 'Instagram caption is missing or invalid' };
	}

	if (!Array.isArray(data.instagram.hashtags)) {
		return { valid: false, error: 'Instagram hashtags must be an array' };
	}

	if (!data.instagram.cta || typeof data.instagram.cta !== 'string') {
		return { valid: false, error: 'Instagram CTA is missing or invalid' };
	}

	return { valid: true };
};
