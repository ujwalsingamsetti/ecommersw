import React from 'react';

const Newsletter = () => {
  return (
    <section className="bg-navy text-white py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
          Subscribe to our newsletter and get the latest deals and updates delivered to your inbox.
        </p>
        <div className="max-w-md mx-auto flex">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 rounded-l-lg text-gray-900 focus:outline-none"
          />
          <button className="bg-soft-blue text-navy px-6 py-3 rounded-r-lg font-semibold hover:bg-opacity-90">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;