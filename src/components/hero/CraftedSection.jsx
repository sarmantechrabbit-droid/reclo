import book from '../../assets/images/products/book.png'


const CraftedJourney = () => {
  return (
    <section className="w-full bg-white px-0 lg:px-[100px]">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-[50px] py-16 lg:py-28">
        
        {/* ROW */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 lg:items-center">
          
          {/* IMAGE */}
          <div className="w-full lg:w-[640px] xl:w-[720px]">
            <div className="w-full aspect-[3/4] overflow-hidden">
              <img
                src={book}
                alt="Crafted for the Journey"
                className="w-full h-full object-cover grayscale contrast-125 brightness-95"
              />
            </div>
          </div>

          {/* TEXT (VERTICALLY CENTERED) */}
          <div className="w-full lg:max-w-[520px] xl:max-w-[580px] lg:flex lg:flex-col lg:justify-center">
            
            <h2 className="
              font-serif
              text-[28px] md:text-[32px] lg:text-[50px] xl:text-[55px]
              leading-[36px] md:leading-[40px] lg:leading-[48px]
              text-black mb-6
            ">
              Crafted for the Journey
            </h2>

            <p className="
              text-[14px] md:text-[15px] lg:text-[17px] xl:text-[25px]
              leading-[22px] lg:leading-[28px]
              text-[#737373] mb-8
            ">
              Every piece in our collection is designed with intention.
              From the first sketch to the final stitch, we prioritize
              durability without compromising on aesthetic refinement.
            </p>

            <a
              href="#"
              className="inline-flex  md:text-[15px] lg:text-[17px] xl:text-[25px] items-center gap-2 text-sm lg:text-base text-black border-b border-black w-fit"
            >
              Explore <span>→</span>
            </a>

          </div>
        </div>
      </div>
    </section>
  );
};

export default CraftedJourney;
