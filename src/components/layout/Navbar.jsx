import { useState } from "react";
import logo from "../../assets/icons/Title.png";
import searchIcon from "../../assets/icons/search.png";
import heartIcon from "../../assets/icons/Heart.png";
import userIcon from "../../assets/icons/User.png";
import cartIcon from "../../assets/icons/ShoppingCart.png";
import menuIcon from "../../assets/icons/Icon Container.png";
import closeIcon from "../../assets/icons/close.png";
import SearchPanel from "./SearchPanel";
import { Link, useNavigate } from "react-router-dom";


const Navbar = () => {

  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-6 md:px-10 py-4 bg-white">

        {/* Logo */}
       <span
  className="
    text-[32px]
    leading-[40px]
    font-bold
    font-['Playfair_Display']
    text-[#0A0A0A]
  "
>
  Reclo
</span>


        {/* Desktop Menu */}
      

<ul className="hidden md:flex items-center gap-10 text-sm font-medium">
  <li>
    <Link to="/men" className="hover:opacity-70 transition">
      Men
    </Link>
  </li>

  <li>
    <Link to="/women" className="hover:opacity-70 transition">
      Women
    </Link>
  </li>

  <li>
    <Link to="/kids" className="hover:opacity-70 transition">
      Kids
    </Link>
  </li>

  <li>
    <Link to="/equipments" className="hover:opacity-70 transition">
      Equipments
    </Link>
  </li>

  <li>
    <Link
      to="/"
      className="bg-black text-white text-xs px-3 py-1 rounded"
    >
      BLACK FRIDAY
    </Link>
  </li>
</ul>


        {/* Right Icons */}
      {/* Right Icons */}
<div className="flex items-center gap-5">

  {/* SEARCH ICON */}
  <img
    src={searchIcon}
    alt="Search"
    className="w-5 h-5 cursor-pointer"
    onClick={() => setSearchOpen(true)}
  />

  {!open && (
    <>
      <img src={heartIcon} className="w-5 h-5 cursor-pointer" />
      <img src={cartIcon} className="w-5 h-5 cursor-pointer" />
    </>
  )}

  {/* USER ICON - always visible */}
  <img
    src={userIcon}
    onClick={() => navigate("/loginpage")}
    className="w-5 h-5 cursor-pointer"
  />

  {/* HAMBURGER MENU - only on mobile */}
  <button className="md:hidden" onClick={() => setOpen(true)}>
    <img src={menuIcon} className="w-6 h-6" />
  </button>

</div>

      </nav>

      {/* 🔍 SEARCH OVERLAY */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-white">

          {/* TOP SEARCH BAR */}
          <div className="flex items-center gap-4 px-8 py-6 border-b">
            <button onClick={() => setSearchOpen(false)} className="text-xl">
              ←
            </button>

            <input
              type="text"
              placeholder="Bag"
              className="flex-1 border rounded-full px-6 py-3 text-sm outline-none"
              autoFocus
            />

            <button onClick={() => setSearchOpen(false)}>
              <img src={closeIcon} className="w-5 h-5" />
            </button>
          </div>

          {/* CONTENT */}
          <div className="grid grid-cols-2 gap-10 px-16 py-10">

            {/* LEFT */}
            <div>
              <h4 className="text-xs text-gray-400 mb-4">Trending search</h4>
              <ul className="space-y-3 text-sm">
                <li>chanel bag</li>
                <li className="bg-gray-100 rounded px-3 py-2">dior bag</li>
                <li>leather bag</li>
                <li>preloved luxury bag</li>
              </ul>

              <h4 className="text-xs text-gray-400 mt-8 mb-3">Popular</h4>
              <div className="flex gap-2 flex-wrap">
                <span className="border rounded-full px-3 py-1 text-xs">Everyday tote</span>
                <span className="border rounded-full px-3 py-1 text-xs">Vintage Dior</span>
                <span className="border rounded-full px-3 py-1 text-xs">Classic flap</span>
              </div>
            </div>

            {/* RIGHT */}
            <div>
              <h4 className="text-xs text-gray-400 mb-4">Matching Pieces</h4>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-16 h-16 bg-gray-200" />
                  <div>
                    <p className="text-xs font-medium">CHANEL</p>
                    <p className="text-sm">$7125</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-16 h-16 bg-gray-200" />
                  <div>
                    <p className="text-xs font-medium">CELINE</p>
                    <p className="text-sm">$750</p>
                  </div>
                </div>
              </div>

              <button className="mt-8 text-sm underline">
                All “bag” products →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE MENU */}
      {open && (
        <div className="fixed inset-0 z-50 bg-white">
          <div className="flex justify-between px-6 py-4 border-b">
            <img src={logo} className="h-7" />
            <button onClick={() => setOpen(false)}>
              <img src={closeIcon} className="w-6 h-6" />
            </button>
          </div>

          <ul className="flex flex-col gap-6 px-6 py-8 text-lg">
            <li>Men</li>
            <li>Women</li>
            <li>Kids</li>
            <li>Equipments</li>
            <li className="bg-black text-white px-4 py-2 rounded w-fit">
              BLACK FRIDAY
            </li>
          </ul>
        </div>
      )}
    </>
  );
};

export default Navbar;
