const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const MenuItem = require('./models/MenuItem');
const InventoryItem = require('./models/InventoryItem');
const Order = require('./models/Order');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await MenuItem.deleteMany({});
    await InventoryItem.deleteMany({});
    await Order.deleteMany({});
    console.log('Existing data cleared.');

    // Create Users
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@dineflow.com',
      password: 'admin123',
      role: 'admin',
    });

    const staff1 = await User.create({
      name: 'John Staff',
      email: 'staff1@dineflow.com',
      password: 'staff123',
      role: 'staff',
    });

    const staff2 = await User.create({
      name: 'Sarah Staff',
      email: 'staff2@dineflow.com',
      password: 'staff123',
      role: 'staff',
    });

    console.log('Users created.');

    // Create Menu Items
    const menuItems = await MenuItem.insertMany([
      { name: 'Garlic Bread', category: 'Starters', price: 5.99, availability: true, description: 'Toasted bread with garlic butter and herbs' },
      { name: 'Caesar Salad', category: 'Starters', price: 7.49, availability: true, description: 'Fresh romaine lettuce with caesar dressing and croutons' },
      { name: 'Grilled Chicken', category: 'Main Course', price: 14.99, availability: true, description: 'Herb-marinated grilled chicken breast with seasonal vegetables' },
      { name: 'Margherita Pizza', category: 'Main Course', price: 12.99, availability: true, description: 'Classic pizza with fresh mozzarella, tomatoes, and basil' },
      { name: 'Pasta Alfredo', category: 'Main Course', price: 11.99, availability: true, description: 'Creamy fettuccine alfredo with parmesan cheese' },
      { name: 'Grilled Salmon', category: 'Main Course', price: 18.99, availability: false, description: 'Atlantic salmon fillet with lemon dill sauce' },
      { name: 'Iced Tea', category: 'Beverages', price: 3.49, availability: true, description: 'Freshly brewed iced tea with lemon' },
      { name: 'Chocolate Brownie', category: 'Desserts', price: 6.99, availability: true, description: 'Warm chocolate brownie with vanilla ice cream' },
    ]);

    console.log('Menu items created.');

    // Create Inventory Items
    await InventoryItem.insertMany([
      { itemName: 'Chicken Breast', quantity: 50, threshold: 10 },
      { itemName: 'Pizza Dough', quantity: 30, threshold: 8 },
      { itemName: 'Mozzarella Cheese', quantity: 5, threshold: 10 },  // Low stock
      { itemName: 'Pasta', quantity: 40, threshold: 10 },
      { itemName: 'Salmon Fillet', quantity: 3, threshold: 5 },       // Low stock
      { itemName: 'Mixed Vegetables', quantity: 25, threshold: 8 },
    ]);

    console.log('Inventory items created.');

    // Create Sample Orders
    await Order.insertMany([
      {
        items: [
          { name: 'Garlic Bread', quantity: 2, price: 5.99 },
          { name: 'Grilled Chicken', quantity: 1, price: 14.99 },
        ],
        totalAmount: 26.97,
        status: 'Completed',
        createdBy: staff1._id,
      },
      {
        items: [
          { name: 'Margherita Pizza', quantity: 1, price: 12.99 },
          { name: 'Iced Tea', quantity: 2, price: 3.49 },
        ],
        totalAmount: 19.97,
        status: 'Preparing',
        createdBy: staff2._id,
      },
      {
        items: [
          { name: 'Pasta Alfredo', quantity: 1, price: 11.99 },
          { name: 'Chocolate Brownie', quantity: 1, price: 6.99 },
        ],
        totalAmount: 18.98,
        status: 'Pending',
        createdBy: staff1._id,
      },
    ]);

    console.log('Sample orders created.');
    console.log('\n--- Seed Complete ---');
    console.log('Admin: admin@dineflow.com / admin123');
    console.log('Staff 1: staff1@dineflow.com / staff123');
    console.log('Staff 2: staff2@dineflow.com / staff123');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seedData();
