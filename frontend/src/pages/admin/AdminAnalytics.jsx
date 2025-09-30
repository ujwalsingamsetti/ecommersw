import React, { useState, useEffect } from 'react';

const AdminAnalytics = () => {
  const [analytics, setAnalytics] = useState({
    salesData: [
      { month: 'Jan', sales: 450000, orders: 45 },
      { month: 'Feb', sales: 520000, orders: 52 },
      { month: 'Mar', sales: 380000, orders: 38 },
      { month: 'Apr', sales: 620000, orders: 62 },
      { month: 'May', sales: 750000, orders: 75 },
      { month: 'Jun', sales: 680000, orders: 68 }
    ],
    topProducts: [
      { name: 'iPhone 15 Pro', sales: 25, revenue: 3372500 },
      { name: 'MacBook Air M2', sales: 18, revenue: 2068200 },
      { name: 'Samsung Galaxy S24', sales: 22, revenue: 2749978 },
      { name: 'Nike Air Max 270', sales: 45, revenue: 584775 },
      { name: 'Sony WH-1000XM5', sales: 35, revenue: 1049650 }
    ],
    categoryStats: [
      { name: 'Electronics', products: 50, sales: 8500000, percentage: 65 },
      { name: 'Clothing', products: 40, sales: 3200000, percentage: 25 },
      { name: 'Books', products: 23, sales: 1300000, percentage: 10 }
    ]
  });

  return (
    <div>
      <h1 className="text-3xl font-bold text-navy mb-8">Sales Analytics</h1>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Total Revenue</h3>
          <p className="text-3xl font-bold text-green-600">₹24,50,000</p>
          <p className="text-sm text-green-500">+12% from last month</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Total Orders</h3>
          <p className="text-3xl font-bold text-blue-600">340</p>
          <p className="text-sm text-blue-500">+8% from last month</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Avg Order Value</h3>
          <p className="text-3xl font-bold text-purple-600">₹7,206</p>
          <p className="text-sm text-purple-500">+3% from last month</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Conversion Rate</h3>
          <p className="text-3xl font-bold text-orange-600">3.2%</p>
          <p className="text-sm text-orange-500">+0.5% from last month</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Sales Chart */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold mb-4">Monthly Sales</h3>
          <div className="space-y-4">
            {analytics.salesData.map((data, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <span className="w-12 text-sm font-medium">{data.month}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-4 relative">
                    <div 
                      className="bg-soft-blue h-4 rounded-full"
                      style={{ width: `${(data.sales / 750000) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">₹{data.sales.toLocaleString('en-IN')}</p>
                  <p className="text-sm text-gray-500">{data.orders} orders</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold mb-4">Top Selling Products</h3>
          <div className="space-y-4">
            {analytics.topProducts.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <div>
                  <p className="font-medium">{product.name}</p>
                  <p className="text-sm text-gray-600">{product.sales} units sold</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">₹{product.revenue.toLocaleString('en-IN')}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Category Performance */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-xl font-semibold mb-4">Category Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {analytics.categoryStats.map((category, index) => (
            <div key={index} className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#e5e7eb"
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#51E2F5"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${(category.percentage / 100) * 351.86} 351.86`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold">{category.percentage}%</span>
                </div>
              </div>
              <h4 className="font-semibold text-lg">{category.name}</h4>
              <p className="text-gray-600">{category.products} products</p>
              <p className="font-semibold">₹{category.sales.toLocaleString('en-IN')}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;