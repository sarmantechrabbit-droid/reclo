const Stats = () => {
  return (
    <section
      className="
      bg-[#FAFAFA]
        grid
        grid-cols-1        /* Mobile: column */
        md:grid-cols-1     /* Tablet: column */
        lg:grid-cols-3     /* Desktop+: 3 columns */
        text-center
        py-12
        gap-8
      "
    >
      <div>
        <h3 className="text-2xl font-serif">10,000+</h3>
        <p className="text-base mt-2">VERIFIED ITEMS</p>
      </div>

      <div>
        <h3 className="text-2xl font-serif">50+</h3>
        <p className="text-base mt-2">LUXURY BRANDS</p>
      </div>

      <div>
        <h3 className="text-2xl font-serif">5,000+</h3>
        <p className="text-base mt-2">TRUSTED SELLERS</p>
      </div>
    </section>
  );
};

export default Stats;
