import chanel from '../../assets/icons/chanel.png'
import celine from '../../assets/icons/celine.png'
import dior from '../../assets/icons/dior.png'
import gucci from '../../assets/icons/gucci.png'


const SearchPanel = ({ onClose }) => {
  return (
    <div className="absolute left-0 right-0 top-full bg-white border-t z-40">

      {/* SEARCH BAR ROW */}
      <div className="border-b">
        <div className="max-w-[1440px] mx-auto flex items-center gap-4 px-8 py-4">

          {/* BACK */}
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center">
            ←
          </button>

          {/* SEARCH */}
          <div className="flex flex-1 items-center bg-[#f6f6f6] rounded-full px-5 py-3 gap-3">
            <span className="text-gray-400 text-sm">🔍</span>
            <input
              autoFocus
              placeholder="Bag"
              className="flex-1 bg-transparent outline-none text-sm"
            />
            <button className="text-gray-400">✕</button>
          </div>

          {/* CAMERA */}
          <button className="w-9 h-9 border rounded flex items-center justify-center">
            📷
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-[1200px] mx-auto px-10 py-10">
        <div className="grid grid-cols-[1fr_1px_1fr] gap-12">

          {/* LEFT COLUMN */}
        {/* LEFT COLUMN */}
<div className="w-[320px]">

  {/* TRENDING SEARCH */}
  <p className="text-[12px] font-normal text-[#8A8A8A] mb-3">
    Trending search
  </p>

  <ul className="space-y-2">
    {[
      "chanel bag",
      "dior bag",
      "leather bag",
      "preloved luxury bag",
    ].map((item, index) => (
      <li
        key={item}
        className={`
          flex items-center gap-2
          text-[14px] text-[#0A0A0A]
          px-3 py-2 rounded-md
          ${index === 1 ? "bg-[#F5F5F5]" : ""}
        `}
      >
        <span className="text-[#8A8A8A]">🔍</span>
        {item}
      </li>
    ))}
  </ul>

  {/* POPULAR */}
  <p className="text-[12px] font-normal text-[#8A8A8A] mt-6 mb-3">
    Popular
  </p>

  <div className="flex gap-2 flex-wrap">
    {["Everyday tote", "Vintage Dior", "Classic flap"].map(tag => (
      <span
        key={tag}
        className="
          text-[13px]
          text-[#0A0A0A]
          border border-[#E5E5E5]
          rounded-full
          px-4 py-[6px]
          cursor-pointer
        "
      >
        {tag}
      </span>
    ))}
  </div>

  {/* TOP BRANDS */}
  {/* TOP BRANDS */}
<p className="text-[12px] font-normal text-[#8A8A8A] mt-6 mb-3">
  Top Brands
</p>

<div className="flex gap-3">
  {[
    { name: "Chanel", img: chanel },
    { name: "Celine", img: celine },
    { name: "Gucci", img: gucci },
    { name: "Dior", img: dior },
  ].map((brand) => (
    <div
      key={brand.name}
      className="flex flex-col items-center gap-1"
    >
      {/* LOGO BOX */}
      <div
        className="
          w-[56px]
          h-[44px]
          bg-[#F5F5F5]
          rounded-md
          flex items-center justify-center
          overflow-hidden
        "
      >
        <img
          src={brand.img}
          alt={brand.name}
          className="
            max-w-[36px]
            max-h-[20px]
            object-contain
          "
        />
      </div>

      {/* BRAND LABEL */}
      <span className="text-[11px] text-[#6B6B6B]">
        {brand.name}
      </span>
    </div>
  ))}
</div>

</div>


          {/* DIVIDER */}
          <div className="bg-gray-200 w-px" />

          {/* RIGHT COLUMN */}
          <div>
            <p className="text-xs text-gray-400 mb-4">Matching Pieces</p>

            <div className="space-y-5">
              {[
                {
                  brand: "CHANEL",
                  title: "The Classic Chanel Flap in Black Lambskin",
                  price: "$7,125",
                },
                {
                  brand: "CELINE",
                  title: "Celine Classic Box in Polished Calfskin",
                  price: "$750",
                },
                {
                  brand: "SAINT LAURENT",
                  title: "Sac de Jour in Structured Leather",
                  price: "$2,900",
                },
                {
                  brand: "DIOR",
                  title: "Lady Dior Medium in Matte Cannage Leather",
                  price: "$4,176",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-16 h-16 bg-[#f3f0eb]" />
                  <div>
                    <p className="text-xs uppercase font-medium">
                      {item.brand}
                    </p>
                    <p className="text-sm leading-tight">
                      {item.title}
                    </p>
                    <p className="font-medium mt-1">{item.price}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full mt-8 py-3 border text-sm hover:bg-black hover:text-white transition">
              All “bag” products →
            </button>
          </div>
        </div>
      </div>

      {/* BOTTOM SPACE — hero visible */}
      <div className="h-24" />
    </div>
  );
};

export default SearchPanel;
