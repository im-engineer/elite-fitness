// src/routes/adminRoutes.ts (with security for Swagger)
/**
 * @swagger
 * securitySchemes:
 *   bearerAuth:
 *     type: http
 *     scheme: bearer
 *     bearerFormat: JWT
 */
import express from 'express';
import { protect, adminOnly, adminOrReceptionist } from '../middleware/authMiddleware';
import {
  createTrainer,
  createMember,
  createReceptionist,
  updateUser,
  deleteUser,
  getAllUsers,
  searchUsers,
  createAdmin,
} from '../controllers/adminController';

const router = express.Router();
router.post('/create', createAdmin);

router.use(protect);

// Admin only routes
router.post('/trainers', adminOnly, createTrainer);
router.post('/receptionists', adminOnly, createReceptionist);
router.put('/users/:id', adminOnly, updateUser);
router.delete('/users/:id', adminOnly, deleteUser);
router.get('/users', adminOnly, getAllUsers);
// Admin or Receptionist
router.post('/members', adminOrReceptionist, createMember);

// Search (admin only, or adjust as needed)
router.get('/search', adminOnly, searchUsers);

export default router;