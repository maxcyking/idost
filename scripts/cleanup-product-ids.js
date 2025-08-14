// Simple script to remove old 'id' fields from product documents
// This ensures only the Firestore document ID is used

const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs, updateDoc, doc, deleteField } = require('firebase/firestore');

// Your Firebase config (same as in your app)
const firebaseConfig = {
  apiKey: "AIzaSyD9J31H39TXlB9cBJGF7JiGQPsyRbomccw",
  authDomain: "idost-3d175.firebaseapp.com",
  projectId: "idost-3d175",
  storageBucket: "idost-3d175.firebasestorage.app",
  messagingSenderId: "974702606952",
  appId: "1:974702606952:web:091e98c014536ec00919dd"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function cleanupProductIds() {
  try {
    console.log('Fetching all products...');
    const querySnapshot = await getDocs(collection(db, 'products'));
    
    let cleanedCount = 0;
    
    for (const docSnapshot of querySnapshot.docs) {
      const data = docSnapshot.data();
      const docId = docSnapshot.id;
      
      console.log(`\nProduct: ${data.name || 'Unnamed'}`);
      console.log(`Document ID: ${docId}`);
      console.log(`Data ID field: ${data.id || 'Not set'}`);
      
      // If there's an 'id' field in the data, remove it
      if (data.id) {
        console.log(`Removing old 'id' field...`);
        await updateDoc(doc(db, 'products', docId), {
          id: deleteField()
        });
        cleanedCount++;
        console.log('✅ Cleaned');
      } else {
        console.log('✅ Already clean');
      }
    }
    
    console.log(`\n🎉 Cleanup complete! Cleaned ${cleanedCount} products.`);
    
  } catch (error) {
    console.error('❌ Error during cleanup:', error);
  }
}

cleanupProductIds();