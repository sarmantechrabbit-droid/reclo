import React from "react";
import TopBar from "../components/layout/TopBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";


export default function ReturnSuccess() {
      const navigate = useNavigate();
  return (
    <>
      {/* TOPBAR */}
      <TopBar />

      {/* NAVBAR */}
      <Navbar />

      {/* PAGE CONTENT */}
      <main className="min-h-[calc(100vh-200px)] bg-white flex items-center justify-center px-4">
        <div className="w-full max-w-[520px] text-center">
          {/* ICON */}
          <div className="flex justify-center mb-6">
            <div className="w-[96px] h-[96px] rounded-full bg-[#F9FAFB] flex items-center justify-center">
              <div className="w-[44px] h-[44px] rounded-full bg-[#1F1F1F] flex items-center justify-center shadow-md">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M20 6L9 17L4 12"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* TITLE */}
          <h1 className="text-[18px] md:text-[20px] font-semibold text-[#111827] mb-2">
            Return request submitted
          </h1>

          {/* SUBTITLE */}
          <p className="text-[13px] md:text-[14px] text-[#6B7280] mb-8">
            We’ll review within 24 hours and send you a return label
          </p>

          {/* ACTION BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
             onClick={() => navigate("/RequestReturn")}
            className="h-[40px] px-6 bg-[#1F1F1F] text-white text-[14px] font-medium rounded-md flex items-center justify-center gap-2">
              View Return Details
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 12H19"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M13 6L19 12L13 18"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
             onClick={() => navigate("/")}
            className="h-[40px] px-6 border border-[#E5E7EB] text-[#111827] text-[14px] font-medium rounded-md bg-white">
              Continue Shopping
            </button>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <Footer />
    </>
  );
}
