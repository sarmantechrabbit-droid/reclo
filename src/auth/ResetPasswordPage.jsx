import React from "react";
import { useNavigate } from "react-router-dom";
import AuthHeader from "./AuthHeader";

function ResetPasswordPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white flex flex-col">

      {/* Header */}
      <AuthHeader />

      {/* Main Content */}
      <div className="flex-1 flex items-start justify-center pt-20 px-4 sm:px-6 md:px-8">
        <div className="w-full max-w-md">

          {/* Title */}
          <h2 className="text-[#0A0A0A] font-['Playfair_Display'] text-3xl sm:text-4xl md:text-[40px] font-bold leading-snug sm:leading-[54px] mb-12 text-center">
            Reset your password
          </h2>

          {/* Form */}
          <div className="space-y-6">

            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400 text-sm"
              />
            </div>

            {/* Send Reset Link Button */}
            <button
              onClick={() => navigate("/createnewpassword")}
              className="w-full bg-gray-900 text-white py-3 rounded-md font-medium hover:bg-gray-800 transition-colors"
            >
              Send Reset Link
            </button>

            {/* Back to Log In Link */}
            <div className="text-center pt-4">
              <a href="#" className="text-sm text-gray-900 font-medium underline">
                Back to Log in
              </a>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default ResetPasswordPage;
