import { Router } from 'express';
import { changePassword, getMe, login, verifyToken } from '../controllers/authController';
import { protect } from '../middleware/auth';
import { validate } from '../middleware/validator';
import { changePasswordValidation, loginValidation } from '../utils/validation';

const router = Router();

// Public routes
router.post('/login', validate(loginValidation), login);

// Protected routes
router.get('/me', protect, getMe);
router.get('/verify', protect, verifyToken);
router.put('/change-password', protect, validate(changePasswordValidation), changePassword);

export default router;