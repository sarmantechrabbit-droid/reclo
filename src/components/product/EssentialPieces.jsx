import ProductCard from "./ProductCard";
import { products } from "../../data/products";

const EssentialPieces = () => {
  return (
    <section className="px-6 md:px-10 lg:px-16 py-12 px-0 lg:px-[100px]">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-serif text-[28px] md:text-[32px] text-black">
          Essential Pieces
        </h2>

        <button className="text-[14px] text-[#737373] hover:text-black transition">
          View All
        </button>
      </div>

      {/* Grid */}
      <div
        className="
          grid
          grid-cols-2
          gap-x-4 gap-y-10
          md:grid-cols-3
          lg:grid-cols-4
        "
      >
        {products.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>

    </section>
  );
};

export default EssentialPieces;
