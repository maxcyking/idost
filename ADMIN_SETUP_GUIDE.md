# Complete Admin Setup Guide

## 🚀 Quick Setup Steps

### 1. Firebase Project Setup
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication, Firestore, and Storage

### 2. Configure Environment Variables
Update your `.env.local` file with Firebase config:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. Deploy Security Rules

**Option A: Firebase Console**
1. Copy content from `firestore.rules` → Firebase Console → Firestore → Rules
2. Copy content from `storage.rules` → Firebase Console → Storage → Rules
3. Publish both

**Option B: Firebase CLI**
```bash
npm install -g firebase-tools
firebase login
firebase init
firebase deploy --only firestore:rules,storage
```

### 4. Create Admin User

**Method 1: Firebase Console**
1. Go to Authentication → Users
2. Add user with email/password
3. Verify email manually

**Method 2: Using Script**
```bash
# Install firebase-admin
npm install firebase-admin

# Download service account key from Firebase Console
# Update scripts/create-admin.js with your project details
node scripts/create-admin.js
```

### 5. Get TinyMCE API Key
1. Sign up at [TinyMCE](https://www.tiny.cloud/)
2. Get free API key
3. Replace "your-tinymce-api-key" in admin forms

## 🔐 Security Rules Explained

### Firestore Rules Features:
- **Public Read**: Active products and categories visible to all
- **Admin Write**: Only authenticated admins can modify data
- **Data Validation**: Ensures proper data structure
- **Email Verification**: Requires verified email for admin access

### Storage Rules Features:
- **Public Read**: Product images accessible to all
- **Admin Upload**: Only admins can upload/delete images
- **File Validation**: 
  - Max size: 10MB
  - Allowed types: JPEG, PNG, GIF, WebP
  - Image files only

## 📊 Database Structure

### Products Collection
```javascript
{
  id: "auto-generated",
  name: "Product Name",
  category: "Category Name",
  price: 29.99,
  originalPrice: 39.99, // optional
  inventory: 100,
  shortDescription: "Brief description",
  description: "Rich HTML content",
  features: ["Feature 1", "Feature 2"],
  specifications: { "Weight": "1kg", "Size": "Large" },
  tags: ["tag1", "tag2"],
  status: "active", // or "inactive"
  thumbnail: "https://storage.url/image.jpg",
  images: ["https://storage.url/img1.jpg"],
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Categories Collection
```javascript
{
  id: "auto-generated",
  name: "Category Name",
  description: "Category description",
  createdAt: timestamp
}
```

## 🛠 Admin Panel Features

### Dashboard (`/admin`)
- Overview of admin functions
- Quick access to all management areas

### Product Management (`/admin/products`)
- **Add Products**: Rich form with image upload
- **Edit Products**: Modify existing products
- **Delete Products**: Remove products with confirmation
- **List Products**: View all products with status

### Category Management (`/admin/categories`)
- **Add Categories**: Simple form for new categories
- **Edit Categories**: Modify existing categories
- **Delete Categories**: Remove unused categories

### Rich Text Editor
- **TinyMCE Integration**: Professional text editing
- **Full Toolbar**: Bold, italic, lists, links, images
- **HTML Output**: Clean, semantic HTML
- **Image Support**: Inline image insertion

## 🔧 Troubleshooting

### Common Issues:

**1. Authentication Errors**
- Ensure email is verified in Firebase Console
- Check if user exists in Authentication tab
- Verify environment variables are correct

**2. Permission Denied**
- Deploy security rules properly
- Check if user is authenticated
- Verify email verification status

**3. Image Upload Fails**
- Check file size (max 10MB)
- Ensure file is valid image format
- Verify storage rules are deployed

**4. TinyMCE Not Loading**
- Get valid API key from TinyMCE
- Replace placeholder in admin forms
- Check network connectivity

### Debug Commands:
```bash
# Check Firebase project
firebase projects:list

# Test security rules locally
firebase emulators:start --only firestore,storage

# Deploy specific rules
firebase deploy --only firestore:rules
firebase deploy --only storage
```

## 📱 Mobile Responsive
The admin panel is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🚀 Production Deployment

1. **Build the app**:
```bash
npm run build
```

2. **Deploy to Firebase Hosting** (optional):
```bash
firebase deploy --only hosting
```

3. **Set up custom domain** (optional):
- Configure in Firebase Console → Hosting

## 📈 Next Steps

After setup, you can:
1. Add your first products
2. Create product categories
3. Upload product images
4. Test the admin interface
5. Integrate with your main store

Your admin panel is now ready for production use! 🎉