import React, { useState } from "react";
import { ChevronDown, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

import bag from "../../assets/images/products/bag.png";
import bag1 from "../../assets/images/products/bag1.png";
import bag2 from "../../assets/images/products/bag2.png";
import cap from "../../assets/images/products/cap.png";

export const products = [
  { id: 1, brand: "CHANEL", name: "The Classic Chanel Flap in Black Lambskin", price: 7125, salePrice: null, image: bag },
  { id: 2, brand: "GUCCI", name: "Gucci Heritage Fedora in Wool Felt", price: 750, salePrice: null, image: bag1 },
  { id: 3, brand: "SAINT LAURENT", name: "Sac de Jour in Structured Leather", price: 2900, salePrice: null, image: bag2 },
  { id: 4, brand: "DIOR", name: "Lady Dior Medium in Matte Cannage Leather", price: 4476, salePrice: 4028, image: cap },
  { id: 5, brand: "CHANEL", name: "The Classic Chanel Flap in Black Lambskin", price: 7125, salePrice: 6403, image: bag },
  { id: 6, brand: "GUCCI", name: "Gucci Heritage Fedora in Wool Felt", price: 750, salePrice: null, image: bag1 },
  { id: 7, brand: "SAINT LAURENT", name: "Sac de Jour in Structured Leather", price: 2900, salePrice: null, image: bag1 },
  { id: 8, brand: "DIOR", name: "Lady Dior Medium in Matte Cannage Leather", price: 5310, salePrice: 4779, image: bag2 },
  { id: 9, brand: "SAINT LAURENT", name: "Sac de Jour in Structured Leather", price: 2900, salePrice: null, image: cap },
];

// Scroll function
export const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const LuxuryShop = () => {
  const navigate = useNavigate();

  const [favorites, setFavorites] = useState({});
  const [activeCategory, setActiveCategory] = useState("Handbags");
  const [selectedFilters, setSelectedFilters] = useState({
    category: new Set(["Medium"]),
    condition: new Set(["Very Good"]),
    size: new Set(["Medium"]),
    color: new Set(),
  });
  const [priceRange, setPriceRange] = useState(182990);
  const [sidebarOpen, setSidebarOpen] = useState(false);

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

  const getFilterLabelClass = (type, value) => {
    const isSelected = selectedFilters[type].has(value);
    return `${isSelected ? "text-black font-medium" : "text-gray-500 font-normal"} cursor-pointer`;
  };

  const categories = ["All","Mini Bags","Handbags","Tote Bags","Shoulder Bags","Crossbody","Clutches"];
  const appliedFiltersCount =
    selectedFilters.category.size +
    selectedFilters.condition.size +
    selectedFilters.size.size +
    selectedFilters.color.size;

  return (
    <div className="min-h-screen bg-white mt-16">
      {/* TOP TABS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-3 h-10 text-sm overflow-x-auto scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                scrollToTop(); // Scroll to top when changing category
              }}
              className={`flex-shrink-0 font-medium border px-[14px] py-[8px] rounded-md transition-colors duration-200 ${
                activeCategory === category
                  ? "bg-black text-white border-black"
                  : "border-[#E5E5E5] text-black"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-6 border-b border-gray-200 flex-wrap md:flex-nowrap">
          <button
            className="flex items-center gap-2 text-sm md:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <span className="text-xl">☰</span>
            <span>Filter by</span>
            {appliedFiltersCount > 0 && <span>({appliedFiltersCount})</span>}
          </button>

          <div className="text-sm text-gray-600 w-full md:w-auto text-center md:text-left">
            Showing 1 - 24 of {products.length} item(s)
          </div>

          <button className="flex items-center gap-2 text-sm">
            <span>Sort by</span>
            <ChevronDown size={16} />
          </button>
        </div>

        <div className="flex gap-6 relative">
          {/* Sidebar */}
          <aside
            className={`w-64 flex-shrink-0 bg-white border-r border-gray-200 p-4 space-y-6 fixed md:relative md:block top-0 left-0 h-full z-50 overflow-y-auto transition-transform duration-300 ${
              sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
            }`}
          >
            <div className="flex justify-end md:hidden mb-4">
              <button onClick={() => setSidebarOpen(false)} className="text-gray-500 text-lg">
                ✕
              </button>
            </div>

            {/* CATEGORY */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-sm">CATEGORY</h3>
                <button className="text-xs text-gray-500 hover:underline cursor-pointer">Clear</button>
              </div>
              <div className="space-y-2 text-sm">
                {["Mini Bags (4)","Medium (100)","Tote Bags (6)","Shoulder Bags (124)","Crossbody (134)","Clutches (8)"].map((val)=>(
                  <label key={val} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="w-4 h-4"
                      checked={selectedFilters.category.has(val.replace(/\s\(\d+\)/,""))}
                      onChange={()=>handleFilterChange("category",val.replace(/\s\(\d+\)/,""))}
                    />
                    <span className={getFilterLabelClass("category",val.replace(/\s\(\d+\)/,""))}>{val}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* CONDITION */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-sm">CONDITION</h3>
                <button className="text-xs text-gray-500 hover:underline cursor-pointer">Clear</button>
              </div>
              <div className="space-y-2 text-sm">
                {["New","Very Good","Excellent","Good"].map((val)=>(
                  <label key={val} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="condition"
                      className="w-4 h-4"
                      checked={selectedFilters.condition.has(val)}
                      onChange={()=>handleFilterChange("condition",val,true)}
                    />
                    <span className={getFilterLabelClass("condition",val)}>{val}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* SIZE */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-sm">SIZE</h3>
                <button className="text-xs text-gray-500 hover:underline cursor-pointer">Clear</button>
              </div>
              <div className="space-y-2 text-sm">
                {["Small","Medium","Large","Extra Large"].map((val)=>(
                  <label key={val} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="w-4 h-4"
                      checked={selectedFilters.size.has(val)}
                      onChange={()=>handleFilterChange("size",val)}
                    />
                    <span className={getFilterLabelClass("size",val)}>{val}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* COLOR */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-sm">COLOR</h3>
                <button className="text-xs text-gray-500 hover:underline cursor-pointer">Clear</button>
              </div>
              <div className="space-y-2 text-sm">
                {["Black","Brown","Beige","White","Red","Blue"].map((val)=>(
                  <label key={val} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="w-4 h-4"
                      checked={selectedFilters.color.has(val)}
                      onChange={()=>handleFilterChange("color",val)}
                    />
                    <span className={getFilterLabelClass("color",val)}>{val}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* PRICE */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-sm">PRICE</h3>
                <button className="text-xs text-gray-500 hover:underline cursor-pointer" onClick={()=>setPriceRange(182990)}>Clear</button>
              </div>
              <input
                type="range"
                min="15000"
                max="182990"
                step="1000"
                value={priceRange}
                onChange={(e)=>setPriceRange(Number(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none bg-gray-200 cursor-pointer"
                style={{background:`linear-gradient(to right, #000 0%, #000 ${(priceRange/182990)*100}%, #E5E5E5 ${(priceRange/182990)*100}%, #E5E5E5 100%)`}}
              />
              <div className="flex justify-between text-xs mt-1">
                <span>$15000</span>
                <span>${priceRange.toLocaleString()}</span>
              </div>
            </div>
          </aside>

          {/* PRODUCT GRID */}
          <div className="flex-1">
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {products.map(product => (
                <div 
                  key={product.id} 
                  className="group cursor-pointer"
                  onClick={() => {
                    scrollToTop(); // Scroll to top on product click
                    navigate(`/product/${product.id}`);
                  }}
                >
                  <div className="relative bg-gray-100 mb-3 overflow-hidden">
                    <img src={product.image} alt={product.name} className="w-full aspect-square object-cover"/>
                    <button 
                      onClick={(e) => { 
                        e.stopPropagation(); // Prevent navigating when clicking favorite
                        toggleFavorite(product.id);
                      }} 
                      className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors"
                    >
                      <Heart size={16} className={favorites[product.id] ? "fill-red-500 stroke-red-500":"stroke-gray-600"}/>
                    </button>
                    <div className="absolute top-3 left-3 bg-black text-white text-xs px-2 py-1 font-medium">SALE</div>
                  </div>
                  <div className="text-xs text-gray-500 mb-1">{product.brand}</div>
                  <h3 className="text-sm font-medium mb-2 leading-tight">{product.name}</h3>
                  <div className="flex items-center gap-2">
                    {product.salePrice ? (
                      <>
                        <span className="text-sm line-through text-gray-400">${product.price.toLocaleString()}</span>
                        <span className="text-sm font-bold">${product.salePrice.toLocaleString()}</span>
                        <span className="bg-black text-white text-xs px-1.5 py-0.5">-10%</span>
                      </>
                    ) : <span className="text-sm font-bold">${product.price.toLocaleString()}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LuxuryShop;
