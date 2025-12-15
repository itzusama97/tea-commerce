import User from '../models/User.js';
import { successResponse, errorResponse } from '../utils/response.js';

export const userController = {
  async getAllUsers(req, res, next) {
    try {
      const { search, role, status } = req.query;
      let query = {};
      
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } }
        ];
      }
      
      if (role) query.role = role;
      if (status) query.isBlocked = status === 'blocked';
      
      const users = await User.find(query).select('-password').sort({ createdAt: -1 });
      successResponse(res, users, 'Users retrieved successfully');
    } catch (error) {
      next(error);
    }
  },

  async getAllAdmins(req, res, next) {
    try {
      const { search } = req.query;
      let query = { role: { $in: ['admin', 'superadmin'] } };
      
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } }
        ];
      }
      
      const admins = await User.find(query).select('-password').sort({ createdAt: -1 });
      successResponse(res, admins, 'Admins retrieved successfully');
    } catch (error) {
      next(error);
    }
  },

  async toggleUserStatus(req, res, next) {
    try {
      const { userId } = req.params;
      const user = await User.findById(userId);
      
      if (!user) {
        return errorResponse(res, 'User not found', 404);
      }
      
      user.isBlocked = !user.isBlocked;
      await user.save();
      
      const message = user.isBlocked ? 'User blocked successfully' : 'User unblocked successfully';
      successResponse(res, { user: { ...user.toObject(), password: undefined } }, message);
    } catch (error) {
      next(error);
    }
  },

  async updateUserRole(req, res, next) {
    try {
      const { userId } = req.params;
      const { role } = req.body;
      
      if (!['user', 'admin'].includes(role)) {
        return errorResponse(res, 'Invalid role', 400);
      }
      
      const user = await User.findByIdAndUpdate(
        userId,
        { role },
        { new: true }
      ).select('-password');
      
      if (!user) {
        return errorResponse(res, 'User not found', 404);
      }
      
      successResponse(res, { user }, 'User role updated successfully');
    } catch (error) {
      next(error);
    }
  },

  async createAdmin(req, res, next) {
    try {
      const { name, email, password } = req.body;
      
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return errorResponse(res, 'User already exists with this email', 400);
      }
      
      const admin = await User.create({ name, email, password, role: 'admin' });
      successResponse(res, { admin: { ...admin.toObject(), password: undefined } }, 'Admin created successfully', 201);
    } catch (error) {
      next(error);
    }
  },

  async removeAdmin(req, res, next) {
    try {
      const { userId } = req.params;
      const user = await User.findById(userId);
      
      if (!user) {
        return errorResponse(res, 'User not found', 404);
      }
      
      if (user.role === 'superadmin') {
        return errorResponse(res, 'Cannot remove superadmin', 403);
      }
      
      user.role = 'user';
      await user.save();
      
      successResponse(res, { user: { ...user.toObject(), password: undefined } }, 'Admin removed successfully');
    } catch (error) {
      next(error);
    }
  }
};

// Legacy exports for backward compatibility
export const blockUser = userController.toggleUserStatus;
export const unblockUser = userController.toggleUserStatus;
export const getAllUsers = userController.getAllUsers;