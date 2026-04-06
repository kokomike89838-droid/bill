
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Button } from './ui/Button';

export const Navbar = () => {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path: string) => {
    return location.pathname === path ? 'text-indigo-600 font-bold' : 'text-gray-700 hover:text-black';
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-2xl font-bold tracking-tighter">
            Korex<span className="text-indigo-600">Prime</span>
          </Link>
          <div className="hidden md:flex md:gap-6">
            <Link to="/" className={`text-sm font-medium ${isActive('/')}`}>
              Home
            </Link>
            <Link to="/shop" className={`text-sm font-medium ${isActive('/shop')}`}>
              Shop
            </Link>
            <Link to="/about" className={`text-sm font-medium ${isActive('/about')}`}>
              About
            </Link>
            <Link to="/contact" className={`text-sm font-medium ${isActive('/contact')}`}>
              Contact
            </Link>
            {user ? (
              <Link to="/seller/dashboard" className={`text-sm font-medium ${isActive('/seller/dashboard')}`}>
                My Products
              </Link>
            ) : (
              <Link to="/sell/register" className={`text-sm font-medium ${isActive('/sell/register')}`}>
                Sell on KorexPrime
              </Link>
            )}
            {user?.role === 'admin' && (
              <Link to="/admin/dashboard" className={`text-sm font-medium ${isActive('/admin/dashboard')}`}>
                Admin
              </Link>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex md:items-center md:gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <Link to="/profile" className={`text-sm font-medium ${isActive('/profile')}`}>
                  Hi, {user.name}
                </Link>
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            ) : (
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
            )}
          </div>

          <Link to="/cart" className="relative p-2 text-gray-700 hover:text-black">
            <ShoppingCart className="h-6 w-6" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            className="md:hidden p-2 text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-gray-200 bg-white md:hidden">
          <div className="space-y-1 px-4 py-4">
            <Link
              to="/"
              className={`block rounded-md px-3 py-2 text-base font-medium ${isActive('/')}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/shop"
              className={`block rounded-md px-3 py-2 text-base font-medium ${isActive('/shop')}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Shop
            </Link>
            <Link
              to="/about"
              className={`block rounded-md px-3 py-2 text-base font-medium ${isActive('/about')}`}
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/contact"
              className={`block rounded-md px-3 py-2 text-base font-medium ${isActive('/contact')}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
            {user ? (
              <Link
                to="/seller/dashboard"
                className={`block rounded-md px-3 py-2 text-base font-medium ${isActive('/seller/dashboard')}`}
                onClick={() => setIsMenuOpen(false)}
              >
                My Products
              </Link>
            ) : (
              <Link
                to="/sell/register"
                className={`block rounded-md px-3 py-2 text-base font-medium ${isActive('/sell/register')}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Sell on KorexPrime
              </Link>
            )}
            {user?.role === 'admin' && (
              <Link
                to="/admin/dashboard"
                className={`block rounded-md px-3 py-2 text-base font-medium ${isActive('/admin/dashboard')}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Admin Dashboard
              </Link>
            )}
            <div className="mt-4 border-t border-gray-200 pt-4">
              {user ? (
                <>
                  <Link 
                    to="/profile" 
                    className={`block px-3 py-2 text-base font-medium ${isActive('/profile')}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Profile ({user.name})
                  </Link>
                  <Button
                    variant="outline"
                    className="mt-2 w-full justify-start"
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full">Login</Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
