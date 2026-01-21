import dummy from '../../assets/images/products/dummy.png'
import dummy1 from '../../assets/images/products/dummy1.png'
import dummy2 from '../../assets/images/products/dummy2.png'
import dummy3 from '../../assets/images/products/dummy3.png'



const productImages = [
  dummy,
  dummy1,
  dummy2,
  dummy3,
];

const CustomerReviews = () => {
  return (
    <section className="max-w-5xl mx-auto px-4 py-16">

      {/* HEADER */}
      <div className="flex items-center gap-2 mb-10">
        <h2 className="text-xl font-semibold">Customer Reviews</h2>
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <span>★</span>
          <span className="font-medium text-black">4.9</span>
          <span>(23 reviews)</span>
        </div>
      </div>

      {/* REVIEW 1 */}
      <div className="pb-8 border-b border-[#E5E5E5]">
        <div className="flex gap-3 mb-2">
          <img
            src="https://i.pravatar.cc/40?img=12"
            alt="Emily Chen"
            className="w-9 h-9 rounded-full"
          />
          <div>
            <p className="text-sm font-medium">Emily Chen</p>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span>★★★★★</span>
              <span>3 hours ago</span>
            </div>
          </div>
        </div>

        <p className="text-sm text-gray-600 leading-relaxed ml-12">
          Not what I expected. The size runs small and the material feels cheap.
          However, the shipping was fast.
        </p>
      </div>

      {/* REVIEW 2 */}
      <div className="py-8 border-b border-[#E5E5E5]">
        <div className="flex gap-3 mb-2">
          <img
            src="https://i.pravatar.cc/40?img=32"
            alt="James Thompson"
            className="w-9 h-9 rounded-full"
          />
          <div>
            <p className="text-sm font-medium">James Thompson</p>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span>★★★★★</span>
              <span>1 day ago</span>
            </div>
          </div>
        </div>

        <p className="text-sm text-gray-600 leading-relaxed ml-12 mb-4">
          This product exceeded my expectations! The color is vibrant and it fits
          perfectly. Customer service was also very helpful.
        </p>

        {/* REVIEW IMAGES */}
       <div className="flex gap-3 ml-12">
  {productImages.map((img, index) => (
    <div
      key={index}
      className="w-20 h-20 bg-gray-100 overflow-hidden"
    >
      <img
        src={img}
        alt={`Product ${index + 1}`}
        className="w-full h-full object-cover"
      />
    </div>
  ))}
</div>
      </div>

      {/* REVIEW 3 */}
      <div className="py-8">
        <div className="flex gap-3 mb-2">
          <img
            src="https://i.pravatar.cc/40?img=45"
            alt="Sarah Mitchell"
            className="w-9 h-9 rounded-full"
          />
          <div>
            <p className="text-sm font-medium">Sarah Mitchell</p>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span>★★★★★</span>
              <span>2 days ago</span>
            </div>
          </div>
        </div>

        <p className="text-sm text-gray-600 leading-relaxed ml-12">
          Absolutely love this piece! The quality is exceptional and it arrived
          in perfect condition. The seller was very responsive and packaging was
          top-notch.
        </p>
      </div>

      {/* LOAD MORE */}
      <button className="w-full bg-[#FAFAFA] mt-6 py-3 text-sm text-center hover:bg-gray-50">
        Load More Reviews
      </button>

    </section>
  );
};

export default CustomerReviews;
