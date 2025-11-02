import * as dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

import { connectToDatabase } from '../src/lib/db/connection';
import { User } from '../src/lib/db/models';
import bcrypt from 'bcryptjs';

async function checkAndFixAdmin() {
  try {
    console.log('Connecting to database...');
    await connectToDatabase();
    console.log('Connected successfully');

    // Check if admin user exists
    const existingAdmin = await User.findOne({ username: 'admin' });
    console.log('Existing admin user:', existingAdmin);

    if (existingAdmin) {
      console.log('Admin user found. Checking password...');
      const testPassword = await bcrypt.compare('admin123', existingAdmin.password);
      console.log('Password test result:', testPassword);
      
      if (!testPassword) {
        console.log('Password mismatch! Updating admin password...');
        const hashedPassword = await bcrypt.hash('your_new_password_here', 10);
        await User.findOneAndUpdate(
          { username: 'admin' },
          { password: hashedPassword }
        );
        console.log('Admin password updated successfully');
      }
    } else {
      console.log('No admin user found. Creating new admin user...');
      const hashedPassword = await bcrypt.hash('admin123', 10);
      const adminUser = new User({
        username: 'admin',
        password: hashedPassword,
        role: 'admin'
      });
      await adminUser.save();
      console.log('New admin user created successfully');
    }

    // Verify the admin user
    const verifyAdmin = await User.findOne({ username: 'admin' });
    console.log('Final admin user verification:', {
      id: verifyAdmin?._id,
      username: verifyAdmin?.username,
      role: verifyAdmin?.role,
      hasPassword: !!verifyAdmin?.password
    });

  } catch (error) {
    console.error('Error:', error);
  } finally {
    process.exit(0);
  }
}

checkAndFixAdmin();