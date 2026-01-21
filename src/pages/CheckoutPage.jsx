import React, { useState } from "react";
import { ChevronDown, ChevronUp, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import bag from "../assets/images/products/bag.png";
import bag1 from "../assets/images/products/bag1.png";
import TopBar from "../components/layout/TopBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/Footer";
import ProcessingModal from "../components/hero/ProcessingModal";
import PaymentFailedModal from "../components/hero/PaymentFailedModal";

export default function CheckoutPage() {
  const navigate = useNavigate();
  const [paymentStep, setPaymentStep] = useState(null);
  const [expandedSections, setExpandedSections] = useState({
    contact: true,
    shipping: true,
    payment: true,
  });

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handlePayAndPlaceOrder = () => {
    // Scroll to top on click
    window.scrollTo({ top: 0, behavior: "smooth" });

    setPaymentStep("processing");

    setTimeout(() => {
      setPaymentStep("failed");
    }, 2500);
  };

  return (
    <div className="min-h-screen">
      <TopBar />
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center text-sm text-gray-500">
            <span className="hover:text-gray-700 cursor-pointer">Home</span>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Checkout</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Forms */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress Steps */}
            <div className="flex flex-col sm:flex-row items-center mb-8">
              {/* Step 1 */}
              <div className="flex items-center w-full sm:w-auto">
                <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-semibold">
                  1
                </div>
                <span className="ml-3 font-medium text-gray-900 text-sm sm:text-base">
                  Contact
                </span>
              </div>

              {/* Connector */}
              <div className="hidden sm:block flex-1 h-px bg-gray-300 mx-4"></div>
              <div className="sm:hidden h-px w-full bg-gray-300 my-2"></div>

              {/* Step 2 */}
              <div className="flex items-center w-full sm:w-auto mt-2 sm:mt-0">
                <div className="w-10 h-10 rounded-full bg-gray-200 text-gray-400 flex items-center justify-center font-semibold">
                  2
                </div>
                <span className="ml-3 font-medium text-gray-400 text-sm sm:text-base">
                  Shipping
                </span>
              </div>

              {/* Connector */}
              <div className="hidden sm:block flex-1 h-px bg-gray-300 mx-4"></div>
              <div className="sm:hidden h-px w-full bg-gray-300 my-2"></div>

              {/* Step 3 */}
              <div className="flex items-center w-full sm:w-auto mt-2 sm:mt-0">
                <div className="w-10 h-10 rounded-full bg-gray-200 text-gray-400 flex items-center justify-center font-semibold">
                  3
                </div>
                <span className="ml-3 font-medium text-gray-400 text-sm sm:text-base">
                  Payment
                </span>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-white border-b border-[#E5E5E5]">
              <button
                onClick={() => toggleSection("contact")}
                className="w-full px-6 py-4 flex items-center justify-between text-left"
              >
                <h2 className="text-lg font-semibold text-gray-900">
                  Contact Information
                </h2>
                {expandedSections.contact ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>

              {expandedSections.contact && (
                <div className="px-6 pb-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        placeholder="you@example.com"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Shipping Address */}
            <div className="bg-white border-b border-[#E5E5E5] ">
              <button
                onClick={() => toggleSection("shipping")}
                className="w-full px-6 py-4 flex items-center justify-between text-left"
              >
                <h2 className="text-lg font-semibold text-gray-900">
                  Shipping Address
                </h2>
                {expandedSections.shipping ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>

              {expandedSections.shipping && (
                <div className="px-6 pb-6 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address *
                    </label>
                    <input
                      type="text"
                      placeholder="Street address"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Apartment, suite, etc. (optional)
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        State *
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        ZIP Code *
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Payment Information */}
            <div className="bg-white border-b border-[#E5E5E5] last:border-none">
              <button
                onClick={() => toggleSection("payment")}
                className="w-full px-6 py-4 flex items-center justify-between text-left"
              >
                <h2 className="text-lg font-semibold text-gray-900">
                  Payment Information
                </h2>
                {expandedSections.payment ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>

              {expandedSections.payment && (
                <div className="px-6 pb-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Card Number *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                      />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <svg
                          className="w-8 h-6"
                          viewBox="0 0 32 20"
                          fill="none"
                        >
                          <rect width="32" height="20" rx="2" fill="#F3F4F6" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cardholder Name *
                    </label>
                    <input
                      type="text"
                      placeholder="Name on card"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Expiry Date *
                      </label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        CVV *
                      </label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex items-center text-xs text-gray-500 mt-4">
                    <Lock className="w-4 h-4 mr-2" />
                    <span>
                      Your payment information is encrypted and secure
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#FAFAFA] p-6 sticky top-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">
                Order summary
              </h2>

              {/* Product 1 */}
              <div className="flex items-start space-x-4 mb-4 pb-4 border-b border-gray-200">
                <div className="w-20 h-20 bg-gray-100 rounded-md flex-shrink-0 flex items-center justify-center">
                  <img
                    src={bag} // adjust path if needed
                    alt="Secure"
                    className="w-20 h-20"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between">
                    <div>
                      <p className="text-xs font-semibold text-gray-900 uppercase tracking-wider">
                        CELINE
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        Celine Classic Box in Polished Calfskin Black, S
                      </p>
                      <p className="text-xs text-gray-500 mt-1">Qty: 1</p>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">$750</p>
                  </div>
                </div>
              </div>

              {/* Product 2 */}
              <div className="flex items-start space-x-4 mb-6 pb-6 border-b border-gray-200">
                <div className="w-20 h-20 bg-gray-100 rounded-md flex-shrink-0 flex items-center justify-center">
                  <img
                    src={bag1} // adjust path if needed
                    alt="Secure"
                    className="w-20 h-20"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between">
                    <div>
                      <p className="text-xs font-semibold text-gray-900 uppercase tracking-wider">
                        SAINT LAURENT
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        Sac de Jour in Structured Leather Charcoal, Medium
                      </p>
                      <p className="text-xs text-gray-500 mt-1">Qty: 1</p>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">$2900</p>
                  </div>
                </div>
              </div>

              {/* Summary */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900 font-medium">$18,300</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-gray-900 font-medium">FREE</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tax</span>
                  <span className="text-gray-900 font-medium">$1,464</span>
                </div>
              </div>

              <div className="flex justify-between text-lg font-bold mb-6 pt-4 border-t border-gray-200">
                <span>Total</span>
                <span>$19,764</span>
              </div>

              {/* CTA Button */}
              <button
                onClick={handlePayAndPlaceOrder}
                className="w-full bg-black text-white py-3.5 rounded-md font-semibold hover:bg-gray-800 transition-colors mb-4"
              >
                Pay & Place Order
              </button>

              {/* Trust Badges */}
              <div className="space-y-2 text-xs text-gray-600">
                <div className="flex items-center">
                  <Lock className="w-3 h-3 mr-2" />
                  <span>SSL encrypted checkout</span>
                </div>
                <div className="flex items-center">
                  <span className="mr-2">•</span>
                  <span>7-day return policy</span>
                </div>
                <div className="flex items-center">
                  <span className="mr-2">•</span>
                  <span>Authenticity guaranteed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      {paymentStep === "processing" && <ProcessingModal />}

      {paymentStep === "failed" && (
        <PaymentFailedModal
          onRetry={() => handlePayAndPlaceOrder()}
          onClose={() => setPaymentStep(null)}
        />
      )}
    </div>
  );
}
