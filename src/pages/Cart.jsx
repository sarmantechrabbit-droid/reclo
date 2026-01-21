import { Minus, Plus, X } from "lucide-react";
import bag from '../assets/images/products/bag.png'
import bag1 from '../assets/images/products/bag1.png'
import bag2 from '../assets/images/products/bag2.png'
import TopBar from "../components/layout/TopBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

// ScrollToTop function
export const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const cartItems = [
  {
    id: 1,
    brand: "CELINE",
    name: "Celine Classic Box in Polished Calfskin",
    color: "Black",
    size: "S",
    price: 750,
    qty: 1,
    image: bag,
  },
  {
    id: 2,
    brand: "SAINT LAURENT",
    name: "Sac de Jour in Structured Leather",
    color: "Charcoal",
    size: "Medium",
    price: 2900,
    qty: 1,
    image: bag1,
  },
  {
    id: 3,
    brand: "DIOR",
    name: "Lady Dior Medium in Matte Cannage Leather",
    color: "Beige",
    size: "S",
    price: 4176,
    qty: 2,
    image: bag2,
  },
];

const Cart = () => {
  const navigate = useNavigate();

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div className="max-w-7xl mx-auto px-6">
      <TopBar />
      <Navbar />

      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 border-t border-[#E5E5E5] mb-4">Home / My Cart</p>

      <h1 className="text-2xl font-semibold mb-8">My Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* LEFT – Cart Items */}
        <div className="lg:col-span-2 space-y-8">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-6 py-6 border-b border-[#E5E5E5] last:border-none"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-[112px] h-[112px] object-cover bg-[#F3F3F3]"
              />
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <p className="text-[14px] font-semibold tracking-wide text-[#0A0A0A]">
                      {item.brand}
                    </p>
                    <p className="text-[14px] text-[#6B7280] max-w-[360px] leading-[20px]">
                      {item.name}
                    </p>
                    <p className="text-[12px] text-[#9CA3AF]">
                      {item.color}, {item.size}
                    </p>
                  </div>
                  <button className="text-[#6B7280] hover:text-black">
                    <X size={18} />
                  </button>
                </div>

                <div className="flex justify-between items-center">
                  <p className="text-[18px] font-semibold text-[#0A0A0A]">
                    ${item.price}
                  </p>
                  <div className="flex items-center gap-2">
                    <button className="w-8 h-8 border border-[#E5E5E5] flex items-center justify-center rounded">
                      <Minus size={14} />
                    </button>
                    <span className="w-6 text-center text-[14px]">
                      {item.qty}
                    </span>
                    <button className="w-8 h-8 bg-[#0A0A0A] text-white flex items-center justify-center rounded">
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT – Order Summary */}
        <div className="bg-[#FAFAFA] p-6 h-fit">
          <h2 className="text-primaryText font-text text-body-lg mb-6">Order summary</h2>

          <div className="flex justify-between text-sm mb-3">
            <span>Subtotal</span>
            <span>${subtotal.toLocaleString()}</span>
          </div>

          <div className="flex justify-between text-sm mb-4">
            <span>Shipping</span>
            <span className="text-green-600">FREE</span>
          </div>

          <p className="text-xs text-gray-500 mb-4">
            🚚 Free shipping on orders over $10,000
          </p>

          <hr className="mb-4" />

          <div className="flex justify-between font-semibold mb-6">
            <span>Total</span>
            <span>${subtotal.toLocaleString()}</span>
          </div>

          {/* ✅ ScrollToTop added on Proceed to Checkout */}
          <button
            onClick={() => {
              scrollToTop();
              navigate("/checkout");
            }}
            className="w-full bg-black text-white py-3 text-sm"
          >
            Proceed to Checkout
          </button>

          <ul className="text-xs text-gray-500 mt-4 space-y-1">
            <li>• Secure checkout</li>
            <li>• 7-day return policy</li>
            <li>• Authenticity guaranteed</li>
          </ul>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Cart;
