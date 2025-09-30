import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const TrackOrder = () => {
  const { orderNumber } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock order tracking data - replace with actual API call
    const mockOrder = {
      orderNumber: orderNumber || 'ORD-2024-002',
      status: 'shipped',
      createdAt: '2024-01-20T14:15:00Z',
      estimatedDelivery: '2024-01-25T18:00:00Z',
      totalAmount: 12995,
      items: [
        {
          product: {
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
      },
      trackingSteps: [
        {
          status: 'Order Placed',
          description: 'Your order has been placed successfully',
          timestamp: '2024-01-20T14:15:00Z',
          completed: true
        },
        {
          status: 'Order Confirmed',
          description: 'Your order has been confirmed and is being prepared',
          timestamp: '2024-01-20T16:30:00Z',
          completed: true
        },
        {
          status: 'Shipped',
          description: 'Your order has been shipped and is on the way',
          timestamp: '2024-01-22T10:00:00Z',
          completed: true
        },
        {
          status: 'Out for Delivery',
          description: 'Your order is out for delivery',
          timestamp: null,
          completed: false
        },
        {
          status: 'Delivered',
          description: 'Your order has been delivered',
          timestamp: null,
          completed: false
        }
      ]
    };

    setTimeout(() => {
      setOrder(mockOrder);
      setLoading(false);
    }, 1000);
  }, [orderNumber]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <div className="text-6xl mb-4">📦</div>
          <h2 className="text-2xl font-bold text-navy mb-4">Order not found</h2>
          <p className="text-gray-600 mb-8">Please check your order number and try again.</p>
          <Link to="/orders" className="btn-primary">
            View All Orders
          </Link>
        </div>
      </div>
    );
  }

  const getStepIcon = (status, completed) => {
    if (completed) {
      return '✅';
    }
    switch (status) {
      case 'Order Placed': return '📝';
      case 'Order Confirmed': return '✔️';
      case 'Shipped': return '📦';
      case 'Out for Delivery': return '🚚';
      case 'Delivered': return '🏠';
      default: return '⏳';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link to="/orders" className="text-soft-blue hover:underline mb-4 inline-block">
            ← Back to Orders
          </Link>
          <h1 className="text-3xl font-bold text-navy">Track Order</h1>
          <p className="text-gray-600">Order #{order.orderNumber}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Tracking */}
          <div className="lg:col-span-2">
            <div className="card">
              <h2 className="text-xl font-semibold text-navy mb-6">Order Status</h2>
              
              <div className="space-y-6">
                {order.trackingSteps.map((step, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                      step.completed ? 'bg-green-100' : 'bg-gray-100'
                    }`}>
                      <span className="text-lg">{getStepIcon(step.status, step.completed)}</span>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className={`font-semibold ${step.completed ? 'text-navy' : 'text-gray-500'}`}>
                        {step.status}
                      </h3>
                      <p className={`text-sm ${step.completed ? 'text-gray-600' : 'text-gray-400'}`}>
                        {step.description}
                      </p>
                      {step.timestamp && (
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(step.timestamp).toLocaleString('en-IN')}
                        </p>
                      )}
                    </div>
                    
                    {index < order.trackingSteps.length - 1 && (
                      <div className={`absolute left-5 mt-10 w-0.5 h-6 ${
                        step.completed ? 'bg-green-300' : 'bg-gray-300'
                      }`} style={{ marginLeft: '1.25rem' }}></div>
                    )}
                  </div>
                ))}
              </div>

              {order.status === 'shipped' && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2">📍 Tracking Information</h3>
                  <p className="text-blue-700">
                    Estimated delivery: {new Date(order.estimatedDelivery).toLocaleDateString('en-IN')}
                  </p>
                  <p className="text-blue-600 text-sm mt-1">
                    Your package is currently in transit and will be delivered soon.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            {/* Order Items */}
            <div className="card">
              <h3 className="text-lg font-semibold text-navy mb-4">Order Items</h3>
              <div className="space-y-3">
                {order.items.map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <img
                      src={item.product.images?.[0]?.url || '/placeholder.jpg'}
                      alt={item.product.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.product.name}</p>
                      <p className="text-gray-500 text-xs">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-sm">₹{item.price.toLocaleString('en-IN')}</p>
                  </div>
                ))}
              </div>
              <div className="border-t mt-4 pt-4">
                <div className="flex justify-between font-bold">
                  <span>Total:</span>
                  <span>₹{order.totalAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="card">
              <h3 className="text-lg font-semibold text-navy mb-4">Shipping Address</h3>
              <div className="text-gray-600">
                <p className="font-medium">{order.shippingAddress.fullName}</p>
                <p>{order.shippingAddress.address}</p>
                <p>{order.shippingAddress.city} - {order.shippingAddress.postalCode}</p>
              </div>
            </div>

            {/* Help */}
            <div className="card">
              <h3 className="text-lg font-semibold text-navy mb-4">Need Help?</h3>
              <div className="space-y-2">
                <Link to="/contact" className="block text-soft-blue hover:underline">
                  Contact Support
                </Link>
                <Link to="/orders" className="block text-soft-blue hover:underline">
                  View All Orders
                </Link>
                <a href="tel:+915551234567" className="block text-soft-blue hover:underline">
                  Call: +91 555 123 4567
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;