import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Gift, Truck, Shield, HeartHandshake, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const AnimatedCounter = ({ target, duration = 2000 }: { target: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const increment = target / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [inView, target, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
};

const Home: React.FC = () => {
  const featuredProducts = products.slice(0, 4);
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const heroSlides = [
    {
      title: "Make Every",
      highlight: "Moment",
      titleEnd: "Special",
      subtitle: "Discover our collection of beautifully designed greeting cards for every occasion. From birthdays to weddings, express your heartfelt sentiments with Dream Card.",
      gradient: "from-pink-500 to-purple-600"
    },
    {
      title: "Handcrafted",
      highlight: "Love",
      titleEnd: "& Care",
      subtitle: "Each card is made with premium materials and designed by talented artists to bring joy to your loved ones.",
      gradient: "from-purple-500 to-indigo-600"
    },
    {
      title: "Free Shipping",
      highlight: "Orders",
      titleEnd: "Over $25",
      subtitle: "Enjoy free shipping on all orders over $25. Send smiles across the miles without the extra cost.",
      gradient: "from-indigo-500 to-pink-600"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const { ref: statsRef, inView: statsInView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const { ref: productsRef, inView: productsInView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div className="overflow-hidden">
      {/* Hero Section with Slideshow */}
      <section className="relative min-h-[80vh] flex items-center bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float"></div>
          <div className="absolute top-40 right-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-20 left-40 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float" style={{ animationDelay: '4s' }}></div>
          
          {/* Floating Cards Animation */}
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute opacity-10"
              style={{
                left: `${10 + i * 20}%`,
                top: `${20 + (i % 3) * 25}%`,
                animationDelay: `${i * 0.5}s`
              }}
            >
              <div className="w-16 h-20 bg-gradient-to-br from-pink-400 to-purple-500 rounded-lg animate-float-slow shadow-lg" />
            </div>
          ))}
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm text-pink-600 rounded-full text-sm font-medium mb-6 shadow-lg animate-bounce-in">
              <Sparkles className="w-4 h-4" />
              ✨ Premium Handcrafted Cards
            </div>
            
            {/* Slideshow Content */}
            <div className="relative h-[280px]">
              {heroSlides.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-700 ${
                    index === currentSlide
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  }`}
                >
                  <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                    {slide.title}{' '}
                    <span className={`bg-gradient-to-r ${slide.gradient} bg-clip-text text-transparent`}>
                      {slide.highlight}
                    </span>{' '}
                    {slide.titleEnd}
                  </h1>
                  <p className="text-lg text-gray-600 mb-8">
                    {slide.subtitle}
                  </p>
                </div>
              ))}
            </div>

            {/* Slide Indicators */}
            <div className="flex justify-center gap-2 mb-8">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? 'bg-pink-600 w-8'
                      : 'bg-pink-300 hover:bg-pink-400'
                  }`}
                />
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/products"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl hover:from-pink-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl font-medium transform hover:scale-105 active:scale-95"
              >
                Shop Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/products?category=Wedding"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-700 rounded-xl hover:bg-gray-50 transition-all shadow-md font-medium border border-gray-200 hover:border-pink-200"
              >
                View Collections
                <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              </Link>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors hidden md:flex"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors hidden md:flex"
        >
          <ChevronRight className="w-6 h-6 text-gray-700" />
        </button>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: Gift, title: "Premium Quality", desc: "High-grade materials", color: "pink", delay: 0 },
              { icon: Truck, title: "Fast Shipping", desc: "2-3 day delivery", color: "purple", delay: 100 },
              { icon: Shield, title: "Secure Payment", desc: "100% secure checkout", color: "indigo", delay: 200 },
              { icon: HeartHandshake, title: "Made with Love", desc: "Handcrafted designs", color: "rose", delay: 300 }
            ].map((feature, index) => (
              <div
                key={index}
                className="group flex items-center gap-4 p-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-100 hover:border-pink-200 hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                style={{ animationDelay: `${feature.delay}ms` }}
              >
                <div className={`w-14 h-14 bg-gradient-to-br from-${feature.color}-500 to-${feature.color}-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 group-hover:text-pink-600 transition-colors">{feature.title}</h3>
                  <p className="text-sm text-gray-500">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-16 bg-gradient-to-r from-pink-600 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
          <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-white/10 rounded-full blur-xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {[
              { value: 15000, suffix: "+", label: "Happy Customers" },
              { value: 500, suffix: "+", label: "Card Designs" },
              { value: 98, suffix: "%", label: "Satisfaction Rate" },
              { value: 50, suffix: "+", label: "Countries Served" }
            ].map((stat, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ${
                  statsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  <AnimatedCounter target={stat.value} />
                  {stat.suffix}
                </div>
                <div className="text-pink-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section ref={productsRef} className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Featured Cards</h2>
              <p className="text-gray-500 mt-2">Our most popular greeting cards</p>
            </div>
            <Link
              to="/products"
              className="group flex items-center gap-2 px-6 py-3 bg-white text-pink-600 rounded-xl hover:bg-pink-50 font-medium transition-all shadow-sm hover:shadow-md"
            >
              View All
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <div
                key={product.id}
                className={`transition-all duration-700 ${
                  productsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Shop by Occasion</h2>
            <p className="text-gray-500 mt-2">Find the perfect card for any celebration</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: 'Birthday', emoji: '🎂', color: 'from-pink-400 to-rose-500' },
              { name: 'Wedding', emoji: '💒', color: 'from-purple-400 to-violet-500' },
              { name: 'Holiday', emoji: '🎄', color: 'from-green-400 to-emerald-500' },
              { name: 'Baby', emoji: '👶', color: 'from-blue-400 to-cyan-500' },
              { name: "Valentine's", emoji: '💝', color: 'from-red-400 to-pink-500' },
              { name: 'Anniversary', emoji: '💑', color: 'from-amber-400 to-orange-500' },
            ].map((category) => (
              <Link
                key={category.name}
                to={`/products?category=${category.name}`}
                className="group"
              >
                <div className={`bg-gradient-to-br ${category.color} rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:-translate-y-2`}>
                  <span className="text-4xl mb-3 block group-hover:scale-125 transition-transform duration-300">{category.emoji}</span>
                  <span className="text-white font-semibold">{category.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
            <span className="text-4xl mb-4 block">💌</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Stay in the Loop!</h2>
            <p className="text-gray-500 mb-8">
              Subscribe to our newsletter for exclusive deals, new card releases, and heartfelt inspiration.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl hover:from-pink-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl font-semibold transform hover:scale-105 active:scale-95"
              >
                Subscribe
              </button>
            </form>
            <p className="text-sm text-gray-400 mt-4">No spam, unsubscribe anytime.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-pink-600 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full"></div>
          <div className="absolute top-1/2 left-1/2 w-40 h-40 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Send Some Love?
          </h2>
          <p className="text-lg text-pink-100 mb-8">
            Browse our complete collection and find the perfect card to make someone's day special.
          </p>
          <Link
            to="/products"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-pink-600 rounded-xl hover:bg-pink-50 transition-all shadow-lg font-semibold transform hover:scale-105"
          >
            Explore Collection
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
