import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Orders = () => {
  const { user } = useSelector(state => state.auth);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock orders data - replace with actual API call
  useEffect(() => {
    const mockOrders = [
      {
        _id: '1',
        orderNumber: 'ORD-2024-001',
        createdAt: '2024-01-15T10:30:00Z',
        status: 'delivered',
        totalAmount: 45999,
        items: [
          {
            product: {
              _id: '1',
              name: 'iPhone 15 Pro',
              images: [{ url: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500' }]
            },
            quantity: 1,
            price: 134900
          }
        ],
        shippingAddress: {
          fullName: 'John Doe',
          address: '123 Main Street',
          city: 'Mumbai',
          postalCode: '400001'
        }
      },
      {
        _id: '2',
        orderNumber: 'ORD-2024-002',
        createdAt: '2024-01-20T14:15:00Z',
        status: 'shipped',
        totalAmount: 12995,
        items: [
          {
            product: {
              _id: '2',
              name: 'Nike Air Max 270',
              images: [{ url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500' }]
            },
            quantity: 1,
            price: 12995
          }
        ],
        shippingAddress: {
          fullName: 'John Doe',
          address: '123 Main Street',
          city: 'Mumbai',
          postalCode: '400001'
        }
      },
      {
        _id: '3',
        orderNumber: 'ORD-2024-003',
        createdAt: '2024-01-25T09:45:00Z',
        status: 'processing',
        totalAmount: 4999,
        items: [
          {
            product: {
              _id: '3',
              name: 'Levi\'s 501 Jeans',
              images: [{ url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500' }]
            },
            quantity: 1,
            price: 4999
          }
        ],
        shippingAddress: {
          fullName: 'John Doe',
          address: '123 Main Street',
          city: 'Mumbai',
          postalCode: '400001'
        }
      }
    ];

    setTimeout(() => {
      setOrders(mockOrders);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'text-green-600 bg-green-100';
      case 'shipped': return 'text-blue-600 bg-blue-100';
      case 'processing': return 'text-yellow-600 bg-yellow-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered': return '✅';
      case 'shipped': return '🚚';
      case 'processing': return '⏳';
      case 'cancelled': return '❌';
      default: return '📦';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <div className="text-6xl mb-4">📦</div>
          <h2 className="text-2xl font-bold text-navy mb-4">No orders yet</h2>
          <p className="text-gray-600 mb-8">Start shopping to see your orders here!</p>
          <Link to="/products" className="btn-primary">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-navy mb-8">My Orders</h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order._id} className="card">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-navy">
                  Order #{order.orderNumber}
                </h3>
                <p className="text-gray-600">
                  Placed on {new Date(order.createdAt).toLocaleDateString('en-IN')}
                </p>
              </div>
              
              <div className="flex items-center space-x-4 mt-4 lg:mt-0">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                  {getStatusIcon(order.status)} {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
                <Link
                  to={`/track-order/${order.orderNumber}`}
                  className="text-soft-blue hover:underline"
                >
                  Track Order
                </Link>
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="space-y-3">
                {order.items.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <img
                      src={item.product.images?.[0]?.url || '/placeholder.jpg'}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-navy">{item.product.name}</h4>
                      <p className="text-gray-600">Quantity: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">₹{item.price.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t mt-4 pt-4 flex justify-between items-center">
                <div>
                  <p className="text-gray-600">
                    Delivered to: {order.shippingAddress.fullName}
                  </p>
                  <p className="text-gray-600">
                    {order.shippingAddress.address}, {order.shippingAddress.city} - {order.shippingAddress.postalCode}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-navy">
                    Total: ₹{order.totalAmount.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>

              <div className="flex space-x-4 mt-4">
                <Link
                  to={`/orders/${order._id}`}
                  className="btn-outline"
                >
                  View Details
                </Link>
                {order.status === 'delivered' && (
                  <button className="btn-primary">
                    Write Review
                  </button>
                )}
                {order.status === 'processing' && (
                  <button className="text-red-600 hover:text-red-800">
                    Cancel Order
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;