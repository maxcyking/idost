'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '@/lib/firebase';
import dynamic from 'next/dynamic';

// Create a wrapper component to avoid TypeScript issues
const TinyMCEEditor = dynamic(
  () => import('@tinymce/tinymce-react').then((mod) => {
    const EditorComponent = ({ value, onEditorChange, init, apiKey }: any) => {
      const { Editor } = mod;
      return <Editor apiKey={apiKey} value={value} onEditorChange={onEditorChange} init={init} />;
    };
    return { default: EditorComponent };
  }),
  {
    ssr: false,
    loading: () => <div className="h-96 bg-gray-100 animate-pulse rounded-md"></div>
  }
);

interface ProductForm {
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
  images: Array<{ url: string, alt: string }>;
}

export default function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [newImagePreviews, setNewImagePreviews] = useState<string[]>([]);
  const [newImageAlts, setNewImageAlts] = useState<string[]>([]);
  const [thumbnailPreview, setThumbnailPreview] = useState<string>('');
  const [showAddImages, setShowAddImages] = useState(false);

  const resetNewImageForm = () => {
    setImageFiles([]);
    setNewImagePreviews([]);
    setNewImageAlts([]);
    setShowAddImages(false);
  };
  const [formData, setFormData] = useState<ProductForm>({
    name: '',
    category: '',
    price: 0,
    originalPrice: 0,
    inventory: 0,
    shortDescription: '',
    description: '',
    features: [''],
    specifications: {},
    tags: [],
    status: 'active',
    thumbnail: '',
    thumbnailAlt: '',
    images: []
  });

  const categories = [
    'Supplements',
    'Fitness Equipment',
    'Healthy Food',
    'Personal Care',
    'Mental Wellness',
    'Sleep & Recovery'
  ];

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const docRef = doc(db, 'products', id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();

        // Handle backward compatibility for images
        let images = data.images || [];
        if (images.length > 0 && typeof images[0] === 'string') {
          // Convert old string array to new object array
          images = images.map((url: string, index: number) => ({
            url,
            alt: `${data.name} - Image ${index + 1}`
          }));
        }

        setFormData({
          ...data,
          images,
          thumbnailAlt: data.thumbnailAlt || data.name || ''
        } as ProductForm);
      } else {
        alert('Product not found');
        router.push('/admin/products');
      }
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setInitialLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'originalPrice' || name === 'inventory'
        ? parseFloat(value) || 0
        : value
    }));
  };

  const handleFeatureChange = (index: number, value: string) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = value;
    setFormData(prev => ({ ...prev, features: newFeatures }));
  };

  const addFeature = () => {
    setFormData(prev => ({ ...prev, features: [...prev.features, ''] }));
  };

  const removeFeature = (index: number) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }));
  };

  const uploadFile = async (file: File, path: string): Promise<string> => {
    const storageRef = ref(storage, path);
    const snapshot = await uploadBytes(storageRef, file);
    return await getDownloadURL(snapshot.ref);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let updatedData = { ...formData };

      // Upload new thumbnail if provided
      if (thumbnailFile) {
        const thumbnailUrl = await uploadFile(thumbnailFile, `products/${id}/thumbnail`);
        updatedData.thumbnail = thumbnailUrl;
      }

      // Upload new images if provided
      if (imageFiles.length > 0) {
        const newImagesData: Array<{ url: string, alt: string }> = [];
        const existingImagesCount = updatedData.images.length;

        for (let i = 0; i < imageFiles.length; i++) {
          const url = await uploadFile(imageFiles[i], `products/${id}/images/${existingImagesCount + i}`);
          newImagesData.push({
            url,
            alt: newImageAlts[i] || `${formData.name} - Image ${existingImagesCount + i + 1}`
          });
        }
        updatedData.images = [...updatedData.images, ...newImagesData];
      }

      // Update in Firestore
      const docRef = doc(db, 'products', id);
      await updateDoc(docRef, {
        ...updatedData,
        updatedAt: new Date()
      });

      router.push('/admin/products');
    } catch (error) {
      console.error('Error updating product:', error);
      alert('Error updating product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Product</h1>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white shadow px-6 py-8 rounded-lg">
        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Name *
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category *
            </label>
            <select
              name="category"
              required
              value={formData.category}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">Select Category</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Pricing */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price *
            </label>
            <input
              type="number"
              name="price"
              required
              step="0.01"
              value={formData.price}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Original Price
            </label>
            <input
              type="number"
              name="originalPrice"
              step="0.01"
              value={formData.originalPrice}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Inventory *
            </label>
            <input
              type="number"
              name="inventory"
              required
              value={formData.inventory}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        {/* Images Management */}
        <div className="space-y-6">
          {/* Thumbnail Image */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Thumbnail Image
            </label>
            <div className="space-y-4">
              {/* Current Thumbnail */}
              {formData.thumbnail && (
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">Current Thumbnail:</p>
                  <div className="relative inline-block">
                    <img
                      src={formData.thumbnail}
                      alt={formData.thumbnailAlt || "Current thumbnail"}
                      className="w-32 h-32 object-cover rounded-md border"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setFormData(prev => ({ ...prev, thumbnail: '', thumbnailAlt: '' }));
                      }}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                    >
                      ×
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="Alt text for thumbnail"
                    value={formData.thumbnailAlt}
                    onChange={(e) => setFormData(prev => ({ ...prev, thumbnailAlt: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              )}

              {/* New Thumbnail Upload */}
              <div className="space-y-2">
                <p className="text-sm text-gray-600">Upload New Thumbnail:</p>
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
                    } else {
                      setThumbnailPreview('');
                    }
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                {thumbnailPreview && (
                  <div className="space-y-2">
                    <img
                      src={thumbnailPreview}
                      alt="New thumbnail preview"
                      className="w-32 h-32 object-cover rounded-md border"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Additional Images */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional Images
            </label>
            <div className="space-y-4">
              {/* Existing Images */}
              {formData.images.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">Current Images:</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {formData.images.map((image, index) => (
                      <div key={index} className="space-y-2">
                        <div className="relative">
                          <img
                            src={image.url}
                            alt={image.alt || `Image ${index + 1}`}
                            className="w-full h-32 object-cover rounded-md border"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const newImages = formData.images.filter((_, i) => i !== index);
                              setFormData(prev => ({ ...prev, images: newImages }));
                            }}
                            className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                          >
                            ×
                          </button>
                        </div>
                        <input
                          type="text"
                          placeholder={`Alt text for image ${index + 1}`}
                          value={image.alt || ''}
                          onChange={(e) => {
                            const newImages = [...formData.images];
                            newImages[index] = { ...newImages[index], alt: e.target.value };
                            setFormData(prev => ({ ...prev, images: newImages }));
                          }}
                          className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-green-500"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Add New Images */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <p className="text-sm text-gray-600">Add New Images:</p>
                  {!showAddImages ? (
                    <button
                      type="button"
                      onClick={() => setShowAddImages(true)}
                      className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-green-600"
                      title="Add new images"
                    >
                      +
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={resetNewImageForm}
                      className="bg-gray-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-gray-600"
                      title="Cancel adding images"
                    >
                      ×
                    </button>
                  )}
                </div>

                {showAddImages && (
                  <div className="space-y-4 p-4 border border-gray-200 rounded-md bg-gray-50">
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={async (e) => {
                        const files = Array.from(e.target.files || []);
                        console.log('Selected new files:', files.length);

                        setImageFiles(files);
                        setNewImageAlts(new Array(files.length).fill(''));

                        // Clear previous previews
                        setNewImagePreviews([]);

                        if (files.length === 0) {
                          return;
                        }

                        // Process files sequentially
                        const previews: string[] = [];

                        for (let i = 0; i < files.length; i++) {
                          try {
                            const preview = await new Promise<string>((resolve, reject) => {
                              const reader = new FileReader();
                              reader.onload = (e) => resolve(e.target?.result as string);
                              reader.onerror = reject;
                              reader.readAsDataURL(files[i]);
                            });
                            previews.push(preview);
                            console.log(`Loaded new preview ${i + 1}/${files.length}`);
                          } catch (error) {
                            console.error(`Error loading new preview ${i + 1}:`, error);
                          }
                        }

                        console.log('Setting new previews:', previews.length);
                        setNewImagePreviews(previews);
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />

                    {/* Debug info */}
                    <div className="text-xs text-gray-500">
                      New files selected: {imageFiles.length}, New previews loaded: {newImagePreviews.length}
                    </div>

                    {newImagePreviews.length > 0 && (
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {newImagePreviews.map((preview, index) => (
                          <div key={index} className="space-y-2">
                            <div className="relative">
                              <img
                                src={preview}
                                alt={`New image ${index + 1}`}
                                className="w-full h-32 object-cover rounded-md border"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const newFiles = imageFiles.filter((_, i) => i !== index);
                                  const newPreviews = newImagePreviews.filter((_, i) => i !== index);
                                  const newAlts = newImageAlts.filter((_, i) => i !== index);
                                  setImageFiles(newFiles);
                                  setNewImagePreviews(newPreviews);
                                  setNewImageAlts(newAlts);
                                }}
                                className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                              >
                                ×
                              </button>
                            </div>
                            <input
                              type="text"
                              placeholder={`Alt text for new image ${index + 1}`}
                              value={newImageAlts[index] || ''}
                              onChange={(e) => {
                                const newAlts = [...newImageAlts];
                                newAlts[index] = e.target.value;
                                setNewImageAlts(newAlts);
                              }}
                              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-green-500"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Short Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Short Description *
          </label>
          <textarea
            name="shortDescription"
            required
            rows={3}
            value={formData.shortDescription}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Rich Text Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Detailed Description *
          </label>
          <TinyMCEEditor
            apiKey="zu1rde693wn0ncr6drry7sgc09kmdb13eh8361n4x4heill9"
            value={formData.description}
            onEditorChange={(content: string) => setFormData(prev => ({ ...prev, description: content }))}
            init={{
              height: 400,
              menubar: true,
              plugins: [
                'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview',
                'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
                'insertdatetime', 'media', 'table', 'code', 'help', 'wordcount'
              ],
              toolbar: 'undo redo | blocks | ' +
                'bold italic forecolor | alignleft aligncenter ' +
                'alignright alignjustify | bullist numlist outdent indent | ' +
                'removeformat | help',
              content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }'
            }}
          />
        </div>

        {/* Features */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Features
          </label>
          {formData.features.map((feature, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                value={feature}
                onChange={(e) => handleFeatureChange(index, e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter feature"
              />
              <button
                type="button"
                onClick={() => removeFeature(index)}
                className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={addFeature}
            className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
          >
            Add Feature
          </button>
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Status
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
          >
            {loading ? 'Updating Product...' : 'Update Product'}
          </button>
        </div>
      </form>
    </div>
  );
}