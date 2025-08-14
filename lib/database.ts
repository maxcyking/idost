import { collection, getDocs, query, where, orderBy, limit } from 'firebase/firestore';
import { db } from './firebase';

export interface DatabaseProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  inventory: number;
  shortDescription: string;
  description: string;
  features: string[];
  specifications: { [key: string]: string };
  tags: string[];
  status: 'active' | 'inactive';
  thumbnail: string;
  thumbnailAlt: string;
  images: Array<{url: string, alt: string}>;
  createdAt: any;
  updatedAt: any;
}

export interface DatabaseCategory {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  thumbnailAlt: string;
  backgroundGradient: string;
  createdAt: any;
}

export const getActiveProducts = async (limitCount?: number): Promise<DatabaseProduct[]> => {
  try {
    let q = query(
      collection(db, 'products'),
      where('status', '==', 'active'),
      orderBy('createdAt', 'desc')
    );
    
    if (limitCount) {
      q = query(q, limit(limitCount));
    }
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      const { id: oldId, ...cleanData } = data;
      return {
        id: doc.id,
        ...cleanData
      } as DatabaseProduct;
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

export const getProductsByCategory = async (categoryName: string): Promise<DatabaseProduct[]> => {
  try {
    const q = query(
      collection(db, 'products'),
      where('status', '==', 'active'),
      where('category', '==', categoryName),
      orderBy('createdAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      const { id: oldId, ...cleanData } = data;
      return {
        id: doc.id,
        ...cleanData
      } as DatabaseProduct;
    });
  } catch (error) {
    console.error('Error fetching products by category:', error);
    return [];
  }
};

export const getAllCategories = async (): Promise<DatabaseCategory[]> => {
  try {
    const q = query(
      collection(db, 'categories'),
      orderBy('createdAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      const { id: oldId, ...cleanData } = data;
      return {
        id: doc.id,
        ...cleanData
      } as DatabaseCategory;
    });
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
};

export const searchProducts = async (searchTerm: string, filters?: {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
}): Promise<DatabaseProduct[]> => {
  try {
    let q = query(
      collection(db, 'products'),
      where('status', '==', 'active')
    );
    
    if (filters?.category) {
      q = query(q, where('category', '==', filters.category));
    }
    
    if (filters?.inStock) {
      q = query(q, where('inventory', '>', 0));
    }
    
    const querySnapshot = await getDocs(q);
    let products = querySnapshot.docs.map(doc => {
      const data = doc.data();
      const { id: oldId, ...cleanData } = data;
      return {
        id: doc.id,
        ...cleanData
      } as DatabaseProduct;
    });
    
    // Client-side filtering for text search and price range
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      products = products.filter(product => 
        product.name.toLowerCase().includes(term) ||
        product.shortDescription.toLowerCase().includes(term) ||
        product.tags.some(tag => tag.toLowerCase().includes(term))
      );
    }
    
    if (filters?.minPrice !== undefined) {
      products = products.filter(product => product.price >= filters.minPrice!);
    }
    
    if (filters?.maxPrice !== undefined) {
      products = products.filter(product => product.price <= filters.maxPrice!);
    }
    
    return products;
  } catch (error) {
    console.error('Error searching products:', error);
    return [];
  }
};