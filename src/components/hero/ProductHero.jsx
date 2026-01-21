import { Heart, Share2, Check } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { products } from "../hero/LuxuryShop";
import { useState, useEffect } from "react";

// ScrollToTop function
export const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const ProductHero = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();

  const product = products.find((item) => item.id.toString() === id);

  const [selectedSize, setSelectedSize] = useState("S");
  const [liked, setLiked] = useState(false);
  const [mainImage, setMainImage] = useState("");

  useEffect(() => {
    if (product) setMainImage(product.image);
  }, [product]);

  if (!product) {
    return <div className="text-center mt-20">Product not found</div>;
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-16">
      {/* Breadcrumb */}
      <div className="text-xs text-gray-500 mb-4 lg:mb-6">
        Home / Women / {product.brand} / {product.name}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12">
        {/* LEFT */}
        <div>
          <div className="bg-[#F5F5F5] aspect-square mb-3 lg:mb-4">
            <img
              src={mainImage}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex gap-2 lg:gap-3">
            {(product.images || [product.image]).map((img, i) => (
              <div
                key={i}
                onClick={() => setMainImage(img)}
                className="w-16 h-16 lg:w-20 lg:h-20 bg-[#F5F5F5] cursor-pointer overflow-hidden border hover:border-black"
              >
                <img
                  src={img}
                  alt={`Product ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-4 lg:space-y-6">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1 text-xs bg-gray-100 px-2 py-1 rounded">
              <Check size={12} /> Verified by Reclo
            </span>
            <div className="flex gap-4">
              <Share2 size={18} className="cursor-pointer" />
              <Heart
                size={18}
                onClick={() => setLiked(!liked)}
                className={`cursor-pointer ${
                  liked ? "fill-red-500 stroke-red-500" : "stroke-black"
                }`}
              />
            </div>
          </div>

          <div>
            <p className="text-xs text-gray-500">{product.brand}</p>
            <h1 className="text-xl lg:text-2xl font-semibold">{product.name}</h1>
          </div>

          <div className="flex items-center gap-2 lg:gap-3">
            <span className="text-xl lg:text-2xl font-bold">
              ${product.salePrice || product.price}
            </span>
            {product.salePrice && (
              <span className="text-base text-gray-400 line-through">
                ${product.price}
              </span>
            )}
          </div>

          <p className="text-xs text-gray-500">Inclusive of all taxes</p>

          <div>
            <p className="text-xs mb-2">Size : {selectedSize}</p>
            <div className="flex gap-2">
              {["XS", "S", "M", "L", "XL"].map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 border text-sm rounded ${
                    selectedSize === size
                      ? "bg-black text-white border-black"
                      : "border-gray-300 hover:border-black"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Add ScrollToTop on Add to Cart */}
          <button
            onClick={() => {
              scrollToTop();
              navigate("/cart");
            }}
            className="w-full rounded bg-black text-white py-3 text-sm"
          >
            Add to cart
          </button>

          {/* SELLER CARD */}
          <div className="flex items-center justify-between p-3 lg:p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                <span className="text-sm font-semibold">MP</span>
              </div>
              <div>
                <p className="text-sm font-medium">Maison Parisienne</p>
                <p className="text-xs text-gray-500">★ 4.8 (3,642 reviews)</p>
              </div>
            </div>
            <button className="text-sm underline hover:no-underline">Visit</button>
          </div>

          {/* DESCRIPTION + ACCORDIONS */}
          <div className="border-t border-gray-200 mt-4 lg:mt-6">
            <div className="py-3 lg:py-4 border-b border-gray-200">
              <h3 className="text-sm font-medium mb-2">Description</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Originally purchased from Hermès boutique in Paris, this piece
                has been meticulously cared for and stored in climate-controlled
                conditions.
              </p>
            </div>

            <details className="group border-b border-gray-200">
              <summary className="flex justify-between items-center py-3 cursor-pointer">
                <span className="text-sm font-medium">Details</span>
                <span className="group-open:rotate-180">⌄</span>
              </summary>
              <div className="pb-3 text-xs text-gray-600 space-y-2">
                <p>• Brand: {product.brand}</p>
                <p>• Condition: Very Good</p>
                <p>• Material: Leather</p>
              </div>
            </details>

            <details className="group border-b border-gray-200">
              <summary className="flex justify-between items-center py-3 cursor-pointer">
                <span className="text-sm font-medium">Authentication</span>
                <span className="group-open:rotate-180">⌄</span>
              </summary>
              <div className="pb-3 text-xs text-gray-600">
                This item has been professionally authenticated by Reclo's
                luxury experts.
              </div>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductHero;
