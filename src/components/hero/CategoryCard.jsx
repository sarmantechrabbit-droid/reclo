const CategoryCard = ({ image, title, type }) => {
  return (
    <div className="w-full h-full">
      
      {/* IMAGE WRAPPER (HEIGHT CONTROLLER) */}
<div
  className={`
    relative w-full overflow-hidden
    ${type === "large"
      ? "h-[420px] md:h-[600px] lg:h-[795px]"
      : "h-[260px] md:h-[300px] lg:h-[348px]"
    }
  `}
>
  <img
    src={image}
    alt={title}
    className="
      absolute inset-0 w-full h-full
      object-cover
      object-[50%_12%]
      grayscale contrast-125 brightness-95
    "
  />
</div>


      {/* TEXT */}
      <div className="mt-4">
        <h3 className="font-serif text-[18px] text-black">
          {title}
        </h3>

        <a
          href="#"
          className="inline-flex items-center gap-2 mt-1 text-sm text-black"
        >
          Explore <span>→</span>
        </a>
      </div>
    </div>
  );
};

export default CategoryCard;
