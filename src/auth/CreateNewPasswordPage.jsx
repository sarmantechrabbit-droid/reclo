import React from 'react'
import AuthHeader from './AuthHeader';

const CreateNewPasswordPage = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <AuthHeader />

      {/* Main Content */}
      <div className="flex-1 flex items-start justify-center pt-20 px-4 sm:px-6 md:px-8">
        <div className="w-full max-w-md">

          {/* Title */}
          <h2 className="text-[#0A0A0A] font-['Playfair_Display'] text-2xl sm:text-3xl md:text-[35px] font-bold leading-snug sm:leading-[54px] mb-12 text-center">
            Create a new password
          </h2>

          {/* Form */}
          <div className="space-y-6">

            {/* New Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                New Password
              </label>
              <input
                type="password"
                placeholder="Re-enter password"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400 text-sm"
              />
            </div>

            {/* Confirm New Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirm New Password
              </label>
              <input
                type="password"
                placeholder="Re-enter password"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400 text-sm"
              />
            </div>

            {/* Save New Password Button */}
            <button className="w-full bg-gray-900 text-white py-3 rounded-md font-medium hover:bg-gray-800 transition-colors">
              Save New Password
            </button>

            {/* Back to Log In Link */}
            <div className="text-center pt-4">
              <a href="/loginpage" className="text-sm text-gray-900 font-medium underline">
                Back to Log in
              </a>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateNewPasswordPage;
