import React from 'react';
import { Link } from 'react-router-dom';

const CategoryCard = ({ category }) => {
  return (
    <Link
      to={`/categories/${category.slug}`}
      className="block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
    >
      <div className="aspect-square bg-light-gray flex items-center justify-center">
        {category.image ? (
          <img
            src={category.image.url}
            alt={category.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-4xl">📦</span>
        )}
      </div>
      <div className="p-4 text-center">
        <h3 className="font-semibold text-navy">{category.name}</h3>
      </div>
    </Link>
  );
};

export default CategoryCard;