import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Admin from '../models/Admin';
import Stats from '../models/Stats';

dotenv.config();

const seedAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio');
    console.log('✅ Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email: process.env.ADMIN_EMAIL });
    
    if (existingAdmin) {
      console.log('⚠️  Admin user already exists!');
    } else {
      // Create admin user
      const admin = await Admin.create({
        email: process.env.ADMIN_EMAIL || 'admin@sabbir.com',
        password: process.env.ADMIN_PASSWORD || 'AdminPass123!',
        name: 'Sabbir Ahmad',
      });
      console.log('✅ Admin user created successfully!');
      console.log(`📧 Email: ${admin.email}`);
    }

    // Check if stats exist
    const existingStats = await Stats.findOne();
    
    if (existingStats) {
      console.log('⚠️  Stats already exist!');
    } else {
      // Create initial stats
      const stats = await Stats.create({
        totalProjects: 17,
        yearsOfExperience: 2,
      });
      console.log('✅ Stats initialized successfully!');
      console.log(`📊 Projects: ${stats.totalProjects}, Experience: ${stats.yearsOfExperience} years`);
    }

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedAdmin();