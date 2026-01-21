import hero from "../../assets/images/hero.png";
import Button from "../ui/Button.jsx";

const Hero = () => {
  return (
    <section
      className="
      bg-[#FAFAFA]
        relative w-full
        min-h-[720px]
        h-[88vh]
        2xl:h-[84vh]
        xl:h-[86vh]
        lg:h-[88vh]
        md:h-[85vh]
        sm:h-[92vh]
      "
    >
      {/* Background Image */}
      <img
        src={hero}
        alt="Hero"
        className="
          absolute inset-0 w-full h-full object-cover

          /* Large screens – balanced */
          object-[55%_center]

          /* Tablet */
          md:object-[52%_center]

          /* Mobile – FACE priority */
          sm:object-[48%_top]
        "
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/15" />

      {/* Content */}
      <div
        className="
          relative z-10 h-full flex items-center
          px-[96px]
          2xl:px-[140px]
          xl:px-[120px]
          lg:px-[96px]
          md:px-[64px]
          sm:px-6

          sm:items-end
          sm:pb-24
        "
      >
        <div className="max-w-[460px] text-white">
          {/* Subtitle */}
          <p className="text-[11px] tracking-[0.28em] uppercase mb-4 sm:mb-3">
            EXPLORE WITH PURPOSE
          </p>

          {/* Heading */}
          <h1
            className="
    font-serif
    text-[56px] leading-[64px]
    mb-5
    lg:whitespace-nowrap

    xl:text-[60px] xl:leading-[68px]
    2xl:text-[64px] 2xl:leading-[72px]

    md:text-[44px] md:leading-[52px]
    sm:text-[32px] sm:leading-[38px]
  "
          >
            New Season Arrivals
          </h1>

          {/* Description */}
          <p
            className="
  text-[11px]
  tracking-[0.28em]
  uppercase
  mb-4

  xl:text-[12px]
  2xl:text-[13px]
"
          >
            EXPLORE WITH PURPOSE
          </p>

          <Button />
        </div>
      </div>
    </section>
  );
};

export default Hero;
