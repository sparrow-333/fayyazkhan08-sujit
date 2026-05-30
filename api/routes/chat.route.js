import express from 'express';
import { chat } from '../controllers/chat.controller.js';

const router = express.Router();

// Public — rate-limiting should be applied at infra level (nginx / express-rate-limit)
router.post('/', chat);

export default router;