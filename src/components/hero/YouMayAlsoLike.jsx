import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import chanel from "../../assets/images/products/bag.png";
import gucci from "../../assets/images/products/cap.png";
import ysl from "../../assets/images/products/bag1.png";
import dior from "../../assets/images/products/bag2.png";

const YouMayAlsoLike = () => {
  const [favorites, setFavorites] = useState({});

  const products = [
    {
      id: 1,
      brand: 'CHANEL',
      name: 'The Classic Chanel Flap in Black Lambskin',
      price: 7125,
      originalPrice: null,
      discount: '-25%',
      condition: 'LIKE NEW',
      image: chanel,
    },
    {
      id: 2,
      brand: 'GUCCI',
      name: 'Gucci Heritage Fedora in Wool Felt',
      price: 750,
      originalPrice: null,
      discount: null,
      condition: 'VERY GOOD',
      image: gucci,
    },
    {
      id: 3,
      brand: 'SAINT LAURENT',
      name: 'Sac de Jour in Structured Leather',
      price: 2900,
      originalPrice: null,
      discount: null,
      condition: 'LIKE NEW',
      image: ysl
    },
    {
      id: 4,
      brand: 'DIOR',
      name: 'Lady Dior Medium in Matte Cannage Leather',
      price: 4176,
      originalPrice: 5800,
      discount: '-28%',
      condition: 'LIKE NEW',
      image:dior
    }
  ];

  const toggleFavorite = (id) => {
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-black">You May Also Like</h2>
          <button className="text-sm text-gray-600 hover:text-black transition-colors">
            View All
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              {/* Image Container */}
              <div className="relative bg-[#e8e4dd] mb-3 aspect-square overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                
                {/* Heart Icon */}
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(product.id);
                  }}
                  className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm"
                >
                  <Heart 
                    size={18} 
                    className={favorites[product.id] ? "fill-black stroke-black" : "stroke-black"}
                    strokeWidth={1.5}
                  />
                </button>
              </div>

              {/* Product Info */}
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1 font-medium">
                  {product.brand}
                </p>
                
                <h3 className="text-sm font-normal text-black mb-2 line-clamp-2 leading-tight">
                  {product.name}
                </h3>

                {/* Price and Discount */}
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg font-semibold text-black">
                    ${product.price.toLocaleString()}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through">
                      ${product.originalPrice.toLocaleString()}
                    </span>
                  )}
                  {product.discount && (
                    <span className="bg-black text-white text-xs px-2 py-0.5 font-medium">
                      {product.discount}
                    </span>
                  )}
                </div>

                {/* Condition */}
                <p className="text-xs text-gray-500 uppercase tracking-wide">
                  {product.condition}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default YouMayAlsoLike;