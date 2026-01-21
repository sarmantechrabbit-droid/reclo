import CategoryCard from "./CategoryCard";
import womenswear from "../../assets/images/products/image Placeholder1.png";
import menswear from "../../assets/images/products/Image Placeholder3.png";
import kidswear from "../../assets/images/products/Image Placeholder.png";

const CategoryGrid = () => {
  return (
    <section className="px-6 md:px-12 lg:px-20 py-16 px-0 lg:px-[100px]">
      
      <div
        className="
          flex flex-col
          lg:flex-row
          gap-6
          items-stretch
        "
      >
        {/* LEFT — Womenswear (AUTO WIDTH, FULL HEIGHT) */}
        <div className="flex-1 min-h-[375px]">
          <CategoryCard
            image={womenswear}
            title="Womenswear"
            type="large"
          />
        </div>

        {/* RIGHT — FIXED WIDTH ON DESKTOP */}
        <div
          className="
            flex flex-col gap-6
            w-full
            lg:w-[628px]
            min-h-[722px]
          "
        >
          <CategoryCard
            image={menswear}
            title="Menswear"
            type="right"
          />
          <CategoryCard
            image={kidswear}
            title="Kidswear"
            type="right"
          />
        </div>

      </div>
    </section>
  );
};

export default CategoryGrid;
