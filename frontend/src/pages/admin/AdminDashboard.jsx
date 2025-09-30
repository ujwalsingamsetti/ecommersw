import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import AdminProducts from './AdminProducts';
import AdminCategories from './AdminCategories';
import AdminOrders from './AdminOrders';
import AdminUsers from './AdminUsers';
import AdminAnalytics from './AdminAnalytics';

const AdminDashboard = () => {
  const location = useLocation();
  const [stats, setStats] = useState({
    totalProducts: 113,
    totalOrders: 45,
    totalRevenue: 2450000,
    totalUsers: 1250
  });

  const menuItems = [
    { path: '/admin', label: 'Dashboard', icon: '📊' },
    { path: '/admin/products', label: 'Products', icon: '📦' },
    { path: '/admin/categories', label: 'Categories', icon: '📋' },
    { path: '/admin/orders', label: 'Orders', icon: '🛒' },
    { path: '/admin/users', label: 'Users', icon: '👥' },
    { path: '/admin/analytics', label: 'Analytics', icon: '📈' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-navy text-white min-h-screen">
          <div className="p-6">
            <h2 className="text-2xl font-bold">Admin Panel</h2>
            <p className="text-soft-blue">UjwalStore</p>
          </div>
          
          <nav className="mt-8">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-6 py-3 hover:bg-soft-blue hover:text-navy transition-colors ${
                  location.pathname === item.path ? 'bg-soft-blue text-navy' : ''
                }`}
              >
                <span className="mr-3">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <Routes>
            <Route path="/" element={
              <div>
                <h1 className="text-3xl font-bold text-navy mb-8">Dashboard Overview</h1>
                
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  <div className="bg-white p-6 rounded-lg shadow">
                    <div className="flex items-center">
                      <div className="p-3 bg-blue-100 rounded-full">
                        <span className="text-2xl">📦</span>
                      </div>
                      <div className="ml-4">
                        <p className="text-gray-600">Total Products</p>
                        <p className="text-2xl font-bold">{stats.totalProducts}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-lg shadow">
                    <div className="flex items-center">
                      <div className="p-3 bg-green-100 rounded-full">
                        <span className="text-2xl">🛒</span>
                      </div>
                      <div className="ml-4">
                        <p className="text-gray-600">Total Orders</p>
                        <p className="text-2xl font-bold">{stats.totalOrders}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-lg shadow">
                    <div className="flex items-center">
                      <div className="p-3 bg-yellow-100 rounded-full">
                        <span className="text-2xl">💰</span>
                      </div>
                      <div className="ml-4">
                        <p className="text-gray-600">Total Revenue</p>
                        <p className="text-2xl font-bold">₹{stats.totalRevenue.toLocaleString('en-IN')}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-lg shadow">
                    <div className="flex items-center">
                      <div className="p-3 bg-purple-100 rounded-full">
                        <span className="text-2xl">👥</span>
                      </div>
                      <div className="ml-4">
                        <p className="text-gray-600">Total Users</p>
                        <p className="text-2xl font-bold">{stats.totalUsers}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-xl font-semibold mb-4">Recent Orders</h3>
                    <div className="space-y-3">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                          <div>
                            <p className="font-medium">Order #ORD-2024-{String(i).padStart(3, '0')}</p>
                            <p className="text-sm text-gray-600">Customer {i}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">₹{(Math.random() * 50000 + 5000).toFixed(0)}</p>
                            <p className="text-sm text-green-600">Completed</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-xl font-semibold mb-4">Top Products</h3>
                    <div className="space-y-3">
                      {['iPhone 15 Pro', 'MacBook Air M2', 'Nike Air Max', 'Samsung Galaxy', 'Sony Headphones'].map((product, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                          <div>
                            <p className="font-medium">{product}</p>
                            <p className="text-sm text-gray-600">{Math.floor(Math.random() * 50 + 10)} sold</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">₹{(Math.random() * 100000 + 10000).toFixed(0)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            } />
            <Route path="/products" element={<AdminProducts />} />
            <Route path="/categories" element={<AdminCategories />} />
            <Route path="/orders" element={<AdminOrders />} />
            <Route path="/users" element={<AdminUsers />} />
            <Route path="/analytics" element={<AdminAnalytics />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;