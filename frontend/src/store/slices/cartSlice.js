import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  totalQuantity: 0,
  totalAmount: 0,
  shippingCost: 0,
  tax: 0,
  discount: 0,
  couponCode: null
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, quantity = 1, variant } = action.payload;
      const existingItem = state.items.find(
        item => item.product._id === product._id && 
        JSON.stringify(item.variant) === JSON.stringify(variant)
      );

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.items.push({
          product,
          quantity,
          variant,
          price: variant?.price || product.price
        });
      }
      
      cartSlice.caseReducers.calculateTotals(state);
    },
    
    removeFromCart: (state, action) => {
      const { productId, variant } = action.payload;
      state.items = state.items.filter(
        item => !(item.product._id === productId && 
        JSON.stringify(item.variant) === JSON.stringify(variant))
      );
      cartSlice.caseReducers.calculateTotals(state);
    },
    
    updateQuantity: (state, action) => {
      const { productId, variant, quantity } = action.payload;
      const item = state.items.find(
        item => item.product._id === productId && 
        JSON.stringify(item.variant) === JSON.stringify(variant)
      );
      
      if (item) {
        item.quantity = Math.max(0, quantity);
        if (item.quantity === 0) {
          state.items = state.items.filter(i => i !== item);
        }
      }
      
      cartSlice.caseReducers.calculateTotals(state);
    },
    
    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
      state.couponCode = null;
      state.discount = 0;
    },
    
    applyCoupon: (state, action) => {
      const { code, discount, type } = action.payload;
      state.couponCode = code;
      
      if (type === 'percentage') {
        state.discount = (state.totalAmount * discount) / 100;
      } else {
        state.discount = discount;
      }
      
      cartSlice.caseReducers.calculateTotals(state);
    },
    
    removeCoupon: (state) => {
      state.couponCode = null;
      state.discount = 0;
      cartSlice.caseReducers.calculateTotals(state);
    },
    
    setShipping: (state, action) => {
      state.shippingCost = action.payload;
      cartSlice.caseReducers.calculateTotals(state);
    },
    
    calculateTotals: (state) => {
      state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0);
      
      const subtotal = state.items.reduce(
        (total, item) => total + (item.price * item.quantity), 0
      );
      
      state.tax = subtotal * 0.08; // 8% tax
      state.totalAmount = subtotal + state.shippingCost + state.tax - state.discount;
    }
  }
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  applyCoupon,
  removeCoupon,
  setShipping,
  calculateTotals
} = cartSlice.actions;

export default cartSlice.reducer;