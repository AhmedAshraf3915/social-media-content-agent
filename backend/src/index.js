import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import contentRoutes from './routes/contentRoutes.js';

// Load environment variables from .env file
dotenv.config();

// Create Express application
const app = express();
const PORT = process.env.PORT || 5000;

// ============================================
// MIDDLEWARE
// ============================================

// Enable CORS - allows frontend to make requests to this backend
app.use(
	cors({
		origin: ['http://localhost:3000', 'http://localhost:5173'], // Vite dev server ports
		credentials: true,
	})
);

// Parse JSON request bodies
app.use(express.json({ limit: '10mb' }));

// Parse URL-encoded request bodies
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging middleware
app.use((req, res, next) => {
	console.log(
		`[${new Date().toISOString()}] ${req.method} ${req.path} - IP: ${req.ip}`
	);
	next();
});

// ============================================
// ROUTES
// ============================================

// Root endpoint - API documentation
app.get('/', (req, res) => {
	res.json({
		name: 'Social Media Content Agent API',
		version: '1.0.0',
		description: 'AI-powered social media content generation with n8n workflow',
		status: 'online',
		endpoints: {
			health: 'GET /api/health',
			status: 'GET /api/status',
			generate: 'POST /api/generate',
		},
		example_request: {
			url: 'POST /api/generate',
			body: {
				topic: 'Artificial Intelligence in Healthcare',
				tone: 'professional',
				audience: 'startup founders',
			},
		},
	});
});

// API routes
app.use('/api', contentRoutes);

// ============================================
// ERROR HANDLING
// ============================================

// 404 - Route not found
app.use((req, res) => {
	res.status(404).json({
		success: false,
		message: 'Route not found',
		path: req.path,
		timestamp: new Date().toISOString(),
	});
});

// Global error handler
app.use((err, req, res, next) => {
	console.error('Global Error Handler:', err);

	const statusCode = err.statusCode || err.status || 500;
	const message = err.message || 'Internal server error';

	res.status(statusCode).json({
		success: false,
		message,
		error: process.env.NODE_ENV === 'development' ? err.stack : undefined,
		timestamp: new Date().toISOString(),
	});
});

// ============================================
// SERVER STARTUP
// ============================================

app.listen(PORT, () => {
	console.log(`
╔════════════════════════════════════════════════════╗
║  Social Media Content Agent Backend                ║
║  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ║
║  Status: ✅ Running                                ║
║  Port: ${PORT}                                       ║
║  n8n Webhook: ${process.env.N8N_WEBHOOK_URL || 'Not configured'}
║  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ║
║  API: http://localhost:${PORT}/api                  ║
║  Health: http://localhost:${PORT}/api/health       ║
║  Status: http://localhost:${PORT}/api/status       ║
╚════════════════════════════════════════════════════╝
  `);

	// Warn if n8n URL is not configured
	if (!process.env.N8N_WEBHOOK_URL) {
		console.warn(
			'⚠️  WARNING: N8N_WEBHOOK_URL is not set in .env file'
		);
		console.warn(
			'   Please configure your n8n webhook URL before making requests'
		);
	}
});

export default app;
