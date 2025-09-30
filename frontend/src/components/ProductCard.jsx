import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/slices/cartSlice';
import { addToWishlist } from '../store/slices/wishlistSlice';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch(addToCart({
      product,
      quantity: 1,
      price: product.price
    }));
    toast.success('Added to cart!');
  };

  const handleAddToWishlist = (e) => {
    e.preventDefault();
    dispatch(addToWishlist(product));
    toast.success('Added to wishlist!');
  };

  const discountPercentage = product.comparePrice 
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;

  return (
    <div className="card group hover:shadow-lg transition-shadow">
      <Link to={`/products/${product._id}`}>
        <div className="relative overflow-hidden rounded-t-lg">
          <img
            src={product.images?.[0]?.url || '/placeholder.jpg'}
            alt={product.name}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col space-y-1">
            {product.isFeatured && (
              <span className="badge bg-soft-blue text-navy">Featured</span>
            )}
            {discountPercentage > 0 && (
              <span className="badge bg-red-500 text-white">-{discountPercentage}%</span>
            )}
            {product.stock === 0 && (
              <span className="badge bg-gray-500 text-white">Out of Stock</span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={handleAddToWishlist}
            className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            ❤️
          </button>
        </div>
      </Link>

      <div className="p-4">
        <Link to={`/products/${product._id}`}>
          <div className="mb-2">
            <p className="text-sm text-gray-500">{product.brand}</p>
            <h3 className="font-semibold text-navy hover:text-soft-blue transition-colors line-clamp-2">
              {product.name}
            </h3>
          </div>

          {/* Rating */}
          {product.ratings?.average > 0 && (
            <div className="flex items-center mb-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>
                    {i < Math.floor(product.ratings.average) ? '★' : '☆'}
                  </span>
                ))}
              </div>
              <span className="text-sm text-gray-500 ml-1">
                ({product.ratings.count})
              </span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-lg font-bold text-navy">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.comparePrice && (
              <span className="text-sm text-gray-500 line-through">
                ₹{product.comparePrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
        </Link>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
            product.stock === 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-navy text-white hover:bg-opacity-90'
          }`}
        >
          {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;