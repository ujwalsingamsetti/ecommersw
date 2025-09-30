import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import productService from '../services/productService';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { isAuthenticated, user } = useSelector(state => state.auth);
  const { totalQuantity } = useSelector(state => state.cart);
  const { items: wishlistItems } = useSelector(state => state.wishlist);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsSearchOpen(false);
    }
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-navy text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <span>📞 +1 (555) 123-4567</span>
            <span>✉️ support@ujwalecommerce.com</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/track-order" className="hover:text-soft-blue">Track Order</Link>
            <Link to="/help" className="hover:text-soft-blue">Help</Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-soft-blue rounded-full flex items-center justify-center">
              <span className="text-navy font-bold text-xl">U</span>
            </div>
            <span className="text-2xl font-bold text-navy">UjwalStore</span>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <form onSubmit={handleSearch} className="relative w-full flex">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-soft-blue"
              />
              <button type="submit" className="bg-soft-blue text-navy px-6 py-3 rounded-r-lg hover:bg-opacity-90 transition-colors flex items-center justify-center">
                🔍
              </button>
            </form>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            {/* Mobile Search Toggle */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              🔍
            </button>

            {/* Wishlist */}
            <Link to="/wishlist" className="relative p-2 hover:text-soft-blue">
              ❤️
              {wishlistItems?.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative p-2 hover:text-soft-blue">
              🛒
              {totalQuantity > 0 && (
                <span className="absolute -top-1 -right-1 bg-soft-blue text-navy text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                  {totalQuantity}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {isAuthenticated ? (
              <div className="relative">
                <button 
                  className="flex items-center space-x-2 p-2 hover:text-soft-blue"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                    {user?.avatar ? (
                      <img src={user.avatar.url} alt="Avatar" className="w-full h-full rounded-full" />
                    ) : (
                      <span className="text-sm font-semibold">{user?.name?.charAt(0)}</span>
                    )}
                  </div>
                  <span className="hidden md:block">{user?.name}</span>
                </button>

                {isMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                    <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      My Profile
                    </Link>
                    <Link to="/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      My Orders
                    </Link>
                    <Link to="/addresses" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      Addresses
                    </Link>
                    {user?.role === 'admin' && (
                      <Link to="/admin" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        Admin Dashboard
                      </Link>
                    )}
                    <hr className="my-1" />
                    <button 
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login" className="text-navy hover:text-soft-blue">Login</Link>
                <span>/</span>
                <Link to="/register" className="text-navy hover:text-soft-blue">Register</Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        {isSearchOpen && (
          <div className="md:hidden mt-4">
            <form onSubmit={handleSearch} className="flex">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-soft-blue"
              />
              <button type="submit" className="bg-soft-blue text-navy px-6 py-3 rounded-r-lg flex items-center justify-center">
                🔍
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="bg-light-gray border-t">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-3">
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/categories" className="text-navy hover:text-soft-blue font-medium">
                All Categories
              </Link>
              <Link to="/products" className="text-navy hover:text-soft-blue">Products</Link>
              <Link to="/deals" className="text-navy hover:text-soft-blue">Deals</Link>
              <Link to="/new-arrivals" className="text-navy hover:text-soft-blue">New Arrivals</Link>
              <Link to="/brands" className="text-navy hover:text-soft-blue">Brands</Link>
              <Link to="/contact" className="text-navy hover:text-soft-blue">Contact</Link>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Free shipping on orders over ₹500</span>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;