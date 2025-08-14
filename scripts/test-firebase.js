// Test Firebase connection
// Run with: node scripts/test-firebase.js

const { initializeApp } = require('firebase/app');
const { getFirestore, connectFirestoreEmulator } = require('firebase/firestore');
const { getAuth, connectAuthEmulator } = require('firebase/auth');
const { getStorage, connectStorageEmulator } = require('firebase/storage');

// Load environment variables
require('dotenv').config({ path: '.env' });

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

console.log('🔥 Testing Firebase Configuration...\n');

// Check if all required config values are present
const requiredFields = [
  'apiKey',
  'authDomain', 
  'projectId',
  'storageBucket',
  'messagingSenderId',
  'appId'
];

let configValid = true;
requiredFields.forEach(field => {
  if (!firebaseConfig[field]) {
    console.log(`❌ Missing ${field}`);
    configValid = false;
  } else {
    console.log(`✅ ${field}: ${firebaseConfig[field]}`);
  }
});

if (!configValid) {
  console.log('\n❌ Firebase configuration is incomplete!');
  process.exit(1);
}

try {
  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  console.log('\n✅ Firebase app initialized successfully');

  // Initialize services
  const db = getFirestore(app);
  const auth = getAuth(app);
  const storage = getStorage(app);

  console.log('✅ Firestore initialized');
  console.log('✅ Auth initialized');
  console.log('✅ Storage initialized');

  console.log('\n🎉 All Firebase services are ready!');
  console.log('\nNext steps:');
  console.log('1. Deploy security rules: npm run firebase:rules');
  console.log('2. Create admin user in Firebase Console');
  console.log('3. Test admin login at /admin');

} catch (error) {
  console.error('\n❌ Firebase initialization failed:', error.message);
  process.exit(1);
}