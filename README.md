# BigDeal247 🛍️

A modern e-commerce platform built with Next.js, offering premium products with unbeatable deals and exceptional user experience.

## ✨ Features

- **🎨 Modern UI/UX**: Beautiful, responsive design with smooth animations
- **🛒 Shopping Cart**: Full-featured cart with persistent storage
- **🔍 Product Search**: Advanced search and filtering capabilities
- **📱 Mobile Responsive**: Optimized for all device sizes
- **🔐 Admin Panel**: Complete product and order management
- **🔥 Hero Carousel**: Dynamic 3-slide hero section with auto-play
- **💳 Payment Integration**: Secure payment processing
- **📦 Order Management**: Complete order tracking and management
- **🎯 SEO Optimized**: Built-in SEO features and sitemap generation

## 🚀 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth
- **Storage**: Firebase Storage
- **Deployment**: Vercel
- **UI Components**: Radix UI, Lucide Icons

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/bigdeal247.git
   cd bigdeal247
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
bigdeal247/
├── app/                    # Next.js 14 app directory
│   ├── admin/             # Admin panel pages
│   ├── components/        # Reusable components
│   ├── context/          # React context providers
│   ├── data/             # Static data files
│   ├── product/          # Product detail pages
│   ├── cart/             # Shopping cart page
│   ├── checkout/         # Checkout process
│   └── ...               # Other pages
├── lib/                   # Utility functions and configs
├── public/               # Static assets
├── components/           # UI components
└── styles/              # Global styles
```

## 🔧 Key Components

### Hero Carousel
- **3 Dynamic Slides**: Mega Sale, BigDeal247 Brand, Premium Collection
- **Auto-play**: 5-second intervals with manual controls
- **Responsive**: Optimized for mobile and desktop
- **Interactive**: Click navigation and hover effects

### Admin Panel
- **Product Management**: Add, edit, delete products
- **Order Management**: Track and manage orders
- **Analytics**: Sales and performance metrics
- **User Management**: Customer data and support

### Shopping Experience
- **Product Catalog**: Advanced filtering and search
- **Cart Management**: Persistent cart with local storage
- **Checkout Process**: Streamlined payment flow
- **Order Tracking**: Real-time order status updates

## 🎨 Design System

- **Colors**: Plum, Coral, Charcoal color palette
- **Typography**: System fonts with custom weights
- **Animations**: Framer Motion for smooth interactions
- **Icons**: Lucide React icon library
- **Layout**: CSS Grid and Flexbox for responsive design

## 🔐 Security Features

- **Firebase Security Rules**: Secure database access
- **Input Validation**: Client and server-side validation
- **HTTPS**: Secure data transmission
- **Environment Variables**: Sensitive data protection

## 📱 Mobile Optimization

- **Responsive Design**: Mobile-first approach
- **Touch Interactions**: Optimized for touch devices
- **Performance**: Lazy loading and code splitting
- **PWA Ready**: Progressive Web App capabilities

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Manual Deployment
```bash
npm run build
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- **Email**: support@bigdeal247.com
- **Phone**: +91 123 456 789
- **Documentation**: [Wiki](https://github.com/yourusername/bigdeal247/wiki)

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Vercel for hosting and deployment
- Firebase for backend services
- Tailwind CSS for styling utilities
- Framer Motion for animations

---

**BigDeal247** - Your one-stop destination for incredible deals! 🛍️✨