// src/controllers/userController.ts (with Swagger JSDoc)
/**
 * @swagger
 * components:
 *   schemas:
 *     ProfileUpdate:
 *       type: object
 *       properties:
 *         fullName:
 *           type: string
 *         email:
 *           type: string
 *         # Add other updatable fields based on role
 */

/**
 * @swagger
 * /api/user/profile:
 *   get:
 *     summary: Get current user profile
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 *
 *   put:
 *     summary: Update current user profile
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProfileUpdate'
 *     responses:
 *       200:
 *         description: Updated profile
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 *
 *   delete:
 *     summary: Delete current user profile
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Account deleted
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
import { Request, Response } from 'express';
import User from '../models/User';
import Trainer from '../models/Trainer';
import Member from '../models/Member';

// Get current user profile
export const getProfile = async (req: Request, res: Response) => {
  try {
    const userId = req.user?._id; // From auth middleware
    let user;

    switch (req.user?.role) {
      case 'trainer':
        user = await Trainer.findById(userId);
        break;
      case 'member':
        user = await Member.findById(userId);
        break;
      default:
        user = await User.findById(userId);
    }

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Update profile (role-specific)
export const updateProfile = async (req: Request, res: Response) => {
  try {
    const userId = req.user?._id;
    const role = req.user?.role;
    let updatedUser;

    switch (role) {
      case 'trainer':
        updatedUser = await Trainer.findByIdAndUpdate(userId, req.body, {
          new: true,
          runValidators: true,
        });
        break;
      case 'member':
        updatedUser = await Member.findByIdAndUpdate(userId, req.body, {
          new: true,
          runValidators: true,
        });
        break;
      default:
        updatedUser = await User.findByIdAndUpdate(userId, req.body, {
          new: true,
          runValidators: true,
        });
    }

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(updatedUser);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// Delete own account (or admin deletes others - handle in adminController)
export const deleteProfile = async (req: Request, res: Response) => {
  try {
    const userId = req.user?._id;
    await User.findByIdAndDelete(userId);
    res.json({ message: 'Account deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};