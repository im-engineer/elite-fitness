// src/routes/authRoutes.ts
import express from 'express';
import { login,logout } from '../controllers/authController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/login', login);
router.post('/logout', protect, logout);

export default router;