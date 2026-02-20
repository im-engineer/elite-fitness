// src/controllers/adminController.ts

import { Request, Response } from 'express';
import User from '../models/User';
import Trainer from '../models/Trainer';
import Member from '../models/Member';

// src/controllers/adminController.ts (with Swagger JSDoc)
/**
 * @swagger
 * components:
 *   schemas:
 *     TrainerCreate:
 *       type: object
 *       required:
 *         - email
 *         - password
 *         - fullName
 *         - experience
 *         - specialization
 *         - certification
 *       properties:
 *         email:
 *           type: string
 *         password:
 *           type: string
 *         fullName:
 *           type: string
 *         experience:
 *           type: number
 *         specialization:
 *           type: array
 *           items:
 *             type: string
 *         certification:
 *           type: array
 *           items:
 *             type: string
 *         status:
 *           type: string
 *           enum: [active, onleave, inactive, suspended]
 *     MemberCreate:
 *       type: object
 *       required:
 *         - email
 *         - password
 *         - fullName
 *         - contact
 *         - membership
 *       properties:
 *         email:
 *           type: string
 *         password:
 *           type: string
 *         fullName:
 *           type: string
 *         contact:
 *           type: string
 *         membership:
 *           type: string
 *           enum: [premium, standard, basic]
 *         trainer:
 *           type: string  # ObjectId
 *         status:
 *           type: string
 *           enum: [active, inactive, suspended]
 *     ReceptionistCreate:
 *       type: object
 *       required:
 *         - email
 *         - password
 *         - fullName
 *       properties:
 *         email:
 *           type: string
 *         password:
 *           type: string
 *         fullName:
 *           type: string
 */

/**
 * @swagger
 * /api/admin/trainers:
 *   post:
 *     summary: Create a new trainer (admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TrainerCreate'
 *     responses:
 *       201:
 *         description: Trainer created
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       500:
 *         description: Server error
 *
 * /api/admin/members:
 *   post:
 *     summary: Create a new member (admin or receptionist)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/MemberCreate'
 *     responses:
 *       201:
 *         description: Member created
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       500:
 *         description: Server error
 *
 * /api/admin/receptionists:
 *   post:
 *     summary: Create a new receptionist (admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ReceptionistCreate'
 *     responses:
 *       201:
 *         description: Receptionist created
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       500:
 *         description: Server error
 *
 * /api/admin/users/{id}:
 *   put:
 *     summary: Update a user by ID (admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProfileUpdate'
 *     responses:
 *       200:
 *         description: User updated
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 *
 *   delete:
 *     summary: Delete a user by ID (admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User deleted
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 *
 * /api/admin/users:
 *   get:
 *     summary: Get all users with pagination, search, and filters (admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: role
 *         schema:
 *           type: string
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: List of users
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 users:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/User'
 *                 total:
 *                   type: integer
 *                 page:
 *                   type: integer
 *                 pages:
 *                   type: integer
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       500:
 *         description: Server error
 *
 * /api/admin/search:
 *   get:
 *     summary: Search users (admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: q
 *         required: true
 *         schema:
 *           type: string
 *       - in: query
 *         name: role
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Search results
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 *       400:
 *         description: Missing search query
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     AdminCreate:
 *       type: object
 *       required:
 *         - email
 *         - password
 *         - fullName
 *       properties:
 *         email:
 *           type: string
 *           example: admin@elitefitness.com
 *         password:
 *           type: string
 *           example: StrongPassword123
 *         fullName:
 *           type: string
 *           example: Super Admin
 */

/**
 * @swagger
 * /api/admin/create:
 *   post:
 *     summary: Create initial admin (no authorization required)
 *     tags: [Admin]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AdminCreate'
 *     responses:
 *       201:
 *         description: Admin created successfully
 *       400:
 *         description: Admin already exists or invalid data
 *       500:
 *         description: Server error
 */


