import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { clearCart } from '../store/slices/cartSlice';
import { createOrder } from '../store/slices/orderSlice';
import toast from 'react-hot-toast';

const Checkout = () => {
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, totalAmount, totalQuantity } = useSelector(state => state.cart);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const orderData = {
        items: items.map(item => ({
          product: item.product._id,
          quantity: item.quantity,
          price: item.price,
          variant: item.variant
        })),
        shippingAddress: {
          fullName: data.fullName,
          address: data.address,
          city: data.city,
          postalCode: data.postalCode,
          country: data.country
        },
        paymentMethod,
        totalAmount
      };

      await dispatch(createOrder(orderData)).unwrap();
      dispatch(clearCart());
      toast.success('Order placed successfully!');
      navigate('/orders');
    } catch (error) {
      toast.error(error || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-navy mb-4">Your cart is empty</h2>
        <p className="text-gray-600 mb-8">Add some products to checkout</p>
        <button
          onClick={() => navigate('/products')}
          className="btn-primary"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-navy mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Checkout Form */}
        <div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Shipping Information */}
            <div className="card">
              <h3 className="text-xl font-semibold text-navy mb-4">Shipping Information</h3>
              
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="form-label">Full Name</label>
                  <input
                    {...register('fullName', { required: 'Full name is required' })}
                    className="form-input"
                    placeholder="Enter your full name"
                  />
                  {errors.fullName && <p className="form-error">{errors.fullName.message}</p>}
                </div>

                <div>
                  <label className="form-label">Address</label>
                  <input
                    {...register('address', { required: 'Address is required' })}
                    className="form-input"
                    placeholder="Enter your address"
                  />
                  {errors.address && <p className="form-error">{errors.address.message}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">City</label>
                    <input
                      {...register('city', { required: 'City is required' })}
                      className="form-input"
                      placeholder="City"
                    />
                    {errors.city && <p className="form-error">{errors.city.message}</p>}
                  </div>

                  <div>
                    <label className="form-label">Postal Code</label>
                    <input
                      {...register('postalCode', { required: 'Postal code is required' })}
                      className="form-input"
                      placeholder="Postal Code"
                    />
                    {errors.postalCode && <p className="form-error">{errors.postalCode.message}</p>}
                  </div>
                </div>

                <div>
                  <label className="form-label">Country</label>
                  <input
                    {...register('country')}
                    className="form-input"
                    value="India"
                    readOnly
                    style={{ backgroundColor: '#f9fafb' }}
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="card">
              <h3 className="text-xl font-semibold text-navy mb-4">Payment Method</h3>
              
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3"
                  />
                  <span>Credit/Debit Card</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="paypal"
                    checked={paymentMethod === 'paypal'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3"
                  />
                  <span>PayPal</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3"
                  />
                  <span>Cash on Delivery</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? 'Processing...' : `Place Order - ₹${totalAmount.toLocaleString('en-IN')}`}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div>
          <div className="card sticky top-4">
            <h3 className="text-xl font-semibold text-navy mb-4">Order Summary</h3>
            
            <div className="space-y-3 mb-4">
              {items.map((item) => (
                <div key={`${item.product._id}-${JSON.stringify(item.variant)}`} className="flex items-center space-x-3">
                  <img
                    src={item.product.images?.[0]?.url || '/placeholder.jpg'}
                    alt={item.product.name}
                    className="w-12 h-12 object-cover rounded"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-sm">{item.product.name}</p>
                    <p className="text-gray-500 text-xs">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>

            <hr className="my-4" />
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Items ({totalQuantity}):</span>
                <span>₹{(totalAmount - 50 - (totalAmount * 0.18)).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span>₹50</span>
              </div>
              <div className="flex justify-between">
                <span>GST (18%):</span>
                <span>₹{(totalAmount * 0.18).toLocaleString('en-IN')}</span>
              </div>
              <hr />
              <div className="flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span>₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;