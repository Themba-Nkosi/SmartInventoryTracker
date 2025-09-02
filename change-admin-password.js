#!/usr/bin/env node

// Script to change admin password directly in Supabase database
import postgres from 'postgres';

const DATABASE_URL = 'postgresql://postgres.hcumhuxszvsqwkkipwic:TMqlqN0k9knHAaOE@aws-1-ap-south-1.pooler.supabase.com:6543/postgres';

async function changeAdminPassword() {
  const client = postgres(DATABASE_URL);

  try {
    console.log('Changing admin password...');

    // First, let's see what users exist
    const users = await client`SELECT id, username, is_admin FROM users`;
    console.log('Existing users:', users);

    // Create admin user if it doesn't exist, or update password if it does
    const newPassword = 'SKS@2025!Admin'; // Strong password
    const username = 'sksadmin';

    const existingUser = await client`
      SELECT * FROM users WHERE username = ${username}
    `;

    if (existingUser.length > 0) {
      // Update existing admin password
      await client`
        UPDATE users 
        SET password = ${newPassword}, updated_at = NOW()
        WHERE username = ${username}
      `;
      console.log(`✅ Password updated for user: ${username}`);
    } else {
      // Create new admin user
      await client`
        INSERT INTO users (username, password, is_admin, created_at, updated_at)
        VALUES (${username}, ${newPassword}, true, NOW(), NOW())
      `;
      console.log(`✅ Created new admin user: ${username}`);
    }

    console.log('\n📋 New Admin Credentials:');
    console.log(`Username: ${username}`);
    console.log(`Password: ${newPassword}`);
    console.log('\n🔐 Please save these credentials securely!');

  } catch (error) {
    console.error('❌ Error changing password:', error);
  } finally {
    await client.end();
  }
}

changeAdminPassword();