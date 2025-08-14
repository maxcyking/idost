# Firebase Setup Guide

## 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter your project name
4. Enable Google Analytics (optional)
5. Create project

## 2. Enable Authentication

1. In Firebase Console, go to "Authentication"
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable "Email/Password" provider
5. Create an admin user:
   - Go to "Users" tab
   - Click "Add user"
   - Enter admin email and password

## 3. Create Firestore Database

1. Go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" (for development)
4. Select a location
5. Click "Done"

## 4. Enable Storage

1. Go to "Storage"
2. Click "Get started"
3. Choose "Start in test mode"
4. Select a location
5. Click "Done"

## 5. Get Configuration

1. Go to Project Settings (gear icon)
2. Scroll down to "Your apps"
3. Click "Web" icon to add web app
4. Register your app
5. Copy the configuration object

## 6. Update Environment Variables

Update your `.env.local` file with the Firebase configuration:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

ADMIN_EMAIL=admin@yourstore.com
ADMIN_PASSWORD=your_secure_password
```

## 7. TinyMCE Setup

1. Go to [TinyMCE](https://www.tiny.cloud/)
2. Sign up for a free account
3. Get your API key
4. Replace "your-tinymce-api-key" in the admin forms with your actual API key

## 8. Deploy Security Rules

### Option A: Using Firebase Console (Recommended for beginners)

**Firestore Rules:**
1. Go to Firebase Console → Firestore Database → Rules
2. Copy the content from `firestore.rules` file in your project
3. Click "Publish"

**Storage Rules:**
1. Go to Firebase Console → Storage → Rules
2. Copy the content from `storage.rules` file in your project
3. Click "Publish"

### Option B: Using Firebase CLI (Recommended for developers)

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Login to Firebase:
```bash
firebase login
```

3. Initialize Firebase in your project:
```bash
firebase init
```
- Select "Firestore" and "Storage"
- Choose your existing project
- Accept default file names

4. Replace the generated rules files with our custom rules:
- Copy `firestore.rules` content to `firestore.rules`
- Copy `storage.rules` content to `storage.rules`

5. Deploy the rules:
```bash
firebase deploy --only firestore:rules,storage
```

## 9. Security Rules Features

### Firestore Rules Include:
- ✅ Public read access to active products
- ✅ Admin-only write access (authenticated users)
- ✅ Data validation for products and categories
- ✅ Email verification requirement for admins
- ✅ Future-ready for orders and user profiles

### Storage Rules Include:
- ✅ Public read access to product images
- ✅ Admin-only upload/delete permissions
- ✅ File type validation (images only)
- ✅ File size limits (10MB max)
- ✅ Supported formats: JPEG, PNG, GIF, WebP

## Admin Panel Access

1. Navigate to `/admin`
2. Login with your admin credentials
3. Start managing products and categories

## Features Included

- ✅ Firebase Authentication
- ✅ Firestore Database
- ✅ Firebase Storage for images
- ✅ Rich text editor (TinyMCE)
- ✅ Product management (CRUD)
- ✅ Category management
- ✅ Image upload (thumbnail + gallery)
- ✅ Inventory tracking
- ✅ Product status management
- ✅ Responsive admin interface