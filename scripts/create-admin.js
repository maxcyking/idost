// Run this script to create an admin user
// Usage: node scripts/create-admin.js

const admin = require('firebase-admin');
const readline = require('readline');

// Initialize Firebase Admin SDK
const serviceAccount = require('../path-to-your-service-account-key.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  projectId: 'your-project-id'
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function createAdminUser() {
  try {
    const email = await new Promise((resolve) => {
      rl.question('Enter admin email: ', resolve);
    });

    const password = await new Promise((resolve) => {
      rl.question('Enter admin password: ', resolve);
    });

    const userRecord = await admin.auth().createUser({
      email: email,
      password: password,
      emailVerified: true,
      disabled: false
    });

    // Set custom claims for admin role
    await admin.auth().setCustomUserClaims(userRecord.uid, {
      admin: true,
      role: 'admin'
    });

    console.log('✅ Admin user created successfully!');
    console.log('User ID:', userRecord.uid);
    console.log('Email:', userRecord.email);
    console.log('Admin claims set successfully');

  } catch (error) {
    console.error('❌ Error creating admin user:', error);
  } finally {
    rl.close();
    process.exit();
  }
}

createAdminUser();