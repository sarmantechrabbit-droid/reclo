import { Heart } from "lucide-react";
// import HeartIcon from "../../assets/icons/Heart.png";
import { useState } from "react";

const ProductCard = ({ product }) => {

    const [favorites, setFavorites] = useState({});
      const [selectedFilters, setSelectedFilters] = useState({
        category: new Set(["Medium"]),
        condition: new Set(["Very Good"]),
        size: new Set(["Medium"]),
        color: new Set(),
      });

      const toggleFavorite = (id) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleFilterChange = (type, value, single = false) => {
    setSelectedFilters((prev) => {
      const updated = { ...prev };
      if (single) {
        updated[type] = new Set([value]);
      } else {
        if (updated[type].has(value)) updated[type].delete(value);
        else updated[type].add(value);
      }
      return updated;
    });
  };

  
  return (
    <div className="group cursor-pointer">
      {/* IMAGE WRAPPER */}
      <div className="relative  p-6">
        {/* SALE TAG — top-left */}
        {/* {product.discount && (
          <span className="absolute top-4 left-4 bg-[#1A1A1A] text-white text-[12px] px-3 py-1 uppercase tracking-wide">
            Sale
          </span>
        )} */}

        {/* LIKE ICON — top-right */}
        {/* <button
          type="button"
          className="absolute top-4 right-4 w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm"
        >
          <img src={HeartIcon} alt="Like" className="w-5 h-5 object-contain" />
        </button> */}

        {/* PRODUCT IMAGE (NO BG behind image) */}
        <div className="relative bg-gray-100 mb-3 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full aspect-square object-cover"
          />
          <button
            onClick={() => toggleFavorite(product.id)}
            className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <Heart size={16} className={favorites[product.id] ? "fill-red-500 stroke-red-500":"stroke-gray-600"}/>
          </button>
          <div className="absolute top-3 left-3 bg-black text-white text-xs px-2 py-1 font-medium">
            SALE
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="mt-4">
        <p className="text-[12px] uppercase text-[#737373] mb-1">
          {product.brand}
        </p>

        <h3 className="text-[16px] md:text-[18px] leading-[24px] font-medium text-[#0A0A0A] line-clamp-2 mb-2">
          {product.title}
        </h3>

        <div className="flex items-center gap-3">
          <span className="text-[16px] md:text-[18px] font-semibold">
            {product.price}
          </span>

          {product.discount && (
            <span className="bg-black text-white text-[12px] px-2 py-[2px]">
              {product.discount}
            </span>
          )}
        </div>

        <p className="text-[12px] uppercase text-[#737373] mt-1">
          {product.condition}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
