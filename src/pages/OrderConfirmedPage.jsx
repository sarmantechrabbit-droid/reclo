import React from "react";
import { Check } from "lucide-react";
import bag from "../assets/images/products/bag.png";
import bag1 from "../assets/images/products/bag1.png";
import TopBar from "../components/layout/TopBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

export default function OrderConfirmedPage() {
  const navigate = useNavigate();

  const handleViewOrderDetails = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    navigate("/myorderpage");
  };

  const handleContinueShopping = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <TopBar />
      <Navbar />

      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="w-full max-w-[760px] text-center">
          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-[88px] h-[88px] rounded-full bg-gray-100 flex items-center justify-center">
              <div className="w-[56px] h-[56px] rounded-full bg-black flex items-center justify-center shadow-md">
                <Check className="w-7 h-7 text-white" strokeWidth={3} />
              </div>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-[28px] font-semibold text-gray-900 mb-2">
            Order confirmed
          </h1>

          <p className="text-sm text-gray-600 mb-8">
            Thank you for your purchase. Your order has been confirmed and will
            be shipped soon.
          </p>

          {/* Order Info */}
          <div className="bg-[#FAFAFA] p-4">
            <div className="flex justify-between text-left text-sm mb-6">
              <div>
                <p className="text-gray-400 mb-1">Order Number</p>
                <p className="font-medium text-gray-900">RECD9ZG04UQ</p>
              </div>
              <div>
                <p className="text-gray-400 mb-1">Estimated delivery</p>
                <p className="font-medium text-gray-900">December 21, 2025</p>
              </div>
            </div>

            {/* Order Items */}
            <div className="border-t border-gray-200 pt-6 space-y-5">
              {/* Item 1 */}
              <div className="flex justify-between items-start">
                <div className="flex gap-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-md flex items-center justify-center">
                    <img src={bag} alt="" className="w-12 h-12" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-semibold text-gray-900 uppercase">
                      CELINE
                    </p>
                    <p className="text-sm text-gray-600 leading-tight mt-1">
                      Celine Classic Box in Polished Calfskin
                      <br />
                      Black, S
                    </p>
                    <p className="text-xs text-gray-400 mt-1">Qty: 1</p>
                  </div>
                </div>
                <p className="text-sm font-medium text-gray-900">$750</p>
              </div>

              {/* Item 2 */}
              <div className="flex justify-between items-start">
                <div className="flex gap-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-md flex items-center justify-center">
                    <img src={bag1} alt="" className="w-12 h-12" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-semibold text-gray-900 uppercase">
                      SAINT LAURENT
                    </p>
                    <p className="text-sm text-gray-600 leading-tight mt-1">
                      Sac de Jour in Structured Leather
                      <br />
                      Charcoal, Medium
                    </p>
                    <p className="text-xs text-gray-400 mt-1">Qty: 1</p>
                  </div>
                </div>
                <p className="text-sm font-medium text-gray-900">$2900</p>
              </div>
            </div>

            {/* Total */}
            <div className="flex justify-between items-center border-t border-gray-200 mt-6 pt-6">
              <p className="text-sm font-medium text-gray-900">Total Paid</p>
              <p className="text-lg font-semibold text-gray-900">$19,764</p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mt-10">
            <button
              onClick={handleViewOrderDetails}
              className="
                w-full sm:w-auto
                bg-black text-white
                px-6 py-3
                rounded-md
                text-sm font-medium
                flex items-center justify-center gap-2
                hover:bg-gray-800
                transition
              "
            >
              View Order Details
              <span>→</span>
            </button>

            <button
              onClick={handleContinueShopping}
              className="
                w-full sm:w-auto
                border border-gray-300
                px-6 py-3
                rounded-md
                text-sm font-medium
                hover:bg-gray-50
                transition
              "
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
