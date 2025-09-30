import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import productService from '../services/productService';

const Brands = () => {
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBrands();
  }, []);

  useEffect(() => {
    if (selectedBrand) {
      fetchBrandProducts();
    }
  }, [selectedBrand]);

  const fetchBrands = async () => {
    try {
      setLoading(true);
      const response = await productService.getProducts();
      const allProducts = response.data.products || [];
      
      // Extract unique brands
      const uniqueBrands = [...new Set(allProducts.map(product => product.brand))];
      setBrands(uniqueBrands.sort());
      
      if (uniqueBrands.length > 0) {
        setSelectedBrand(uniqueBrands[0]);
      }
    } catch (error) {
      console.error('Error fetching brands:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchBrandProducts = async () => {
    try {
      const response = await productService.getProducts({ brand: selectedBrand });
      setProducts(response.data.products || []);
    } catch (error) {
      console.error('Error fetching brand products:', error);
      setProducts([]);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-navy mb-4">🏷️ Shop by Brands</h1>
        <p className="text-gray-600 text-lg">Explore products from your favorite brands</p>
      </div>

      {brands.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🏪</div>
          <h3 className="text-xl font-semibold text-navy mb-2">No brands available</h3>
          <p className="text-gray-600">Check back later for brand collections!</p>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Brand Sidebar */}
          <div className="lg:w-1/4">
            <div className="card">
              <h3 className="text-lg font-semibold text-navy mb-4">Select Brand</h3>
              <div className="space-y-2">
                {brands.map(brand => (
                  <button
                    key={brand}
                    onClick={() => setSelectedBrand(brand)}
                    className={`w-full text-left px-4 py-2 rounded transition-colors ${
                      selectedBrand === brand
                        ? 'bg-soft-blue text-navy font-semibold'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:w-3/4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-navy">{selectedBrand} Products</h2>
              <p className="text-gray-600">{products.length} products found</p>
            </div>

            {products.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">📦</div>
                <h3 className="text-xl font-semibold text-navy mb-2">No products found</h3>
                <p className="text-gray-600">This brand doesn't have any products yet</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map(product => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Brands;