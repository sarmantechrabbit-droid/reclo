const CuratedForYou = () => {
  return (
    <section className="w-full bg-[#fafafa] py-[72px] px-6 px-0 lg:px-[100px]">
      <div
        className="
          mx-auto
          max-w-[720px]
          text-center
          flex flex-col
          items-center
        "
      >
        {/* Title */}
        <h2
          className="
            font-serif
            text-[32px]
            leading-[40px]
            md:text-[36px]
            md:leading-[44px]
            mb-4
            text-black
          "
        >
          Curated for You
        </h2>

        {/* Description */}
        <p
          className="
            text-[14px]
            leading-[22px]
            md:text-[15px]
            md:leading-[24px]
            text-[#4a4a4a]
            max-w-[520px]
            mb-8
          "
        >
          Be the first to discover authenticated luxury pieces. Join our
          community for exclusive access to new arrivals and insider previews.
        </p>

        {/* Form */}
        <div
          className="
            w-full
            flex flex-col
            sm:flex-row
            items-stretch
            gap-4
            sm:gap-3
            max-w-[520px]
          "
        >
          {/* Input */}
          <input
            type="email"
            placeholder="Enter your email"
            className="
              w-full
              h-[44px]
              px-4
              border
              border-[#e5e5e5]
              rounded-[8px]
              text-[14px]
              outline-none
              focus:border-black
            "
          />

          {/* Button */}
          <button
            className="
              h-[44px]
              px-8
              bg-[#2b2b2b]
              text-white
              text-[14px]
              rounded-[8px]
              whitespace-nowrap
              hover:bg-black
              transition
            "
          >
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
};

export default CuratedForYou;
