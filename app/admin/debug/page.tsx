'use client';

import { useState, useEffect } from 'react';
import { auth, db } from '@/lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, getDocs } from 'firebase/firestore';

export default function AdminDebug() {
  const [authState, setAuthState] = useState<any>(null);
  const [connectionTest, setConnectionTest] = useState<string>('Testing...');

  useEffect(() => {
    // Test auth state
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setAuthState({
        user: user ? {
          uid: user.uid,
          email: user.email,
          emailVerified: user.emailVerified,
          displayName: user.displayName,
          creationTime: user.metadata.creationTime,
          lastSignInTime: user.metadata.lastSignInTime
        } : null,
        timestamp: new Date().toISOString()
      });
    });

    // Test Firestore connection
    const testConnection = async () => {
      try {
        const testCollection = collection(db, 'test');
        await getDocs(testCollection);
        setConnectionTest('✅ Firestore connection successful');
      } catch (error: any) {
        setConnectionTest(`❌ Firestore connection failed: ${error.message}`);
      }
    };

    testConnection();

    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Debug Panel</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Firebase Config */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Firebase Configuration</h2>
            <div className="space-y-2 text-sm">
              <div>API Key: {process.env.NEXT_PUBLIC_FIREBASE_API_KEY ? '✅ Set' : '❌ Missing'}</div>
              <div>Auth Domain: {process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ? '✅ Set' : '❌ Missing'}</div>
              <div>Project ID: {process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ? '✅ Set' : '❌ Missing'}</div>
              <div>Storage Bucket: {process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ? '✅ Set' : '❌ Missing'}</div>
              <div>Messaging Sender ID: {process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ? '✅ Set' : '❌ Missing'}</div>
              <div>App ID: {process.env.NEXT_PUBLIC_FIREBASE_APP_ID ? '✅ Set' : '❌ Missing'}</div>
            </div>
          </div>

          {/* Connection Test */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Connection Test</h2>
            <div className="text-sm">
              <div>Firestore: {connectionTest}</div>
              <div>Auth: {auth ? '✅ Initialized' : '❌ Not initialized'}</div>
            </div>
          </div>

          {/* Auth State */}
          <div className="bg-white p-6 rounded-lg shadow md:col-span-2">
            <h2 className="text-xl font-semibold mb-4">Authentication State</h2>
            <pre className="bg-gray-100 p-4 rounded text-xs overflow-auto">
              {JSON.stringify(authState, null, 2)}
            </pre>
          </div>

          {/* Quick Login Test */}
          <div className="bg-white p-6 rounded-lg shadow md:col-span-2">
            <h2 className="text-xl font-semibold mb-4">Quick Login Test</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Test Email: admin@mail.com
                </label>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Test Password: 000000
                </label>
              </div>
              <button
                type="button"
                onClick={async () => {
                  try {
                    const { signInWithEmailAndPassword } = await import('firebase/auth');
                    const result = await signInWithEmailAndPassword(auth, 'admin@mail.com', '000000');
                    console.log('Login test successful:', result.user);
                    alert('Login test successful! Check console for details.');
                  } catch (error: any) {
                    console.error('Login test failed:', error);
                    alert(`Login test failed: ${error.message}`);
                  }
                }}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Test Login
              </button>
              
              <button
                type="button"
                onClick={() => {
                  auth.signOut();
                  console.log('Signed out');
                }}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 ml-2"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}