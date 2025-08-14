'use client';

import { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '@/lib/firebase';
import { Plus, Edit, Trash2 } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  thumbnailAlt: string;
  backgroundGradient: string;
  createdAt: any;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    thumbnailAlt: '',
    backgroundGradient: 'from-purple-600 to-blue-600'
  });
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [thumbnailPreview, setThumbnailPreview] = useState<string>('');

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'categories'));
      const categoriesData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Category[];
      setCategories(categoriesData);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const uploadFile = async (file: File, path: string): Promise<string> => {
    const storageRef = ref(storage, path);
    const snapshot = await uploadBytes(storageRef, file);
    return await getDownloadURL(snapshot.ref);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      let thumbnailUrl = '';
      
      if (thumbnailFile) {
        const categoryId = editingCategory?.id || Date.now().toString();
        thumbnailUrl = await uploadFile(thumbnailFile, `categories/${categoryId}/thumbnail`);
      } else if (editingCategory) {
        thumbnailUrl = editingCategory.thumbnail;
      }

      const categoryData = {
        ...formData,
        thumbnail: thumbnailUrl,
        updatedAt: new Date()
      };

      if (editingCategory) {
        // Update existing category
        const docRef = doc(db, 'categories', editingCategory.id);
        await updateDoc(docRef, categoryData);
      } else {
        // Add new category
        await addDoc(collection(db, 'categories'), {
          ...categoryData,
          createdAt: new Date()
        });
      }
      
      resetForm();
      fetchCategories();
    } catch (error) {
      console.error('Error saving category:', error);
      alert('Error saving category');
    }
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      description: category.description,
      thumbnailAlt: category.thumbnailAlt || '',
      backgroundGradient: category.backgroundGradient || 'from-purple-600 to-blue-600'
    });
    setThumbnailPreview(category.thumbnail || '');
    setShowForm(true);
  };

  const handleDelete = async (categoryId: string) => {
    if (confirm('Are you sure you want to delete this category?')) {
      try {
        await deleteDoc(doc(db, 'categories', categoryId));
        setCategories(categories.filter(c => c.id !== categoryId));
      } catch (error) {
        console.error('Error deleting category:', error);
        alert('Error deleting category');
      }
    }
  };

  const resetForm = () => {
    setFormData({ 
      name: '', 
      description: '', 
      thumbnailAlt: '', 
      backgroundGradient: 'from-purple-600 to-blue-600' 
    });
    setThumbnailFile(null);
    setThumbnailPreview('');
    setShowForm(false);
    setEditingCategory(null);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Add Category
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-5 border w-full max-w-md shadow-lg rounded-md bg-white">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              {editingCategory ? 'Edit Category' : 'Add New Category'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4 max-h-96 overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Thumbnail Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null;
                    setThumbnailFile(file);
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (e) => setThumbnailPreview(e.target?.result as string);
                      reader.readAsDataURL(file);
                    }
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                {thumbnailPreview && (
                  <div className="mt-2 space-y-2">
                    <img
                      src={thumbnailPreview}
                      alt="Thumbnail preview"
                      className="w-20 h-20 object-cover rounded-md border"
                    />
                    <input
                      type="text"
                      placeholder="Alt text for thumbnail"
                      value={formData.thumbnailAlt}
                      onChange={(e) => setFormData(prev => ({ ...prev, thumbnailAlt: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Background Gradient
                </label>
                <select
                  value={formData.backgroundGradient}
                  onChange={(e) => setFormData(prev => ({ ...prev, backgroundGradient: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="from-purple-600 to-blue-600">Purple to Blue</option>
                  <option value="from-pink-500 to-rose-500">Pink to Rose</option>
                  <option value="from-green-400 to-blue-500">Green to Blue</option>
                  <option value="from-yellow-400 to-orange-500">Yellow to Orange</option>
                  <option value="from-red-500 to-pink-500">Red to Pink</option>
                  <option value="from-indigo-500 to-purple-600">Indigo to Purple</option>
                  <option value="from-gray-700 to-gray-900">Gray to Black</option>
                </select>
                <div className={`mt-2 h-8 rounded bg-gradient-to-r ${formData.backgroundGradient}`}></div>
              </div>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                >
                  {editingCategory ? 'Update' : 'Add'} Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Categories List */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {categories.map((category) => (
            <li key={category.id}>
              <div className="px-4 py-4 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-16 h-16 rounded-lg bg-gradient-to-r ${category.backgroundGradient || 'from-gray-400 to-gray-600'} flex items-center justify-center`}>
                    {category.thumbnail ? (
                      <img
                        src={category.thumbnail}
                        alt={category.thumbnailAlt || category.name}
                        className="w-12 h-12 object-cover rounded-md"
                      />
                    ) : (
                      <span className="text-white text-xs font-bold">
                        {category.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      {category.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {category.description}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(category)}
                    className="text-indigo-600 hover:text-indigo-900"
                    title="Edit category"
                  >
                    <Edit className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(category.id)}
                    className="text-red-600 hover:text-red-900"
                    title="Delete category"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        
        {categories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No categories found. Add your first category!</p>
          </div>
        )}
      </div>
    </div>
  );
}