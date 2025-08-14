'use client'

import { motion } from 'framer-motion'
import { useState, useEffect, use } from 'react'
import { Star, Heart, ShoppingBag, Minus, Plus, Shield, Truck, Award, ArrowLeft, Share2, Check, AlertCircle, Zap, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { useCart } from '../../context/CartContext'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { DatabaseProduct } from '@/lib/database'
import Header from '../../components/Header'
import Footer from '../../components/Footer'

// Extended product interface for display
interface ExtendedProduct extends DatabaseProduct {
    badge: string;
    rating: number;
    reviews: number;
    inStock: boolean;
    stockCount: number;
    longDescription: string;
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [product, setProduct] = useState<ExtendedProduct | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(0)
    const [quantity, setQuantity] = useState(1)
    const [activeTab, setActiveTab] = useState('description')
    const [isWishlisted, setIsWishlisted] = useState(false)
    const [addingToCart, setAddingToCart] = useState(false)
    const [buyingNow, setBuyingNow] = useState(false)
    const [showSuccess, setShowSuccess] = useState(false)
    const { addItem, state } = useCart()

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const docRef = doc(db, 'products', id);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    const data = docSnap.data();

                    // Handle backward compatibility for images
                    let images = data.images || [];
                    if (images.length > 0 && typeof images[0] === 'string') {
                        images = images.map((url: string, index: number) => ({
                            url,
                            alt: `${data.name} - Image ${index + 1}`
                        }));
                    }

                    // Ensure inventory is a number
                    const inventoryCount = typeof data.inventory === 'string' ? parseInt(data.inventory) : (data.inventory || 0);
                    const isActive = data.status === 'active';
                    const hasStock = inventoryCount > 0;

                    // Create extended product with additional display properties
                    const extendedProduct: ExtendedProduct = {
                        id: docSnap.id,
                        ...data,
                        images,
                        thumbnailAlt: data.thumbnailAlt || data.name || '',
                        badge: data.originalPrice > data.price ? 'Sale' : 'New',
                        rating: 4.5, // Default rating - could be calculated from reviews
                        reviews: Math.floor(Math.random() * 100) + 10, // Random reviews
                        inStock: hasStock && isActive,
                        stockCount: inventoryCount,
                        longDescription: data.description // Use description as longDescription
                    } as ExtendedProduct;

                    // Debug: Log the processed product
                    console.log('Processed product:', {
                        inventoryCount,
                        isActive,
                        hasStock,
                        inStock: extendedProduct.inStock,
                        stockCount: extendedProduct.stockCount,
                        status: extendedProduct.status
                    });

                    setProduct(extendedProduct);
                }
            } catch (error) {
                console.error('Error fetching product:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    // Check if product is already in cart
    const isInCart = product ? state.items.some(item => item.id === product.id) : false;
    const cartQuantity = product ? state.items.find(item => item.id === product.id)?.quantity || 0 : 0;

    if (loading) {
        return (
            <div className="min-h-screen bg-ivory flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-plum-600 mx-auto mb-4"></div>
                    <p className="text-charcoal-600">Loading product...</p>
                </div>
            </div>
        )
    }

    if (!product) {
        return (
            <div className="min-h-screen bg-ivory flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-charcoal-900 mb-4">Product Not Found</h1>
                    <Button asChild className="btn-primary">
                        <a href="/products">Back to Products</a>
                    </Button>
                </div>
            </div>
        )
    }

    // Prepare images for display
    const displayImages = [];
    if (product.thumbnail) {
        displayImages.push({
            url: product.thumbnail,
            alt: product.thumbnailAlt || product.name
        });
    }
    displayImages.push(...product.images);

    // Remove duplicates
    const uniqueImages = displayImages.filter((img, index, self) =>
        index === self.findIndex(i => i.url === img.url)
    );

    const handleAddToCart = async () => {
        if (!product) return;

        setAddingToCart(true);

        try {
            addItem({
                id: product.id,
                name: product.name,
                price: product.price,
                image: uniqueImages[0]?.url || '/placeholder.jpg',
                category: product.category,
                quantity
            });

            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 3000);
        } catch (error) {
            console.error('Error adding to cart:', error);
        } finally {
            setAddingToCart(false);
        }
    }

    const handleBuyNow = async () => {
        if (!product) return;

        setBuyingNow(true);

        try {
            addItem({
                id: product.id,
                name: product.name,
                price: product.price,
                image: uniqueImages[0]?.url || '/placeholder.jpg',
                category: product.category,
                quantity
            });

            // Small delay for better UX
            setTimeout(() => {
                window.location.href = '/checkout';
            }, 500);
        } catch (error) {
            console.error('Error buying now:', error);
            setBuyingNow(false);
        }
    }

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: product?.name,
                    text: product?.shortDescription,
                    url: window.location.href,
                });
            } catch (error) {
                console.log('Error sharing:', error);
            }
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(window.location.href);
            // Could show a toast notification here
        }
    }

    return (
        <main className="min-h-screen bg-gradient-to-b from-ivory to-plum-50/30">
            <Header />

            {/* Success notification */}
            {showSuccess && (
                <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -50 }}
                    className="fixed top-20 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2"
                >
                    <Check className="h-5 w-5" />
                    <span>Added to cart successfully!</span>
                </motion.div>
            )}

            <div className="pt-20 pb-8">
                <div className="container mx-auto px-4">
                    {/* Back Button */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="mb-6"
                    >
                        <Button
                            variant="ghost"
                            className="text-gray-700 hover:bg-white/80 hover:text-gray-900 p-2 bg-white/60 backdrop-blur-sm"
                            asChild
                        >
                            <a href="/products" className="flex items-center space-x-2">
                                <ArrowLeft className="h-4 w-4" />
                                <span>Back to Products</span>
                            </a>
                        </Button>
                    </motion.div>

                    <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
                        {/* Product Images */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="space-y-4"
                        >
                            {/* Main Image */}
                            <div className="relative aspect-square rounded-2xl overflow-hidden glow-card">
                                <motion.div
                                    key={selectedImage}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.3 }}
                                    className="w-full h-full"
                                >
                                    {uniqueImages.length > 0 ? (
                                        <img
                                            src={uniqueImages[selectedImage]?.url || '/placeholder.jpg'}
                                            alt={uniqueImages[selectedImage]?.alt || product.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gradient-to-br from-plum-100 to-rose-100 flex items-center justify-center">
                                            <div className="text-8xl text-plum-300">♡</div>
                                        </div>
                                    )}
                                </motion.div>

                                {/* Shine effect */}
                                <div className="absolute inset-0 shine-border">
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 animate-shine"></div>
                                </div>
                            </div>

                            {/* Thumbnail Images */}
                            {uniqueImages.length > 1 && (
                                <div className="flex space-x-2 overflow-x-auto scrollbar-hide">
                                    {uniqueImages.map((image, index) => (
                                        <motion.button
                                            key={index}
                                            onClick={() => setSelectedImage(index)}
                                            className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${selectedImage === index ? 'border-plum-400' : 'border-plum-200'
                                                }`}
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <img
                                                src={image.url}
                                                alt={image.alt}
                                                className="w-full h-full object-cover"
                                            />
                                        </motion.button>
                                    ))}
                                </div>
                            )}
                        </motion.div>

                        {/* Product Info */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="space-y-6"
                        >
                            {/* Badge and Category */}
                            <div className="flex items-center space-x-3">
                                <Badge className="bg-gradient-to-r from-plum-600 to-plum-700 text-white shadow-lg">
                                    {product.badge}
                                </Badge>
                                <span className="text-gray-600 text-sm font-medium bg-white/80 px-3 py-1 rounded-full">
                                    {product.category}
                                </span>
                            </div>

                            {/* Product Name */}
                            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                                {product.name}
                            </h1>

                            {/* Rating */}
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`h-5 w-5 ${i < Math.floor(product.rating)
                                                    ? 'text-yellow-400 fill-current'
                                                    : 'text-gray-300'
                                                }`}
                                        />
                                    ))}
                                </div>
                                <span className="text-gray-800 font-semibold">{product.rating}</span>
                                <span className="text-gray-600">({product.reviews} reviews)</span>
                            </div>

                            {/* Price */}
                            <div className="flex items-center space-x-4">
                                <span className="text-3xl font-bold text-gray-900">₹{product.price}</span>
                                {product.originalPrice > product.price && (
                                    <>
                                        <span className="text-xl text-gray-400 line-through">₹{product.originalPrice}</span>
                                        <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg">
                                            {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                                        </Badge>
                                    </>
                                )}
                            </div>

                            {/* Description */}
                            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200">
                                <p className="text-gray-700 leading-relaxed">
                                    {product.shortDescription}
                                </p>
                            </div>

                            {/* Stock Status */}
                            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200 space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-2">
                                        {product.inStock ? (
                                            <>
                                                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                                                <span className="text-green-600 font-semibold text-sm">
                                                    In Stock ({product.stockCount} available)
                                                </span>
                                            </>
                                        ) : (
                                            <>
                                                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                                <span className="text-red-600 font-semibold text-sm">Out of Stock</span>
                                            </>
                                        )}
                                    </div>
                                    {isInCart && (
                                        <div className="flex items-center space-x-2 text-plum-600">
                                            <ShoppingBag className="h-4 w-4" />
                                            <span className="text-sm font-medium">{cartQuantity} in cart</span>
                                        </div>
                                    )}
                                </div>


                            </div>

                            {/* Quantity Selector */}
                            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200">
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-800 font-semibold">Quantity:</span>
                                    <div className="flex items-center space-x-3">
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="h-10 w-10 bg-white border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400"
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            disabled={quantity <= 1}
                                        >
                                            <Minus className="h-4 w-4" />
                                        </Button>
                                        <span className="w-12 text-center text-gray-900 font-bold text-lg bg-gray-50 py-2 rounded-lg">
                                            {quantity}
                                        </span>
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="h-10 w-10 bg-white border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400"
                                            onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                                            disabled={quantity >= product.stockCount}
                                        >
                                            <Plus className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                                {quantity > 1 && (
                                    <div className="mt-2 text-sm text-gray-600">
                                        Total: ₹{(product.price * quantity).toLocaleString()}
                                    </div>
                                )}
                            </div>

                            {/* Action Buttons */}
                            <div className="space-y-4">
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Button
                                        className="flex-1 bg-gradient-to-r from-plum-600 to-plum-700 text-white hover:from-plum-700 hover:to-plum-800 h-12 shadow-lg font-semibold"
                                        onClick={handleBuyNow}
                                        disabled={!product.inStock || buyingNow}
                                    >
                                        {buyingNow ? (
                                            <>
                                                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                                                Processing...
                                            </>
                                        ) : (
                                            <>
                                                <Zap className="h-4 w-4 mr-2" />
                                                Buy Now
                                            </>
                                        )}
                                    </Button>
                                    <Button
                                        variant="outline"
                                        className="flex-1 bg-white border-2 border-plum-600 text-plum-700 hover:bg-plum-50 hover:border-plum-700 h-12 font-semibold"
                                        onClick={handleAddToCart}
                                        disabled={!product.inStock || addingToCart}
                                    >
                                        {addingToCart ? (
                                            <>
                                                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                                                Adding...
                                            </>
                                        ) : isInCart ? (
                                            <>
                                                <Check className="h-4 w-4 mr-2" />
                                                Add More
                                            </>
                                        ) : (
                                            <>
                                                <ShoppingBag className="h-4 w-4 mr-2" />
                                                Add to Cart
                                            </>
                                        )}
                                    </Button>
                                </div>

                                <div className="flex gap-4">
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="h-12 w-12 bg-white border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-red-400 hover:text-red-600"
                                        onClick={() => setIsWishlisted(!isWishlisted)}
                                    >
                                        <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current text-red-500' : ''}`} />
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="h-12 w-12 bg-white border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-blue-400 hover:text-blue-600"
                                        onClick={handleShare}
                                    >
                                        <Share2 className="h-5 w-5" />
                                    </Button>
                                </div>
                            </div>

                            {/* Trust Badges */}
                            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200">
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="p-2 bg-green-100 rounded-lg">
                                            <Shield className="h-5 w-5 text-green-600" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold text-gray-900">100% Secure</div>
                                            <div className="text-xs text-gray-600">Safe & Private</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <div className="p-2 bg-blue-100 rounded-lg">
                                            <Truck className="h-5 w-5 text-blue-600" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold text-gray-900">Fast Delivery</div>
                                            <div className="text-xs text-gray-600">2-3 Days</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <div className="p-2 bg-purple-100 rounded-lg">
                                            <Award className="h-5 w-5 text-purple-600" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold text-gray-900">Premium Quality</div>
                                            <div className="text-xs text-gray-600">Guaranteed</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Urgency indicator */}
                            {product.stockCount <= 5 && product.inStock && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 rounded-xl shadow-lg"
                                >
                                    <div className="flex items-center space-x-2">
                                        <AlertCircle className="h-5 w-5" />
                                        <span className="font-semibold">Only {product.stockCount} left in stock!</span>
                                    </div>
                                    <div className="text-sm mt-1 opacity-90">Order now to avoid disappointment</div>
                                </motion.div>
                            )}
                        </motion.div>
                    </div>

                    {/* Product Details Tabs */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="mt-16"
                    >
                        <Card className="bg-white/90 backdrop-blur-sm border border-gray-200 shadow-xl">
                            <CardContent className="p-6">
                                {/* Tab Navigation */}
                                <div className="flex space-x-8 border-b border-gray-200 mb-6">
                                    {['description', 'features', 'specifications'].map((tab) => (
                                        <button
                                            key={tab}
                                            type="button"
                                            onClick={() => setActiveTab(tab)}
                                            className={`pb-4 text-sm font-semibold capitalize transition-all duration-300 ${activeTab === tab
                                                    ? 'text-plum-700 border-b-2 border-plum-600'
                                                    : 'text-gray-600 hover:text-gray-900'
                                                }`}
                                        >
                                            {tab}
                                        </button>
                                    ))}
                                </div>

                                {/* Tab Content */}
                                <div className="space-y-4">
                                    {activeTab === 'description' && (
                                        <motion.div
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="text-gray-700 leading-relaxed"
                                        >
                                            <div className="prose prose-gray max-w-none">
                                                <p className="text-lg">{product.longDescription}</p>
                                                {product.shortDescription !== product.longDescription && (
                                                    <p className="mt-4">{product.shortDescription}</p>
                                                )}
                                            </div>
                                        </motion.div>
                                    )}

                                    {activeTab === 'features' && (
                                        <motion.div
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="space-y-4"
                                        >
                                            {product.features.map((feature, index) => (
                                                <motion.div
                                                    key={index}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: index * 0.1 }}
                                                    className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg"
                                                >
                                                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                                                    <span className="text-gray-800 font-medium">{feature}</span>
                                                </motion.div>
                                            ))}
                                        </motion.div>
                                    )}

                                    {activeTab === 'specifications' && (
                                        <motion.div
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="space-y-3"
                                        >
                                            {Object.entries(product.specifications).map(([key, value], index) => (
                                                <motion.div
                                                    key={key}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: index * 0.05 }}
                                                    className="flex justify-between items-center py-3 px-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                                                >
                                                    <span className="text-gray-700 font-medium">{key}</span>
                                                    <span className="text-gray-900 font-semibold">{value}</span>
                                                </motion.div>
                                            ))}
                                        </motion.div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>

            <Footer />
        </main>
    )
}