import icon from "../assets/icons/icon.png";
import insta from "../assets/icons/insta.png";
import facebook from "../assets/icons/facebook.png";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-16">

        {/* TOP */}
        <div className="flex flex-col lg:flex-row lg:justify-between gap-8">

          {/* LEFT */}
          <div className="max-w-md">
            <h1
              className="
                font-playfair font-bold text-[#0A0A0A]
                text-[36px] leading-[44px]
                md:text-[48px] md:leading-[58px]
                lg:text-[60px] lg:leading-[72px]
              "
            >
              Reclo
            </h1>

            <p className="mt-4 text-[#6B6B6B] text-[14px] leading-[22px]">
              Where timeless elegance meets conscious consumption.
              Authenticated luxury, preloved with purpose.
            </p>

            {/* ICONS — mobile placement */}
            <div className="flex gap-4 mt-6 lg:hidden">
              <img src={insta} alt="Instagram" className="w-4 h-4" />
              <img src={facebook} alt="Facebook" className="w-4 h-4" />
              <img src={icon} alt="Pinterest" className="w-4 h-4" />
            </div>
          </div>

          {/* ICONS — desktop placement */}
          <div className="hidden lg:flex items-start gap-4 mt-2">
            <img src={insta} alt="Instagram" className="w-4 h-4" />
            <img src={facebook} alt="Facebook" className="w-4 h-4" />
            <img src={icon} alt="Pinterest" className="w-4 h-4" />
          </div>
        </div>

        {/* LINKS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 mt-16">

          <div>
            <h4 className="text-[14px] font-medium mb-4">Collections</h4>
            <ul className="space-y-2 text-[13px] text-gray-500">
              <li>Womenswear</li>
              <li>Menswear</li>
              <li>Kidswear</li>
              <li>Accessories</li>
              <li>Handbags</li>
            </ul>
          </div>

          <div>
            <h4 className="text-[14px] font-medium mb-4">Experience</h4>
            <ul className="space-y-2 text-[13px] text-gray-500">
              <li>Our Philosophy</li>
              <li>Authentication</li>
              <li>Sustainability</li>
              <li>Sellers Guide</li>
              <li>Journal</li>
            </ul>
          </div>

          <div>
            <h4 className="text-[14px] font-medium mb-4">Client Care</h4>
            <ul className="space-y-2 text-[13px] text-gray-500">
              <li>Contact Us</li>
              <li>Concierge Service</li>
              <li>Shipping & Returns</li>
              <li>Authentication</li>
              <li>FAQ</li>
            </ul>
          </div>

          <div>
            <h4 className="text-[14px] font-medium mb-4">Company</h4>
            <ul className="space-y-2 text-[13px] text-gray-500">
              <li>About Reclo</li>
              <li>Careers</li>
              <li>Press</li>
              <li>Partnerships</li>
              <li>CSR</li>
            </ul>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-gray-100 mt-16 pt-6 flex flex-col md:flex-row justify-between text-[12px] text-gray-500 gap-4">
          <span>©2025 Reclo. All rights reserved.</span>

          <div className="flex gap-4">
            <span>Privacy</span>
            <span>Terms</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
