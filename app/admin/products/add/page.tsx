'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { collection, addDoc, updateDoc } from 'firebase/firestore';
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
}

export default function AddProduct() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [thumbnailPreview, setThumbnailPreview] = useState<string>('');
  const [thumbnailAlt, setThumbnailAlt] = useState<string>('');
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [imageAlts, setImageAlts] = useState<string[]>([]);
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
    status: 'active'
  });

  const categories = [
    'Supplements',
    'Fitness Equipment',
    'Healthy Food',
    'Personal Care',
    'Mental Wellness',
    'Sleep & Recovery'
  ];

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

  const handleSpecificationChange = (key: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      specifications: { ...prev.specifications, [key]: value }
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
      // First create the document to get the auto-generated ID
      const docRef = await addDoc(collection(db, 'products'), {
        ...formData,
        thumbnail: '',
        images: [],
        createdAt: new Date(),
        updatedAt: new Date()
      });

      const productId = docRef.id;

      // Upload thumbnail
      let thumbnailUrl = '';
      if (thumbnailFile) {
        thumbnailUrl = await uploadFile(thumbnailFile, `products/${productId}/thumbnail`);
      }

      // Upload images with alt texts
      const imagesData: Array<{ url: string, alt: string }> = [];
      for (let i = 0; i < imageFiles.length; i++) {
        const url = await uploadFile(imageFiles[i], `products/${productId}/images/${i}`);
        imagesData.push({
          url,
          alt: imageAlts[i] || `${formData.name} - Image ${i + 1}`
        });
      }

      // Update the document with the uploaded file URLs and alt texts
      await updateDoc(docRef, {
        thumbnail: thumbnailUrl,
        thumbnailAlt: thumbnailAlt || formData.name,
        images: imagesData,
        updatedAt: new Date()
      });

      router.push('/admin/products');
    } catch (error) {
      console.error('Error adding product:', error);
      alert('Error adding product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Add New Product</h1>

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

        {/* Images */}
        <div className="space-y-6">
          {/* Thumbnail Image */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Thumbnail Image *
            </label>
            <div className="space-y-4">
              <input
                type="file"
                accept="image/*"
                required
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
                    alt="Thumbnail preview"
                    className="w-32 h-32 object-cover rounded-md border"
                  />
                  <input
                    type="text"
                    placeholder="Alt text for thumbnail"
                    value={thumbnailAlt}
                    onChange={(e) => setThumbnailAlt(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Additional Images */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional Images
            </label>
            <div className="space-y-4">
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={async (e) => {
                  const files = Array.from(e.target.files || []);
                  console.log('Selected files:', files.length);

                  setImageFiles(files);
                  setImageAlts(new Array(files.length).fill(''));

                  // Clear previous previews
                  setImagePreviews([]);

                  if (files.length === 0) {
                    return;
                  }

                  // Process files sequentially to avoid race conditions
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
                      console.log(`Loaded preview ${i + 1}/${files.length}`);
                    } catch (error) {
                      console.error(`Error loading preview ${i + 1}:`, error);
                    }
                  }

                  console.log('Setting all previews:', previews.length);
                  setImagePreviews(previews);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              {/* Debug info */}
              <div className="text-xs text-gray-500 mt-2">
                Files selected: {imageFiles.length}, Previews loaded: {imagePreviews.length}
              </div>

              {imagePreviews.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {imagePreviews.map((preview, index) => (
                    <div key={index} className="space-y-2">
                      <div className="relative">
                        <img
                          src={preview}
                          alt={`Additional image ${index + 1}`}
                          className="w-full h-32 object-cover rounded-md border"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const newFiles = imageFiles.filter((_, i) => i !== index);
                            const newPreviews = imagePreviews.filter((_, i) => i !== index);
                            const newAlts = imageAlts.filter((_, i) => i !== index);
                            setImageFiles(newFiles);
                            setImagePreviews(newPreviews);
                            setImageAlts(newAlts);
                          }}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                        >
                          ×
                        </button>
                      </div>
                      <input
                        type="text"
                        placeholder={`Alt text for image ${index + 1}`}
                        value={imageAlts[index] || ''}
                        onChange={(e) => {
                          const newAlts = [...imageAlts];
                          newAlts[index] = e.target.value;
                          setImageAlts(newAlts);
                        }}
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-green-500"
                      />
                    </div>
                  ))}
                </div>
              )}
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
            {loading ? 'Adding Product...' : 'Add Product'}
          </button>
        </div>
      </form>
    </div>
  );
}