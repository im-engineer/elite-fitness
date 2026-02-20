import { Link } from 'react-router';
import { GlassCard } from '../components/GlassCard';
import { ShoppingBag, Star, Heart } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function MerchandiseStore() {
  const categories = ['All', 'Apparel', 'Accessories', 'Equipment', 'Supplements'];

  const products = [
    {
      name: 'Elite Fitness Performance Tee',
      price: 29.99,
      rating: 4.8,
      reviews: 124,
      image: 'https://images.unsplash.com/photo-1598775378121-e24f7062c151?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBtZXJjaGFuZGlzZSUyMGFwcGFyZWx8ZW58MXx8fHwxNzY5MjU0MTEzfDA&ixlib=rb-4.1.0&q=80&w=400',
      category: 'Apparel',
      badge: 'Bestseller',
    },
    {
      name: 'Premium Water Bottle',
      price: 24.99,
      rating: 4.9,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1653527619751-9b5a6854a176?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwd2F0ZXIlMjBib3R0bGV8ZW58MXx8fHwxNzY5MjU0MTE0fDA&ixlib=rb-4.1.0&q=80&w=400',
      category: 'Accessories',
      badge: 'New',
    },
    {
      name: 'Microfiber Gym Towel',
      price: 19.99,
      rating: 4.7,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1638183130424-873c491cca1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjB0b3dlbCUyMGFjY2Vzc29yaWVzfGVufDF8fHx8MTc2OTI1NDExNHww&ixlib=rb-4.1.0&q=80&w=400',
      category: 'Accessories',
    },
    {
      name: 'Elite Fitness Hoodie',
      price: 54.99,
      rating: 4.9,
      reviews: 203,
      image: 'https://images.unsplash.com/photo-1598775378121-e24f7062c151?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBtZXJjaGFuZGlzZSUyMGFwcGFyZWx8ZW58MXx8fHwxNzY5MjU0MTEzfDA&ixlib=rb-4.1.0&q=80&w=400',
      category: 'Apparel',
      badge: 'Popular',
    },
    {
      name: 'Resistance Bands Set',
      price: 34.99,
      rating: 4.6,
      reviews: 98,
      image: 'https://images.unsplash.com/photo-1653527619751-9b5a6854a176?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwd2F0ZXIlMjBib3R0bGV8ZW58MXx8fHwxNzY5MjU0MTE0fDA&ixlib=rb-4.1.0&q=80&w=400',
      category: 'Equipment',
    },
    {
      name: 'Training Gloves',
      price: 27.99,
      rating: 4.5,
      reviews: 67,
      image: 'https://images.unsplash.com/photo-1638183130424-873c491cca1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjB0b3dlbCUyMGFjY2Vzc29yaWVzfGVufDF8fHx8MTc2OTI1NDExNHww&ixlib=rb-4.1.0&q=80&w=400',
      category: 'Accessories',
    },
  ];

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-[#1e2a3a] mb-2">Elite Fitness Store</h1>
              <p className="text-[#5a6675]">Premium fitness gear and apparel</p>
            </div>
            <Link to="/member" className="px-6 py-3 rounded-full backdrop-blur-xl bg-white/40 border border-white/20 text-[#1e2a3a] hover:bg-white/50 transition-all">
              Dashboard
            </Link>
          </div>
        </div>

        {/* Categories */}
        <GlassCard className="p-2 mb-8 inline-flex gap-2">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-6 py-3 rounded-full transition-all ${
                category === 'All'
                  ? 'bg-[#1e2a3a] text-white'
                  : 'text-[#2a3240] hover:bg-white/30'
              }`}
            >
              {category}
            </button>
          ))}
        </GlassCard>

        {/* Featured Banner */}
        <GlassCard className="p-8 mb-8" hover>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#1e2a3a] mb-4">
                Summer Collection 2026
              </h2>
              <p className="text-lg text-[#5a6675] mb-6">
                New performance wear designed for maximum comfort and style.
                Limited time offer!
              </p>
              <div className="flex gap-4">
                <button className="px-8 py-3 rounded-full bg-[#1e2a3a] text-white hover:bg-[#2a3a4a] transition-all">
                  Shop Now
                </button>
                <button className="px-8 py-3 rounded-full backdrop-blur-xl bg-white/40 border border-white/20 text-[#1e2a3a] hover:bg-white/50 transition-all">
                  View All
                </button>
              </div>
            </div>
            <div className="hidden md:block">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1598775378121-e24f7062c151?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBtZXJjaGFuZGlzZSUyMGFwcGFyZWx8ZW58MXx8fHwxNzY5MjU0MTEzfDA&ixlib=rb-4.1.0&q=80&w=600"
                alt="Summer collection"
                className="w-full h-64 object-cover rounded-2xl"
              />
            </div>
          </div>
        </GlassCard>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <GlassCard key={product.name} className="overflow-hidden" hover>
              <div className="relative">
                {product.badge && (
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#6b9080] text-white text-sm font-medium z-10">
                    {product.badge}
                  </span>
                )}
                <button className="absolute top-4 right-4 w-10 h-10 rounded-full backdrop-blur-xl bg-white/60 hover:bg-white/80 flex items-center justify-center transition-all z-10 group">
                  <Heart className="w-5 h-5 text-[#2a3240] group-hover:fill-[#d65a5a] group-hover:text-[#d65a5a] transition-colors" />
                </button>
                <div className="aspect-square overflow-hidden">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-4 h-4 fill-[#d4a373] text-[#d4a373]" />
                  <span className="text-sm font-medium text-[#2a3240]">{product.rating}</span>
                  <span className="text-sm text-[#8b95a5]">({product.reviews})</span>
                </div>
                
                <h3 className="font-semibold text-[#1e2a3a] mb-2">{product.name}</h3>
                <p className="text-sm text-[#5a6675] mb-4">{product.category}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-[#1e2a3a]">${product.price}</span>
                  <button className="px-6 py-2 rounded-full bg-[#1e2a3a] text-white hover:bg-[#2a3a4a] transition-all inline-flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4" />
                    Add
                  </button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Benefits Banner */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <GlassCard className="p-6 text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#6b9080]/20 flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-[#6b9080]" />
            </div>
            <h3 className="font-semibold text-[#1e2a3a] mb-2">Free Shipping</h3>
            <p className="text-sm text-[#5a6675]">On orders over $50</p>
          </GlassCard>
          
          <GlassCard className="p-6 text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#4ecdc4]/20 flex items-center justify-center">
              <Star className="w-6 h-6 text-[#4ecdc4]" />
            </div>
            <h3 className="font-semibold text-[#1e2a3a] mb-2">Quality Guaranteed</h3>
            <p className="text-sm text-[#5a6675]">Premium materials only</p>
          </GlassCard>
          
          <GlassCard className="p-6 text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#d4a373]/20 flex items-center justify-center">
              <Heart className="w-6 h-6 text-[#d4a373]" />
            </div>
            <h3 className="font-semibold text-[#1e2a3a] mb-2">Member Discounts</h3>
            <p className="text-sm text-[#5a6675]">Exclusive deals for members</p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
