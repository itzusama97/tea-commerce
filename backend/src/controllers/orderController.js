import { orderService } from '../services/orderService.js';
import { successResponse, paginatedResponse, errorResponse } from '../utils/response.js';

export const orderController = {
  async getOrders(req, res, next) {
    try {
      const { orders, pagination } = await orderService.getOrders(req.query);
      paginatedResponse(res, orders, pagination, 'Orders retrieved successfully');
    } catch (error) {
      next(error);
    }
  },

  async getOrder(req, res, next) {
    try {
      const order = await orderService.getOrderById(req.params.id);
      successResponse(res, order, 'Order retrieved successfully');
    } catch (error) {
      next(error);
    }
  },

  async updateOrderStatus(req, res, next) {
    try {
      const { status } = req.body;
      const order = await orderService.updateOrderStatus(req.params.id, status);
      successResponse(res, order, 'Order status updated successfully');
    } catch (error) {
      next(error);
    }
  },

  async createOrder(req, res, next) {
    try {
      const userId = req.user._id || req.user.id;
      const order = await orderService.createOrder(userId, req.body);
      successResponse(res, order, 'Order created successfully', 201);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  async getUserOrders(req, res, next) {
    try {
      const userId = req.user._id || req.user.id;
      const orders = await orderService.getUserOrders(userId);
      successResponse(res, orders, 'User orders retrieved successfully');
    } catch (error) {
      next(error);
    }
  }
};