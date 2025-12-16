import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';
import { hashPassword } from '@/lib/auth';

export async function POST() {
  try {
    const db = await getDatabase();
    const usersCollection = db.collection('users');

    // Check if any admin exists
    const existingAdmin = await usersCollection.findOne({ 
      email: 'admin@acreas.com' 
    });

    if (existingAdmin) {
      return NextResponse.json(
        { 
          error: 'Admin already exists',
          message: 'Admin user already created. Delete this API route for security.'
        },
        { status: 400 }
      );
    }

    // Create default admin
    const hashedPassword = await hashPassword('Admin123!');
    
    const result = await usersCollection.insertOne({
      email: 'admin@acreas.com',
      password: hashedPassword,
      name: 'Administrator',
      role: 'admin',
      createdAt: new Date()
    });

    return NextResponse.json({
      success: true,
      message: 'Default admin created successfully',
      credentials: {
        email: 'admin@acreas.com',
        password: 'Admin123!',
        warning: '⚠️ CHANGE THIS PASSWORD IMMEDIATELY AFTER FIRST LOGIN!'
      },
      userId: result.insertedId.toString()
    });

  } catch (error) {
    console.error('Init admin error:', error);
    return NextResponse.json(
      { error: 'Failed to create admin user' },
      { status: 500 }
    );
  }
}

// Also allow GET for easy browser access
export async function GET() {
  return POST();
}