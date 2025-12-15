import Product from '../models/Product.js';
import User from '../models/User.js';
import bcrypt from 'bcryptjs';

export const seedProducts = async () => {
  const existingProducts = await Product.countDocuments();
  if (existingProducts > 0) {
    console.log('Products already exist, skipping seed');
    return;
  }

  const sampleProducts = [
    {
      name: "Earl Grey Supreme",
      description: "A classic Earl Grey blend with bergamot oil and cornflower petals",
      price: 25.99,
      category: "black-tea",
      rating: 4.5,
      flavor: "citrus",
      stock: 50,
      variants: [
        { variantId: "v1", name: "50g bag", price: 25.99, stock: 20 },
        { variantId: "v2", name: "100g bag", price: 45.99, stock: 15 },
        { variantId: "v3", name: "250g bag", price: 89.99, stock: 10 }
      ]
    },
    {
      name: "Dragon Well Green Tea",
      description: "Premium Chinese green tea with delicate, sweet flavor",
      price: 32.99,
      category: "green-tea",
      rating: 4.8,
      flavor: "grassy",
      stock: 40,
      variants: [
        { variantId: "v1", name: "50g bag", price: 32.99, stock: 15 },
        { variantId: "v2", name: "100g bag", price: 58.99, stock: 12 },
        { variantId: "v3", name: "250g bag", price: 125.99, stock: 8 }
      ]
    },
    {
      name: "Chamomile Dreams",
      description: "Soothing herbal blend perfect for evening relaxation",
      price: 18.99,
      category: "herbal-tea",
      rating: 4.3,
      flavor: "floral",
      stock: 60,
      variants: [
        { variantId: "v1", name: "50g bag", price: 18.99, stock: 25 },
        { variantId: "v2", name: "100g bag", price: 34.99, stock: 20 },
        { variantId: "v3", name: "250g bag", price: 75.99, stock: 15 }
      ]
    },
    {
      name: "Himalayan Gold",
      description: "High altitude black tea with robust flavor and golden tips",
      price: 42.99,
      category: "black-tea",
      rating: 4.7,
      flavor: "smooth",
      stock: 30,
      variants: [
        { variantId: "v1", name: "50g bag", price: 42.99, stock: 12 },
        { variantId: "v2", name: "100g bag", price: 78.99, stock: 10 },
        { variantId: "v3", name: "250g bag", price: 165.99, stock: 8 }
      ]
    },
    {
      name: "Jasmine Phoenix Pearls",
      description: "Hand-rolled green tea pearls scented with jasmine flowers",
      price: 55.99,
      category: "green-tea",
      rating: 4.9,
      flavor: "floral",
      stock: 25,
      variants: [
        { variantId: "v1", name: "50g bag", price: 55.99, stock: 10 },
        { variantId: "v2", name: "100g bag", price: 98.99, stock: 8 },
        { variantId: "v3", name: "250g bag", price: 220.99, stock: 7 }
      ]
    },
    {
      name: "Spiced Chai Masala",
      description: "Traditional Indian spice blend with cardamom, cinnamon, and ginger",
      price: 28.99,
      category: "black-tea",
      rating: 4.6,
      flavor: "spicy",
      stock: 45,
      variants: [
        { variantId: "v1", name: "50g bag", price: 28.99, stock: 18 },
        { variantId: "v2", name: "100g bag", price: 52.99, stock: 15 },
        { variantId: "v3", name: "250g bag", price: 115.99, stock: 12 }
      ]
    },
    {
      name: "White Peony",
      description: "Delicate white tea with subtle sweetness and light body",
      price: 48.99,
      category: "white-tea",
      rating: 4.4,
      flavor: "sweet",
      stock: 35,
      variants: [
        { variantId: "v1", name: "50g bag", price: 48.99, stock: 14 },
        { variantId: "v2", name: "100g bag", price: 88.99, stock: 12 },
        { variantId: "v3", name: "250g bag", price: 195.99, stock: 9 }
      ]
    },
    {
      name: "Iron Goddess Oolong",
      description: "Premium oolong with complex flavor profile and lasting finish",
      price: 65.99,
      category: "oolong-tea",
      rating: 4.8,
      flavor: "fruity",
      stock: 20,
      variants: [
        { variantId: "v1", name: "50g bag", price: 65.99, stock: 8 },
        { variantId: "v2", name: "100g bag", price: 118.99, stock: 7 },
        { variantId: "v3", name: "250g bag", price: 265.99, stock: 5 }
      ]
    }
  ];

  await Product.insertMany(sampleProducts);
  console.log('Sample products created successfully');
};

export const seedAdmin = async () => {
  const existingSuperAdmin = await User.findOne({ email: 'admin@teatime.com' });
  if (!existingSuperAdmin) {
    const hashedPassword = await bcrypt.hash('admin123', 12);
    
    await User.create({
      name: 'Super Admin',
      email: 'admin@teatime.com',
      password: hashedPassword,
      role: 'superadmin'
    });
    
    console.log('Super Admin user created successfully');
  }

  // Create regular admin user
  const existingRegularAdmin = await User.findOne({ email: 'regularadmin@teatime.com' });
  if (!existingRegularAdmin) {
    const hashedPassword = await bcrypt.hash('admin123', 12);
    
    await User.create({
      name: 'Regular Admin',
      email: 'regularadmin@teatime.com',
      password: hashedPassword,
      role: 'admin'
    });
    
    console.log('Regular Admin user created successfully');
  }
};