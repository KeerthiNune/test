import dotenv from 'dotenv'
import bcrypt from 'bcryptjs'
import connectDB from './config/db.js'
import User from './models/User.js'

// Load .env first
dotenv.config()

const seedAdmin = async () => {
  try {
    console.log('MONGO_URI:', process.env.MONGO_URI) // debug log

    // Connect to DB
    await connectDB()

    // Check if admin already exists
    const existingAdmin = await User.findOne({role: 'Admin'})
    if (existingAdmin) {
      console.log('Admin already exists:', existingAdmin.email)
      process.exit(0)
    }

    // Hash password
    const hashedPassword = await bcrypt.hash('admin123', 10)

    // Create admin
    const admin = await User.create({
      name: 'admin',
      email: 'nunekeerthi05@gmail.com',
      password: hashedPassword,
      role: 'Admin',
    })

    console.log('✅ Admin created:', admin.email)
    process.exit(0)
  } catch (err) {
    console.error('❌ Error seeding admin:', err.message)
    process.exit(1)
  }
}

seedAdmin()
