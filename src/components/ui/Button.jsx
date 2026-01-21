const Button = () => {
  return (
    <button
      className="
        inline-flex items-center gap-3
        bg-white text-black
        h-[40px] px-6
        text-[13px] font-medium
        rounded-[4px]
        hover:bg-gray-100 transition

        xl:h-[44px] xl:px-7 xl:text-[14px]
        2xl:h-[48px] 2xl:px-8 2xl:text-[15px]
      "
    >
      Explore Collection
      <span className="text-base xl:text-lg 2xl:text-xl">→</span>
    </button>
  );
};

export default Button;
