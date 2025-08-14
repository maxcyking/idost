'use client';

import { useState, useEffect } from 'react';
import { auth } from '@/lib/firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  sendEmailVerification,
  onAuthStateChanged
} from 'firebase/auth';

export default function TestAuth() {
  const [email, setEmail] = useState('admin@mail.com');
  const [password, setPassword] = useState('000000');
  const [status, setStatus] = useState('');
  const [user, setUser] = useState<any>(null);

  // Listen to auth changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      if (user) {
        setStatus(`Logged in as: ${user.email} (Verified: ${user.emailVerified})`);
      } else {
        setStatus('Not logged in');
      }
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      setStatus('Logging in...');
      const result = await signInWithEmailAndPassword(auth, email, password);
      setStatus(`✅ Login successful: ${result.user.email}`);
      console.log('Login result:', result.user);
    } catch (error: any) {
      setStatus(`❌ Login failed: ${error.message}`);
      console.error('Login error:', error);
    }
  };

  const handleCreateUser = async () => {
    try {
      setStatus('Creating user...');
      const result = await createUserWithEmailAndPassword(auth, email, password);
      setStatus(`✅ User created: ${result.user.email}`);
      
      // Send verification email
      await sendEmailVerification(result.user);
      setStatus(`✅ User created and verification email sent to: ${result.user.email}`);
      
      console.log('User creation result:', result.user);
    } catch (error: any) {
      setStatus(`❌ User creation failed: ${error.message}`);
      console.error('User creation error:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.signOut();
      setStatus('✅ Logged out successfully');
    } catch (error: any) {
      setStatus(`❌ Logout failed: ${error.message}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Authentication Test</h1>
        
        <div className="bg-white p-6 rounded-lg shadow space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex space-x-4">
            <button
              type="button"
              onClick={handleLogin}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Login
            </button>
            
            <button
              type="button"
              onClick={handleCreateUser}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Create User
            </button>
            
            <button
              type="button"
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              Logout
            </button>
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Status:</h3>
            <p className="text-sm text-gray-600 bg-gray-100 p-3 rounded">
              {status || 'Ready to test...'}
            </p>
          </div>

          {user && (
            <div className="mt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Current User:</h3>
              <pre className="text-xs bg-gray-100 p-3 rounded overflow-auto">
                {JSON.stringify({
                  uid: user.uid,
                  email: user.email,
                  emailVerified: user.emailVerified,
                  displayName: user.displayName,
                  creationTime: user.metadata?.creationTime,
                  lastSignInTime: user.metadata?.lastSignInTime
                }, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}