import * as dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

import { connectToDatabase } from '../src/lib/db/connection';
import { User } from '../src/lib/db/models';
import bcrypt from 'bcryptjs';

async function updateAdminPassword() {
  try {
    // You can change this password to whatever you want
    const NEW_PASSWORD = 'your_secure_password_here';
    
    console.log('Connecting to database...');
    await connectToDatabase();
    console.log('Connected successfully');

    // Find the admin user
    const adminUser = await User.findOne({ username: 'admin' });
    
    if (!adminUser) {
      console.log('Admin user not found. Please run setup first.');
      process.exit(1);
    }

    // Hash the new password
    const hashedPassword = await bcrypt.hash(NEW_PASSWORD, 10);
    
    // Update the password
    await User.findOneAndUpdate(
      { username: 'admin' },
      { password: hashedPassword }
    );
    
    console.log('✅ Admin password updated successfully!');
    console.log(`Username: admin`);
    console.log(`New Password: ${NEW_PASSWORD}`);

  } catch (error) {
    console.error('❌ Error updating password:', error);
  } finally {
    process.exit(0);
  }
}

updateAdminPassword();