/**
 * @swagger
 * components:
 *   schemas:
 *     UserBase:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         email:
 *           type: string
 *         role:
 *           type: string
 *           enum: [admin, receptionist, trainer, member]
 *         fullName:
 *           type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     AdminUser:
 *       allOf:
 *         - $ref: '#/components/schemas/UserBase'
 *     ReceptionistUser:
 *       allOf:
 *         - $ref: '#/components/schemas/UserBase'
 *     TrainerUser:
 *       allOf:
 *         - $ref: '#/components/schemas/UserBase'
 *         - type: object
 *           properties:
 *             experience:
 *               type: number
 *             specialization:
 *               type: array
 *               items: { type: string }
 *             certification:
 *               type: array
 *               items: { type: string }
 *             status:
 *               type: string
 *             activeClients:
 *               type: number
 *     MemberUser:
 *       allOf:
 *         - $ref: '#/components/schemas/UserBase'
 *         - type: object
 *           properties:
 *             contact:
 *               type: string
 *             membership:
 *               type: string
 *             trainerName:
 *               type: string
 *             trainerEmail:
 *               type: string
 *             status:
 *               type: string
 */

/**
 * @swagger
 * /api/admin/users:
 *   get:
 *     summary: Get all users with pagination, search, filters, and role-based population
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: role
 *         schema:
 *           type: string
 *           enum: [admin, receptionist, trainer, member]
 *         description: When role=member → trainer name & email are populated. When role=trainer → activeClients count is included.
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search by fullName or email (case-insensitive)
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: Paginated list of users (role-specific fields included)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 users:
 *                   type: array
 *                   items:
 *                     oneOf:
 *                       - $ref: '#/components/schemas/AdminUser'
 *                       - $ref: '#/components/schemas/ReceptionistUser'
 *                       - $ref: '#/components/schemas/TrainerUser'
 *                       - $ref: '#/components/schemas/MemberUser'
 *                 total:
 *                   type: integer
 *                 page:
 *                   type: integer
 *                 pages:
 *                   type: integer
 *       401:
 *         description: Unauthorized - no valid token
 *       403:
 *         description: Forbidden - insufficient permissions
 *       500:
 *         description: Server error
 */



