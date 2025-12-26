import { NextFunction, Request, Response } from 'express';
import { AppError } from '../middleware/errorHandler';
import { Admin } from '../models';
import { AuthRequest } from '../types';
import { generateToken } from '../utils/jwt';
import { sendSuccess } from '../utils/response';

// @desc    Login admin
// @route   POST /api/admin/login
// @access  Public
export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { email, password } = req.body;

    // Find admin with password field
    const admin = await Admin.findOne({ email }).select('+password');

    if (!admin) {
      throw new AppError('Invalid credentials', 401);
    }

    // Check password
    const isPasswordCorrect = await admin.comparePassword(password);

    if (!isPasswordCorrect) {
      throw new AppError('Invalid credentials', 401);
    }

    // Update last login
    admin.lastLogin = new Date();
    await admin.save();

    // Generate token
    const token = generateToken({
      id: admin._id.toString(),
      email: admin.email,
    });

    sendSuccess(
      res,
      {
        token,
        admin: {
          id: admin._id,
          email: admin.email,
          name: admin.name,
          lastLogin: admin.lastLogin,
        },
      },
      'Login successful',
      200
    );
  } catch (error) {
    next(error);
  }
};

// @desc    Get current admin info
// @route   GET /api/admin/me
// @access  Private
export const getMe = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const admin = await Admin.findById(req.user?.id);

    if (!admin) {
      throw new AppError('Admin not found', 404);
    }

    sendSuccess(res, {
      id: admin._id,
      email: admin.email,
      name: admin.name,
      lastLogin: admin.lastLogin,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Verify token
// @route   GET /api/admin/verify
// @access  Private
export const verifyToken = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    sendSuccess(
      res,
      {
        valid: true,
        user: req.user,
      },
      'Token is valid'
    );
  } catch (error) {
    next(error);
  }
};

// @desc    Change password
// @route   PUT /api/admin/change-password
// @access  Private
export const changePassword = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { currentPassword, newPassword } = req.body;

    const admin = await Admin.findById(req.user?.id).select('+password');

    if (!admin) {
      throw new AppError('Admin not found', 404);
    }

    // Verify current password
    const isPasswordCorrect = await admin.comparePassword(currentPassword);

    if (!isPasswordCorrect) {
      throw new AppError('Current password is incorrect', 401);
    }

    // Update password
    admin.password = newPassword;
    await admin.save();

    sendSuccess(res, null, 'Password changed successfully');
  } catch (error) {
    next(error);
  }
};