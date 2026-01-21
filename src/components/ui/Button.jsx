import { useNavigate } from "react-router-dom";

// utils/scrollToTop.js
// Scroll to top and optionally navigate to a path
export const scrollToTop = (navigate, path = null) => {
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (path && navigate) {
    navigate(path);
  }
};


const Button = () => {
  const navigate = useNavigate();
  return (
    <button
    
 onClick={() => scrollToTop(navigate, "/women")}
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
      <span className="text-base xl:text-lg 2xl:text-xl">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20.7806 12.5306L14.0306 19.2806C13.8899 19.4213 13.699 19.5003 13.5 19.5003C13.301 19.5003 13.1101 19.4213 12.9694 19.2806C12.8286 19.1398 12.7496 18.949 12.7496 18.7499C12.7496 18.5509 12.8286 18.36 12.9694 18.2193L18.4397 12.7499H3.75C3.55109 12.7499 3.36032 12.6709 3.21967 12.5303C3.07902 12.3896 3 12.1988 3 11.9999C3 11.801 3.07902 11.6103 3.21967 11.4696C3.36032 11.3289 3.55109 11.2499 3.75 11.2499H18.4397L12.9694 5.78055C12.8286 5.63982 12.7496 5.44895 12.7496 5.24993C12.7496 5.05091 12.8286 4.86003 12.9694 4.7193C13.1101 4.57857 13.301 4.49951 13.5 4.49951C13.699 4.49951 13.8899 4.57857 14.0306 4.7193L20.7806 11.4693C20.8504 11.539 20.9057 11.6217 20.9434 11.7127C20.9812 11.8038 21.0006 11.9014 21.0006 11.9999C21.0006 12.0985 20.9812 12.1961 20.9434 12.2871C20.9057 12.3782 20.8504 12.4609 20.7806 12.5306Z"
            fill="#0A0A0A"
          />
        </svg>
      </span>
    </button>
  );
};

export default Button;
