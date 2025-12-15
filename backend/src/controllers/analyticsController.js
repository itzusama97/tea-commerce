import { analyticsService } from '../services/analyticsService.js';
import { successResponse } from '../utils/response.js';

export const analyticsController = {
  async getDashboardStats(req, res, next) {
    try {
      const stats = await analyticsService.getDashboardStats();
      successResponse(res, stats, 'Dashboard statistics retrieved successfully');
    } catch (error) {
      next(error);
    }
  },

  async getStockAlerts(req, res, next) {
    try {
      const alerts = await analyticsService.getStockAlerts();
      successResponse(res, alerts, 'Stock alerts retrieved successfully');
    } catch (error) {
      next(error);
    }
  }
};