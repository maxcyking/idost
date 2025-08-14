'use client';

import { useState } from 'react';
import { collection, getDocs, updateDoc, doc, deleteField } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function CleanupPage() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<string[]>([]);

  const cleanupProductIds = async () => {
    setLoading(true);
    setResults([]);
    const logs: string[] = [];

    try {
      logs.push('Fetching all products...');
      setResults([...logs]);

      const querySnapshot = await getDocs(collection(db, 'products'));
      let cleanedCount = 0;

      for (const docSnapshot of querySnapshot.docs) {
        const data = docSnapshot.data();
        const docId = docSnapshot.id;

        logs.push(`\nProduct: ${data.name || 'Unnamed'}`);
        logs.push(`Document ID: ${docId}`);
        logs.push(`Data ID field: ${data.id || 'Not set'}`);

        // If there's an 'id' field in the data, remove it
        if (data.id) {
          logs.push('Removing old id field...');
          await updateDoc(doc(db, 'products', docId), {
            id: deleteField()
          });
          cleanedCount++;
          logs.push('✅ Cleaned');
        } else {
          logs.push('✅ Already clean');
        }

        setResults([...logs]);
      }

      logs.push(`\n🎉 Cleanup complete! Cleaned ${cleanedCount} products.`);
      logs.push('\nYou can now go back to the products page and the edit buttons should work correctly.');
      setResults([...logs]);

    } catch (error) {
      logs.push(`❌ Error during cleanup: ${error}`);
      setResults([...logs]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Product ID Cleanup</h1>
      
      <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4 mb-6">
        <h2 className="text-lg font-semibold text-yellow-800 mb-2">What does this do?</h2>
        <p className="text-yellow-700">
          This tool removes old 'id' fields from product documents to ensure that only 
          the Firestore document ID is used. This will fix the edit button functionality.
        </p>
      </div>

      <button
        onClick={cleanupProductIds}
        disabled={loading}
        className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 mb-6"
      >
        {loading ? 'Cleaning up...' : 'Start Cleanup'}
      </button>

      {results.length > 0 && (
        <div className="bg-gray-50 border rounded-md p-4">
          <h3 className="font-semibold mb-2">Cleanup Log:</h3>
          <pre className="text-sm whitespace-pre-wrap font-mono">
            {results.join('\n')}
          </pre>
        </div>
      )}
    </div>
  );
}