// Create Admin (no auth middleware to allow initial setup)
export const createAdmin = async (req: Request, res: Response) => {
  try {
    const { email, password, fullName } = req.body;

    if (!email || !password || !fullName) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Prevent multiple admins (optional but recommended)
    // const adminExists = await User.findOne({ role: 'admin' });
    // if (adminExists) {
    //   return res.status(400).json({ message: 'Admin already exists' });
    // }

    const admin = new User({
      email,
      password,
      fullName,
      role: 'admin',
    });

    await admin.save();

    res.status(201).json({
      message: 'Admin created successfully',
      admin: {
        id: admin._id,
        email: admin.email,
        fullName: admin.fullName,
        role: admin.role,
        createdAt: admin.createdAt,
      },
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};


// Create Trainer (admin only)
export const createTrainer = async (req: Request, res: Response) => {
  try {
    const {
      email,
      password,
      fullName,
      experience,
      specialization,
      certification,
      status,
    } = req.body;

    const trainer = new Trainer({
      email,
      password,
      role: 'trainer',
      fullName,
      experience,
      specialization,
      certification,
      status,
    });

    await trainer.save();

    res.status(201).json({
      message: 'Trainer created',
      trainer,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// Create Member (admin or receptionist)
export const createMember = async (req: Request, res: Response) => {
  try {
    const {
      email,
      password,
      fullName,
      contact,
      membership,
      trainer, // trainerId
      status,
    } = req.body;

    // Validate trainer exists if provided
    if (trainer) {
      const trainerExists = await Trainer.findById(trainer);
      if (!trainerExists) {
        return res.status(400).json({ message: 'Invalid trainer ID' });
      }
    }

    const member = new Member({
      email,
      password,
      role: 'member',
      fullName,
      contact,
      membership,
      trainer,
      status,
    });

    await member.save();

    // Update trainer's activeMembersCount if assigned and active
    if (trainer && status === 'active') {
      await Trainer.findByIdAndUpdate(trainer, { $inc: { activeMembersCount: 1 } });
    }

    // Populate trainer name for response
    const populatedMember = await Member.findById(member._id).populate('trainer', 'fullName email');

    res.status(201).json({
      message: 'Member created successfully',
      member : populatedMember,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// Create Receptionist (admin only)
export const createReceptionist = async (req: Request, res: Response) => {
  try {
    const { email, password, fullName } = req.body;

    const receptionist = new User({
      email,
      password,
      role: 'receptionist',
      fullName,
    });

    await receptionist.save();

    res.status(201).json({
      message: 'Receptionist created',
      receptionist,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// Update any user (admin only)
export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    let updatedUser;

    switch (user.role) {
      case 'trainer':
        updatedUser = await Trainer.findByIdAndUpdate(id, req.body, {
          new: true,
          runValidators: true,
        });
        break;

      case 'member':
        updatedUser = await Member.findByIdAndUpdate(id, req.body, {
          new: true,
          runValidators: true,
        });
        break;

      default:
        updatedUser = await User.findByIdAndUpdate(id, req.body, {
          new: true,
          runValidators: true,
        });
    }

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found after update' });
    }

    res.json(updatedUser);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// Delete any user (admin only)
export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ message: 'User deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};


// Get all users (admin only) with search and filter
export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const { role, status, search, page = 1, limit = 10 } = req.query;

    const query: any = {};
    if (role) query.role = role;
    if (status) query.status = status;
    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    let users: any[] = [];
    let total: number;

    // Role-specific query handling
    if (role === 'trainer') {
      const trainerQuery = Trainer.find(query)
        .select('fullName email experience specialization certification status activeMembersCount createdAt updatedAt')
        .limit(Number(limit))
        .skip((Number(page) - 1) * Number(limit))
        .sort({ createdAt: -1 })
        .lean();

      users = await trainerQuery;
      total = await Trainer.countDocuments(query);

      // Rename field for frontend clarity (optional)
      users = users.map((trainer: any) => ({
        ...trainer,
        activeClients: trainer.activeMembersCount || 0,
      }));
    } 
    else if (role === 'member') {
      const memberQuery = Member.find(query)
        .populate('trainer', 'fullName email')
        .limit(Number(limit))
        .skip((Number(page) - 1) * Number(limit))
        .sort({ createdAt: -1 })
        .lean();

      users = await memberQuery;
      total = await Member.countDocuments(query);

      // Clean & enrich response
      users = users.map((member: any) => {
        const plain = { ...member };
        if (plain.trainer) {
          plain.trainerName = plain.trainer.fullName || 'Unknown Trainer';
          plain.trainerEmail = plain.trainer.email || '—';
          // Optional: remove raw trainer ObjectId if not needed
          // delete plain.trainer;
        } else {
          plain.trainerName = 'Not Assigned';
          plain.trainerEmail = '—';
        }
        return plain;
      });
    } 
    else {
      // All other roles (admin, receptionist) or no role filter
      users = await User.find(query)
        .limit(Number(limit))
        .skip((Number(page) - 1) * Number(limit))
        .sort({ createdAt: -1 })
        .lean();

      total = await User.countDocuments(query);
    }

    res.json({
      users,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
    });
  } catch (error: any) {
    console.error('getAllUsers error:', error);
    res.status(500).json({ 
      message: error.message || 'Failed to fetch users' 
    });
  }
};


// Optional: Keep separate getMembers if you prefer (but not necessary now)
export const getMembers = async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 10, search, status } = req.query;

    const query: any = { role: 'member' };
    if (status) query.status = status;
    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const members = await Member.find(query)
      .populate('trainer', 'fullName email')
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit))
      .sort({ createdAt: -1 })
      .lean();

    const total = await Member.countDocuments(query);

    const formatted = members.map((m: any) => {
      const plain = { ...m };
      if (plain.trainer) {
        plain.trainerName = plain.trainer.fullName || 'Unknown';
        plain.trainerEmail = plain.trainer.email || '—';
      }
      return plain;
    });

    res.json({
      members: formatted,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Search users (general, but role-protected if needed)
export const searchUsers = async (req: Request, res: Response) => {
  try {
    const { q, role } = req.query;
    if (!q) {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const query: any = {
      $or: [
        { fullName: { $regex: q, $options: 'i' } },
        { email: { $regex: q, $options: 'i' } },
      ],
    };
    if (role) query.role = role;

    const users = await User.find(query).limit(20);
    res.json(users);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

