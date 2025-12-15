import Product from '../models/Product.js';
import { getPagination, getPaginationData } from '../utils/pagination.js';

export const productService = {
  async getProducts(query) {
    const { page, limit, category, minPrice, maxPrice, rating, flavor, sort, order, search } = query;
    const { page: pageNum, limit: limitNum, skip } = getPagination(page, limit);

    // Build filter object
    const filter = { isActive: true };
    
    if (category) {
      if (Array.isArray(category)) {
        filter.category = { $in: category };
      } else {
        filter.category = category;
      }
    }
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseFloat(minPrice);
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
    }
    if (rating) filter.rating = { $gte: parseFloat(rating) };
    if (flavor) filter.flavor = new RegExp(flavor, 'i');
    if (search) {
      filter.$or = [
        { name: new RegExp(search, 'i') },
        { description: new RegExp(search, 'i') },
        { flavor: new RegExp(search, 'i') }
      ];
    }

    // Build sort object
    const sortObj = {};
    if (sort === 'price-low') {
      sortObj.price = 1;
    } else if (sort === 'price-high') {
      sortObj.price = -1;
    } else if (sort === 'name') {
      sortObj.name = 1;
    } else if (sort === 'rating') {
      sortObj.rating = -1;
    } else {
      sortObj.createdAt = -1;
    }

    const [products, total] = await Promise.all([
      Product.find(filter)
        .sort(sortObj)
        .skip(skip)
        .limit(limitNum),
      Product.countDocuments(filter)
    ]);

    const pagination = getPaginationData(total, pageNum, limitNum);
    
    return { products, pagination };
  },

  async getProductById(id) {
    const product = await Product.findById(id).populate('variants');
    if (!product || !product.isActive) {
      throw new Error('Product not found');
    }
    return product;
  },

  async createProduct(productData, imagePath = null) {
    if (imagePath) {
      productData.image = imagePath;
    }
    return await Product.create(productData);
  },

  async updateProduct(id, updateData, imagePath = null) {
    if (imagePath) {
      updateData.image = imagePath;
    }
    const product = await Product.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    });
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  },

  async deleteProduct(id) {
    const product = await Product.findByIdAndUpdate(id, { isActive: false });
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  },

  async checkStock(productId, variantId, quantity) {
    const product = await Product.findById(productId);
    if (!product) {
      throw new Error('Product not found');
    }

    let availableStock;
    if (variantId) {
      const variant = product.variants.id(variantId);
      if (!variant) {
        throw new Error('Variant not found');
      }
      availableStock = variant.stock;
    } else {
      availableStock = product.stock;
    }

    return { 
      available: availableStock >= quantity,
      availableStock,
      requestedQuantity: quantity
    };
  },

  async addVariant(productId, variantData) {
    const product = await Product.findById(productId);
    if (!product) {
      throw new Error('Product not found');
    }
    
    // Check if variant name already exists
    const existingVariant = product.variants.find(v => v.name === variantData.name);
    if (existingVariant) {
      throw new Error('Variant name already exists for this product');
    }
    
    // Validate price and stock
    if (variantData.price < 0 || variantData.stock < 0) {
      throw new Error('Price and stock must be non-negative numbers');
    }
    
    // Generate variantId
    const variantId = 'v' + (product.variants.length + 1);
    
    product.variants.push({
      ...variantData,
      variantId
    });
    await product.save();
    return product;
  },

  async updateVariant(productId, variantId, updateData) {
    const product = await Product.findById(productId);
    if (!product) {
      throw new Error('Product not found');
    }
    
    const variant = product.variants.id(variantId);
    if (!variant) {
      throw new Error('Variant not found');
    }
    
    Object.assign(variant, updateData);
    await product.save();
    return product;
  },

  async deleteVariant(productId, variantId) {
    const product = await Product.findById(productId);
    if (!product) {
      throw new Error('Product not found');
    }
    
    product.variants.id(variantId).remove();
    await product.save();
    return product;
  },

  async updateVariants(productId, variants) {
    const product = await Product.findById(productId);
    if (!product) {
      throw new Error('Product not found');
    }
    
    // Validate variants
    const variantNames = variants.map(v => v.name);
    const uniqueNames = new Set(variantNames);
    if (variantNames.length !== uniqueNames.size) {
      throw new Error('Duplicate variant names are not allowed');
    }
    
    // Validate price and stock for each variant
    for (const variant of variants) {
      if (variant.price < 0 || variant.stock < 0) {
        throw new Error('Price and stock must be non-negative numbers');
      }
    }
    
    // Generate variantIds and replace variants
    product.variants = variants.map((variant, index) => ({
      ...variant,
      variantId: variant.variantId || 'v' + (index + 1)
    }));
    
    await product.save();
    return product;
  }
};