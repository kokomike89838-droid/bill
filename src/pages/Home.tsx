
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../lib/products';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/ui/Button';
import { ArrowRight, Star, ShieldCheck, Truck, CheckCircle } from 'lucide-react';

export const Home = () => {
  const { products, loading } = useProducts();
  const featuredProducts = products.slice(0, 4);
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubscribing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubscribing(false);
    setIsSubscribed(true);
    setEmail('');
  };

  if (loading) {
    return <div className="flex h-screen items-center justify-center">Loading...</div>;
  }

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative bg-gray-900 px-6 py-24 sm:py-32 lg:px-8">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80"
            alt="Background"
            className="h-full w-full object-cover object-center opacity-20"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Elevate Your Lifestyle with <span className="text-indigo-500">KorexPrime</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-300">
            Discover premium electronics, fashion, and accessories designed for the modern world. Quality you can trust, style you can flaunt.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link to="/shop">
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-500 text-white border-transparent">
                Shop Now <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/about" className="text-sm font-semibold leading-6 text-white hover:text-indigo-400">
              Learn more <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-2xl">
            <div className="mb-4 rounded-full bg-indigo-100 p-3 text-indigo-600">
              <Star className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Premium Quality</h3>
            <p className="mt-2 text-sm text-gray-500">Hand-picked products that meet our high standards.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-2xl">
            <div className="mb-4 rounded-full bg-indigo-100 p-3 text-indigo-600">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Secure Payments</h3>
            <p className="mt-2 text-sm text-gray-500">Your transactions are safe with our encrypted checkout.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-2xl">
            <div className="mb-4 rounded-full bg-indigo-100 p-3 text-indigo-600">
              <Truck className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Fast Shipping</h3>
            <p className="mt-2 text-sm text-gray-500">Get your orders delivered quickly and reliably.</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">Featured Products</h2>
          <Link to="/shop" className="text-sm font-semibold text-indigo-600 hover:text-indigo-500">
            View all products <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative isolate overflow-hidden bg-gray-900 px-6 py-24 shadow-2xl sm:rounded-3xl sm:px-24 xl:py-32">
          <h2 className="mx-auto max-w-2xl text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Stay Updated
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-lg leading-8 text-gray-300">
            Subscribe to our newsletter for exclusive deals and new arrivals.
          </p>
          {isSubscribed ? (
            <div className="mx-auto mt-10 flex max-w-md flex-col items-center justify-center text-center">
              <CheckCircle className="h-12 w-12 text-green-500 mb-4" />
              <h3 className="text-xl font-bold text-white">Thanks for subscribing!</h3>
              <p className="text-gray-300">You'll hear from us soon.</p>
              <Button 
                variant="ghost" 
                className="mt-4 text-indigo-400 hover:text-indigo-300 hover:bg-white/5"
                onClick={() => setIsSubscribed(false)}
              >
                Subscribe another email
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="mx-auto mt-10 flex max-w-md gap-x-4">
              <label htmlFor="email-address" className="sr-only">
                Email address
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="min-w-0 flex-auto rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
                placeholder="Enter your email"
                disabled={isSubscribing}
              />
              <Button 
                type="submit" 
                className="bg-indigo-500 hover:bg-indigo-400 text-white border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isSubscribing}
              >
                {isSubscribing ? 'Subscribing...' : 'Subscribe'}
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
