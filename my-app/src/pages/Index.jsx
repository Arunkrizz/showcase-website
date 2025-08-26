import { ArrowRight, Star, Truck, Shield, RefreshCw } from "lucide-react";
import Carousel from "../components/Carousel";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";

const slides = [
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=500&fit=crop&crop=center",
  "https://prod-img.thesouledstore.com/public/theSoul/storage/mobile-cms-media-prod/banner-images/Homepage__Banner_-_Fumes_-_sneaker_division_copy_mGWD4Bn.jpg?w=1440&dpr=1.0",
  "https://prod-img.thesouledstore.com/public/theSoul/storage/mobile-cms-media-prod/banner-images/HOMEPAGE_6.jpg?w=1440&dpr=1.0",
  "https://prod-img.thesouledstore.com/public/theSoul/storage/mobile-cms-media-prod/banner-images/homepage_copy_FbAhpBV.jpg?w=1440&dpr=1.0"
];

const slides2 = [
  "https://prod-img.thesouledstore.com/public/theSoul/storage/mobile-cms-media-prod/banner-images/sasuke-main-homepage-2_Cjiw8qB.jpg?w=1440&dpr=1.0",
  "https://prod-img.thesouledstore.com/public/theSoul/storage/mobile-cms-media-prod/banner-images/hompeage_M5SL553.jpg?w=1440&dpr=1.0",
  "https://prod-img.thesouledstore.com/public/theSoul/storage/mobile-cms-media-prod/banner-images/homepage_copy_ntYFxGd.jpg?w=1440&dpr=1.0",
  "https://prod-img.thesouledstore.com/public/theSoul/storage/mobile-cms-media-prod/banner-images/friends_sneaker_homepage_1_LqFVdu2.png?w=1440&dpr=1.0"
];

export default function Index() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Carousel header="INNOVATION LAB" slides={slides} />
      <Carousel header="DROP ZONE" slides={slides2} />

      <section className="relative bg-gradient-to-r from-gray-50 to-gray-100 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-0">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold text-text-primary leading-tight">
                  Step Into
                  <span className="text-brand-red block">The Future</span>
                </h1>
                <p className="text-lg text-text-secondary max-w-md">
                  Discover the latest collection of premium sneakers and
                  athletic wear designed for comfort, style, and performance.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-brand-red text-white px-0 py-4 rounded-lg font-semibold hover:bg-red-600 transition-colors flex items-center justify-center gap-2">
                  Shop Now
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="border-2 border-text-primary text-text-primary px-0 py-4 rounded-lg font-semibold hover:bg-text-primary hover:text-white transition-colors">
                  View Collection
                </button>
              </div>
              <div className="flex items-center gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <span className="text-text-secondary">
                    4.9 (2.5k reviews)
                  </span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-3xl p-8 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop&crop=center"
                  alt="Featured Sneaker"
                  className="w-full h-80 object-cover rounded-2xl"
                />
                <div className="absolute -top-4 -right-4 bg-brand-red text-white px-0 py-2 rounded-full font-semibold">
                  New Drop
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

       

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-0">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-brand-red/10 rounded-full flex items-center justify-center mx-auto">
                <Truck className="w-8 h-8 text-brand-red" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary">
                Free Shipping
              </h3>
              <p className="text-text-secondary">
                Free shipping on orders over $100
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-brand-red/10 rounded-full flex items-center justify-center mx-auto">
                <Shield className="w-8 h-8 text-brand-red" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary">
                Secure Payment
              </h3>
              <p className="text-text-secondary">
                Your payment information is safe
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-brand-red/10 rounded-full flex items-center justify-center mx-auto">
                <RefreshCw className="w-8 h-8 text-brand-red" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary">
                Easy Returns
              </h3>
              <p className="text-text-secondary">30-day hassle-free returns</p>
            </div>
          </div>
        </div>
      </section>

      <ProductCard />

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-0">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
              Featured Products
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Discover our most popular sneakers, carefully selected for their
              style, comfort, and quality.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.isNew && (
                    <div className="absolute top-3 left-3 bg-brand-red text-white px-2 py-1 rounded text-sm font-semibold">
                      New
                    </div>
                  )}
                  <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </button>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < product.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                      />
                    ))}
                    <span className="text-sm text-text-secondary ml-1">
                      ({product.reviews})
                    </span>
                  </div>
                  <h3 className="font-semibold text-text-primary mb-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-text-primary">
                      ${product.price}
                    </span>
                    <button className="bg-text-primary text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-800 transition-colors">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-brand-red text-red-500 px-8 py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors">
              View All Products
            </button>
          </div>
        </div>
      </section>


      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-0">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
              Shop by Category
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <div
                key={index}
                className="relative group cursor-pointer overflow-hidden rounded-2xl"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors">
                  <div className="absolute bottom-6 left-6">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {category.name}
                    </h3>
                    <p className="text-white/90 mb-4">
                      {category.count} products
                    </p>
                    <button className="bg-white text-text-primary px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                      Shop Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

       {/* Newsletter Section */}
       <section className="bg-[#292B2C] py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            STAY IN THE LOOP
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Get the latest updates on new arrivals and exclusive offers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 text-[#292B2C] placeholder-gray-500 outline-none"
            />
            <button className="bg-[#FC2020]  text-black px-8 py-3 font-bold uppercase hover:bg-red-600 transition-colors ">
              Subscribe
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

const featuredProducts = [
  {
    name: "Air Max Pro",
    price: 159,
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=200&fit=crop&crop=center",
    rating: 5,
    reviews: 124,
    isNew: true,
  },
  {
    name: "Urban Runner",
    price: 129,
    image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=300&h=200&fit=crop&crop=center",
    rating: 4,
    reviews: 89,
    isNew: false,
  },
  {
    name: "Classic Court",
    price: 99,
    image:
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=300&h=200&fit=crop&crop=center",
    rating: 5,
    reviews: 156,
    isNew: false,
  },
  {
    name: "Sport Elite",
    price: 189,
    image:
      "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=300&h=200&fit=crop&crop=center",
    rating: 4,
    reviews: 203,
    isNew: true,
  },
];

const categories = [
  {
    name: "Men",
    count: 150,
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop&crop=center",
  },
  {
    name: "Women",
    count: 120,
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop&crop=center",
  },
  {
    name: "Sneakers",
    count: 200,
    image:
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=300&fit=crop&crop=center",
  },
];
