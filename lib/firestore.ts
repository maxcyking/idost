import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit 
} from 'firebase/firestore';
import { db } from './firebase';

// Product operations
export const getProducts = async () => {
  const querySnapshot = await getDocs(collection(db, 'products'));
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

export const getProduct = async (id: string) => {
  const docRef = doc(db, 'products', id);
  const docSnap = await getDoc(docRef);
  
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() };
  }
  return null;
};

export const addProduct = async (productData: any) => {
  return await addDoc(collection(db, 'products'), {
    ...productData,
    createdAt: new Date(),
    updatedAt: new Date()
  });
};

export const updateProduct = async (id: string, productData: any) => {
  const docRef = doc(db, 'products', id);
  return await updateDoc(docRef, {
    ...productData,
    updatedAt: new Date()
  });
};

export const deleteProduct = async (id: string) => {
  return await deleteDoc(doc(db, 'products', id));
};

// Category operations
export const getCategories = async () => {
  const querySnapshot = await getDocs(collection(db, 'categories'));
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

export const addCategory = async (categoryData: any) => {
  return await addDoc(collection(db, 'categories'), {
    ...categoryData,
    createdAt: new Date()
  });
};

// Get products by category
export const getProductsByCategory = async (category: string) => {
  const q = query(
    collection(db, 'products'), 
    where('category', '==', category),
    where('status', '==', 'active')
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

// Get featured products
export const getFeaturedProducts = async (limitCount: number = 8) => {
  const q = query(
    collection(db, 'products'),
    where('status', '==', 'active'),
    orderBy('createdAt', 'desc'),
    limit(limitCount)
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};