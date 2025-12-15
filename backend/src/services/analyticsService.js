import Order from '../models/Order.js';
import User from '../models/User.js';
import Product from '../models/Product.js';

export const analyticsService = {
  async getDashboardStats() {
    const [
      totalUsers,
      totalAdmins,
      orderStats,
      totalRevenue,
      stockStats,
      topProducts,
      monthlyRevenue,
      lowStockCount
    ] = await Promise.all([
      User.countDocuments({ role: 'user' }),
      User.countDocuments({ role: { $in: ['admin', 'superadmin'] } }),
      Order.aggregate([
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 }
          }
        }
      ]),
      Order.aggregate([
        { $match: { status: { $ne: 'cancelled' } } },
        { $group: { _id: null, total: { $sum: '$total' } } }
      ]),
      Product.aggregate([
        {
          $group: {
            _id: null,
            totalStock: { $sum: '$stock' },
            totalProducts: { $sum: 1 }
          }
        }
      ]),
      Order.aggregate([
        { $unwind: '$items' },
        { $group: { 
          _id: '$items.productName', 
          sales: { $sum: '$items.quantity' }
        }},
        { $sort: { sales: -1 } },
        { $limit: 5 }
      ]),
      Order.aggregate([
        {
          $group: {
            _id: {
              year: { $year: '$createdAt' },
              month: { $month: '$createdAt' }
            },
            revenue: { $sum: '$total' }
          }
        },
        { $sort: { '_id.year': 1, '_id.month': 1 } },
        { $limit: 6 }
      ]),
      Product.countDocuments({ stock: { $lt: 10 } })
    ]);

    // Process order stats
    const totalOrders = { pending: 0, shipped: 0, delivered: 0 };
    orderStats.forEach(stat => {
      totalOrders[stat._id] = stat.count;
    });

    // Process monthly revenue with month names
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const revenueData = monthlyRevenue.map(item => ({
      month: monthNames[item._id.month - 1],
      revenue: item.revenue
    }));

    // Process top products
    const topProductsData = topProducts.map(item => ({
      name: item._id,
      sales: item.sales
    }));

    return {
      totalUsers,
      totalAdmins,
      totalOrders,
      totalRevenue: totalRevenue[0]?.total || 0,
      totalStock: stockStats[0]?.totalStock || 0,
      lowStockAlerts: lowStockCount,
      revenueData,
      topProducts: topProductsData
    };
  },

  async getStockAlerts() {
    const lowStockProducts = await Product.find({
      $or: [
        { stock: { $lt: 10 } },
        { 'variants.stock': { $lt: 10 } }
      ],
      isActive: true
    });

    return lowStockProducts;
  }
};