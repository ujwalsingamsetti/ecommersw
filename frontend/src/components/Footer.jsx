import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-navy text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">UjwalStore</h3>
            <p className="text-gray-300 mb-4">
              Your trusted e-commerce platform for quality products at great prices.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/products" className="text-gray-300 hover:text-soft-blue">Products</Link></li>
              <li><Link to="/categories" className="text-gray-300 hover:text-soft-blue">Categories</Link></li>
              <li><Link to="/deals" className="text-gray-300 hover:text-soft-blue">Deals</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <li><Link to="/contact" className="text-gray-300 hover:text-soft-blue">Contact Us</Link></li>
              <li><Link to="/help" className="text-gray-300 hover:text-soft-blue">Help Center</Link></li>
              <li><Link to="/returns" className="text-gray-300 hover:text-soft-blue">Returns</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-soft-blue">📘</a>
              <a href="#" className="text-gray-300 hover:text-soft-blue">📷</a>
              <a href="#" className="text-gray-300 hover:text-soft-blue">🐦</a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2024 UjwalStore. All rights reserved. Built with ❤️ by Ujwal Singamsetti
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;