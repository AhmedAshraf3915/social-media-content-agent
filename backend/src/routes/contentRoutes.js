import express from 'express';
import { generateContent, healthCheck, statusCheck } from '../controllers/contentController.js';

const router = express.Router();

// API Routes
router.post('/generate', generateContent);
router.get('/health', healthCheck);
router.get('/status', statusCheck);

export default router;
