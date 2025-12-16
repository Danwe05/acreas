import bcrypt from 'bcryptjs';
import { config } from 'dotenv';
import { resolve } from 'path';
import { getDatabase } from '../lib/mongodb.js';

// Load environment variables
config({ path: resolve(process.cwd(), '.env.local') });

const DB_NAME = 'acreas';

const DEFAULT_ADMIN = {
  email: 'admin@acreas.com',
  password: 'admincreas2025',
  name: 'Administrator',
  role: 'admin' as const,
  createdAt: new Date(),
  updatedAt: new Date()
};

async function createDefaultAdmin() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    
    const db = await getDatabase(DB_NAME);
    console.log('✅ Connected to MongoDB successfully\n');

    const usersCollection = db.collection('users');

    // Check if admin exists
    console.log('🔍 Checking for existing admin user...');
    const existingAdmin = await usersCollection.findOne({
      email: DEFAULT_ADMIN.email
    });

    if (existingAdmin) {
      console.log('\n⚠️  Admin user already exists!');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log('Email:', DEFAULT_ADMIN.email);
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
      process.exit(0);
    }

    // Hash password
    console.log('🔐 Hashing password...');
    const hashedPassword = await bcrypt.hash(DEFAULT_ADMIN.password, 10);

    // Create admin user
    const adminUser = {
      ...DEFAULT_ADMIN,
      password: hashedPassword
    };

    console.log('👤 Creating admin user...');
    const result = await usersCollection.insertOne(adminUser);

    console.log('\n✅ Admin user created successfully!\n');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📧 Email:    ', DEFAULT_ADMIN.email);
    console.log('🔑 Password: ', DEFAULT_ADMIN.password);
    console.log('👤 User ID:  ', result.insertedId.toString());
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\n⚠️  IMPORTANT: Change this password after first login!\n');

    process.exit(0);

  } catch (error) {
    console.error('\n❌ Error:\n');

    if (error instanceof Error) {
      if (error.message.includes('bad auth') || error.message.includes('authentication failed')) {
        console.error('Authentication failed!\n');
        console.error('Steps to fix:');
        console.error('1. Go to MongoDB Atlas → Database Access');
        console.error('2. Find user "danwe" and click Edit');
        console.error('3. Click "Edit Password" and set a new password');
        console.error('4. Update .env.local with the new password\n');
        console.error('Current connection string format:');
        console.error('MONGODB_URI=mongodb+srv://danwe:YOUR_PASSWORD@horoli.cc1bcqr.mongodb.net/acreas\n');
        console.error('⚠️  If password has special characters, URL-encode them:');
        console.error('   ! → %21   @ → %40   # → %23   $ → %24\n');
      } else if (error.message.includes('MONGODB_URI')) {
        console.error('MONGODB_URI not found!\n');
        console.error('Create .env.local file with:');
        console.error('MONGODB_URI=mongodb+srv://danwe:password@horoli.cc1bcqr.mongodb.net/acreas\n');
      } else {
        console.error(error.message);
      }
    } else {
      console.error(error);
    }

    process.exit(1);
  }
}

createDefaultAdmin();