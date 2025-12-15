import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { getPagination, getPaginationData } from '../utils/pagination.js';

export const orderService = {
  async getOrders(query) {
    const { page, limit, status, search, startDate, endDate } = query;
    const { page: pageNum, limit: limitNum, skip } = getPagination(page, limit);

    // Build filter object
    const filter = {};
    
    if (status) filter.status = status;
    
    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }

    // Search by order ID or user details
    if (search) {
      filter.$or = [
        { orderId: { $regex: search, $options: 'i' } }
      ];
    }

    const [orders, total] = await Promise.all([
      Order.find(filter)
        .populate('user', 'name email')
        .populate('items.product', 'name')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum),
      Order.countDocuments(filter)
    ]);

    const pagination = getPaginationData(total, pageNum, limitNum);
    
    return { orders, pagination };
  },

  async getOrderById(id) {
    const order = await Order.findById(id)
      .populate('user', 'name email')
      .populate('items.product', 'name category');
    
    if (!order) {
      throw new Error('Order not found');
    }
    
    return order;
  },

  async updateOrderStatus(orderId, newStatus) {
    const validStatuses = ['pending', 'shipped', 'delivered'];
    
    if (!validStatuses.includes(newStatus)) {
      throw new Error('Invalid order status');
    }

    const order = await Order.findById(orderId);
    if (!order) {
      throw new Error('Order not found');
    }

    // Validate status transition
    const currentStatus = order.status;
    const validTransitions = {
      'pending': ['shipped'],
      'shipped': ['delivered'],
      'delivered': []
    };

    if (!validTransitions[currentStatus].includes(newStatus)) {
      throw new Error(`Cannot change status from ${currentStatus} to ${newStatus}`);
    }

    order.status = newStatus;
    await order.save();

    return await this.getOrderById(orderId);
  },

  async createOrder(userId, orderData) {
    console.log('Creating order for user:', userId);
    const { items, shippingAddress } = orderData;
    
    if (!items || !Array.isArray(items) || items.length === 0) {
      throw new Error('Order must contain at least one item');
    }
    
    // Validate stock and calculate total
    let total = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) {
        throw new Error(`Product not found: ${item.productId}`);
      }

      let itemPrice = parseFloat(product.price) || 4.85;
      let variant = null;
      let availableStock = product.stock || 100;

      if (item.variantId) {
        variant = product.variants.id(item.variantId);
        if (variant) {
          itemPrice = itemPrice + (parseFloat(variant.priceDiff) || 0);
          availableStock = variant.stock || availableStock;
        }
      }

      // Check stock availability
      if (availableStock < item.quantity) {
        throw new Error(`Insufficient stock for ${product.name}`);
      }

      const itemTotal = itemPrice * item.quantity;
      total += itemTotal;

      orderItems.push({
        product: product._id,
        productName: product.name,
        variant: variant ? { name: variant.name, priceDiff: variant.priceDiff || 0 } : null,
        quantity: item.quantity,
        price: itemPrice
      });
    }

    // Generate orderId
    const orderCount = await Order.countDocuments();
    const orderId = `ORD${String(orderCount + 1).padStart(6, '0')}`;

    // Create order
    const order = new Order({
      orderId,
      user: userId,
      items: orderItems,
      total: parseFloat(total.toFixed(2)),
      shippingAddress: shippingAddress || {
        street: 'Default Street',
        city: 'Default City',
        state: 'Default State',
        zipCode: '12345',
        country: 'Netherlands'
      }
    });

    await order.save();
    console.log('Order saved with user ID:', order.user);

    return await this.getOrderById(order._id);
  },

  async getUserOrders(userId) {
    console.log('Getting orders for user:', userId);
    const orders = await Order.find({ user: userId })
      .populate('items.product', 'name category')
      .sort({ createdAt: -1 });
    
    console.log('Found orders:', orders.length);
    return orders;
  }
};