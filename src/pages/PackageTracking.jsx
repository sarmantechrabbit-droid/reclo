import React from "react";
import { Package, MapPin, Phone, Mail, Copy } from "lucide-react";
import map from "../assets/images/map.png";
import TopBar from "../components/layout/TopBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/Footer";

export default function PackageTracking() {
  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <Navbar />
      {/* Breadcrumb */}
      <div className="border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center text-sm text-gray-500">
            <span className="hover:text-gray-700 cursor-pointer">Home</span>
            <span className="mx-2">/</span>
            <span className="hover:text-gray-700 cursor-pointer">
              My Orders
            </span>
            <span className="mx-2">/</span>
            <span className="hover:text-gray-700 cursor-pointer">
              #RCL-28491
            </span>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Tracking #RCL-28491</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Track your package
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Tracking Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Status Card */}
            <div className="bg-gray-900 text-white rounded-lg p-6 flex items-center">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4">
                <svg
                  width="56"
                  height="56"
                  viewBox="0 0 56 56"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0 8C0 3.58172 3.58172 0 8 0H48C52.4183 0 56 3.58172 56 8V48C56 52.4183 52.4183 56 48 56H8C3.58172 56 0 52.4183 0 48V8Z"
                    fill="#FAFAFA"
                  />
                  <path
                    d="M39.96 20.2683L28.96 14.2495C28.6661 14.0871 28.3358 14.002 28 14.002C27.6642 14.002 27.3339 14.0871 27.04 14.2495L16.04 20.2708C15.7259 20.4427 15.4636 20.6957 15.2807 21.0036C15.0978 21.3114 15.0008 21.6627 15 22.0208V33.9758C15.0008 34.3339 15.0978 34.6852 15.2807 34.993C15.4636 35.3008 15.7259 35.5539 16.04 35.7258L27.04 41.747C27.3339 41.9094 27.6642 41.9946 28 41.9946C28.3358 41.9946 28.6661 41.9094 28.96 41.747L39.96 35.7258C40.2741 35.5539 40.5364 35.3008 40.7193 34.993C40.9023 34.6852 40.9992 34.3339 41 33.9758V22.022C40.9999 21.6633 40.9032 21.3112 40.7203 21.0027C40.5373 20.6941 40.2747 20.4405 39.96 20.2683ZM28 15.9995L38.0438 21.4995L34.3213 23.5358L24.2775 18.0358L28 15.9995ZM28 26.9995L17.9563 21.4995L22.195 19.1783L32.2388 24.6783L28 26.9995ZM39 33.9808L29 39.4545V28.7283L33 26.5395V30.9995C33 31.2648 33.1054 31.5191 33.2929 31.7066C33.4804 31.8942 33.7348 31.9995 34 31.9995C34.2652 31.9995 34.5196 31.8942 34.7071 31.7066C34.8946 31.5191 35 31.2648 35 30.9995V25.4445L39 23.2558V33.9758V33.9808Z"
                    fill="#0A0A0A"
                  />
                </svg>
              </div>
              <div>
                <p className="text-base font-semibold mb-1">Out for delivery</p>
                <p className="text-sm text-gray-300">
                  Expected delivery: 21 Aug 2024
                </p>
              </div>
            </div>

            {/* Tracking History */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="border-b border-[#F5F5F5] p-2">
                <h2 className="text-base font-semibold text-gray-900 mb-6">
                  Tracking history
                </h2>
              </div>
              <div className="relative mt-2">
                {/* Vertical Line */}
                <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gray-200"></div>

                {/* Timeline Items */}
                <div className="space-y-8">
                  {/* Delivered */}
                  <div className="relative flex items-start">
                    <div className="absolute left-0 w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center z-10">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <div className="ml-10">
                      <p className="text-sm font-semibold text-gray-900 mb-1">
                        Delivered
                      </p>
                      <p className="text-xs text-gray-500 mb-2">
                        22 Aug 2024, 2:15 PM
                      </p>
                      <p className="text-sm text-gray-600">
                        All items have arrived safely.
                      </p>
                    </div>
                  </div>

                  {/* Shipped - In Transit */}
                  <div className="relative flex items-start">
                    <div className="absolute left-0 w-6 h-6 bg-black rounded-full flex items-center justify-center z-10">
                      <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                    </div>
                    <div className="ml-10">
                      <p className="text-sm font-semibold text-gray-900 mb-1">
                        Shipped - In Transit
                      </p>
                      <p className="text-xs text-gray-500 mb-2">
                        21 Aug 2024, 10:34 AM
                      </p>
                      <p className="text-sm text-gray-600 mb-2">
                        Your order is on the way via Express Shipping.
                      </p>
                      <p className="text-xs text-gray-500">
                        The package has left the distribution center. Arrival at
                        regional hub: Sarah Johnson's delivery.
                      </p>
                    </div>
                  </div>

                  {/* Preparing for Shipment */}
                  <div className="relative flex items-start">
                    <div className="absolute left-0 w-6 h-6 bg-black rounded-full flex items-center justify-center z-10">
                      <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                    </div>
                    <div className="ml-10">
                      <p className="text-sm font-semibold text-gray-900 mb-1">
                        Preparing for Shipment
                      </p>
                      <p className="text-xs text-gray-500 mb-2">
                        19 Aug 2024, 11:25 AM
                      </p>
                      <p className="text-sm text-gray-600">
                        We're carefully packing your items.
                      </p>
                    </div>
                  </div>

                  {/* Order Confirmed */}
                  <div className="relative flex items-start">
                    <div className="absolute left-0 w-6 h-6 bg-black rounded-full flex items-center justify-center z-10">
                      <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                    </div>
                    <div className="ml-10">
                      <p className="text-sm font-semibold text-gray-900 mb-1">
                        Order Confirmed
                      </p>
                      <p className="text-xs text-gray-500 mb-2">
                        18 Aug 2024, 3:41 PM
                      </p>
                      <p className="text-sm text-gray-600">
                        Your order has been confirmed.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div
              className="bg-gray-100 rounded-lg overflow-hidden"
              style={{ height: "280px" }}
            >
              <div className="relative w-full h-full">
                {/* Simplified map background */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300">
                  <img
                    src={map}
                    alt="Background"
                    className="w-full h-full object-cover opacity-40"
                  />
                </div>

                {/* Route line */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 400 280"
                >
                  <path
                    d="M80,140 Q200,100 320,140"
                    stroke="black"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    fill="none"
                  />
                </svg>

                {/* Origin marker */}
                <div
                  className="absolute"
                  style={{ left: "60px", top: "120px" }}
                >
                  <div className="relative">
                    <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                      <p className="text-xs font-semibold text-gray-900">
                        NEW YORK
                      </p>
                    </div>
                  </div>
                </div>

                {/* Destination marker */}
                <div
                  className="absolute"
                  style={{ left: "300px", top: "120px" }}
                >
                  <div className="relative">
                    <MapPin className="w-8 h-8 text-gray-900 fill-gray-900" />
                  </div>
                </div>

                {/* Delivery info */}
                <div className="absolute bottom-4 left-4 bg-white rounded-lg px-3 py-2 shadow-md">
                  <p className="text-xs text-gray-500 mb-0.5">Arriving in</p>
                  <p className="text-sm font-semibold text-gray-900">12 min</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            {/* Tracking Information */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <div className="border-b border-[#F5F5F5] p-1">
                <h3 className="text-sm font-semibold text-gray-900 mb-5">
                  Tracking information
                </h3>
              </div>
              <div className="space-y-4 mt-2">
                <div>
                  <p className="text-xs text-gray-500 mb-1.5">Carrier</p>
                  <p className="text-sm font-normal text-gray-900">
                    DHL Express
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-1.5">
                    Tracking number
                  </p>
                  <div className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-[12px]">
                    <p className="text-sm font-normal text-gray-900">
                      DHL-39201932
                    </p>
                    <button className="p-0.5 hover:bg-gray-200 rounded">
                      <Copy className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-1.5">
                    Estimated delivery
                  </p>
                  <p className="text-sm font-normal text-gray-900">
                    21 Aug 2026
                  </p>
                </div>

                <div className="pt-2 border-t border-gray-200">
                  <p className="text-xs text-gray-500 mb-1.5">
                    Track on carrier website
                  </p>
                  <a
                    href="#"
                    className="text-sm font-normal text-gray-900 underline hover:text-gray-700"
                  >
                    Visit DHL Express
                  </a>
                </div>
              </div>
            </div>

            {/* Delivery Address */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <div className="flex items-center mb-4">
                <svg
                  width="42"
                  height="42"
                  viewBox="0 0 42 42"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0 8C0 3.58172 3.58172 0 8 0H34C38.4183 0 42 3.58172 42 8V34C42 38.4183 38.4183 42 34 42H8C3.58172 42 0 38.4183 0 34V8Z"
                    fill="#FAFAFA"
                  />
                  <path
                    d="M32.375 29.125H31.5625V15.3125C31.5625 15.097 31.4769 14.8903 31.3245 14.738C31.1722 14.5856 30.9655 14.5 30.75 14.5H26.6875V12.0625C26.6875 11.847 26.6019 11.6403 26.4495 11.488C26.2972 11.3356 26.0905 11.25 25.875 11.25H16.125C15.9095 11.25 15.7028 11.3356 15.5505 11.488C15.3981 11.6403 15.3125 11.847 15.3125 12.0625V17.75H11.25C11.0345 17.75 10.8278 17.8356 10.6755 17.988C10.5231 18.1403 10.4375 18.347 10.4375 18.5625V29.125H9.625C9.40951 29.125 9.20285 29.2106 9.05048 29.363C8.8981 29.5153 8.8125 29.722 8.8125 29.9375C8.8125 30.153 8.8981 30.3597 9.05048 30.512C9.20285 30.6644 9.40951 30.75 9.625 30.75H32.375C32.5905 30.75 32.7972 30.6644 32.9495 30.512C33.1019 30.3597 33.1875 30.153 33.1875 29.9375C33.1875 29.722 33.1019 29.5153 32.9495 29.363C32.7972 29.2106 32.5905 29.125 32.375 29.125ZM12.0625 19.375H16.125C16.3405 19.375 16.5472 19.2894 16.6995 19.137C16.8519 18.9847 16.9375 18.778 16.9375 18.5625V12.875H25.0625V15.3125C25.0625 15.528 25.1481 15.7347 25.3005 15.887C25.4528 16.0394 25.6595 16.125 25.875 16.125H29.9375V29.125H23.4375V25.0625C23.4375 24.847 23.3519 24.6403 23.1995 24.488C23.0472 24.3356 22.8405 24.25 22.625 24.25H19.375C19.1595 24.25 18.9528 24.3356 18.8005 24.488C18.6481 24.6403 18.5625 24.847 18.5625 25.0625V29.125H12.0625V19.375ZM21.8125 29.125H20.1875V25.875H21.8125V29.125ZM19.375 15.3125C19.375 15.097 19.4606 14.8903 19.613 14.738C19.7653 14.5856 19.972 14.5 20.1875 14.5H21.8125C22.028 14.5 22.2347 14.5856 22.387 14.738C22.5394 14.8903 22.625 15.097 22.625 15.3125C22.625 15.528 22.5394 15.7347 22.387 15.887C22.2347 16.0394 22.028 16.125 21.8125 16.125H20.1875C19.972 16.125 19.7653 16.0394 19.613 15.887C19.4606 15.7347 19.375 15.528 19.375 15.3125ZM19.375 18.5625C19.375 18.347 19.4606 18.1403 19.613 17.988C19.7653 17.8356 19.972 17.75 20.1875 17.75H21.8125C22.028 17.75 22.2347 17.8356 22.387 17.988C22.5394 18.1403 22.625 18.347 22.625 18.5625C22.625 18.778 22.5394 18.9847 22.387 19.137C22.2347 19.2894 22.028 19.375 21.8125 19.375H20.1875C19.972 19.375 19.7653 19.2894 19.613 19.137C19.4606 18.9847 19.375 18.778 19.375 18.5625ZM25.0625 18.5625C25.0625 18.347 25.1481 18.1403 25.3005 17.988C25.4528 17.8356 25.6595 17.75 25.875 17.75H27.5C27.7155 17.75 27.9222 17.8356 28.0745 17.988C28.2269 18.1403 28.3125 18.347 28.3125 18.5625C28.3125 18.778 28.2269 18.9847 28.0745 19.137C27.9222 19.2894 27.7155 19.375 27.5 19.375H25.875C25.6595 19.375 25.4528 19.2894 25.3005 19.137C25.1481 18.9847 25.0625 18.778 25.0625 18.5625ZM16.9375 21.8125C16.9375 22.028 16.8519 22.2347 16.6995 22.387C16.5472 22.5394 16.3405 22.625 16.125 22.625H14.5C14.2845 22.625 14.0778 22.5394 13.9255 22.387C13.7731 22.2347 13.6875 22.028 13.6875 21.8125C13.6875 21.597 13.7731 21.3903 13.9255 21.238C14.0778 21.0856 14.2845 21 14.5 21H16.125C16.3405 21 16.5472 21.0856 16.6995 21.238C16.8519 21.3903 16.9375 21.597 16.9375 21.8125ZM16.9375 25.0625C16.9375 25.278 16.8519 25.4847 16.6995 25.637C16.5472 25.7894 16.3405 25.875 16.125 25.875H14.5C14.2845 25.875 14.0778 25.7894 13.9255 25.637C13.7731 25.4847 13.6875 25.278 13.6875 25.0625C13.6875 24.847 13.7731 24.6403 13.9255 24.488C14.0778 24.3356 14.2845 24.25 14.5 24.25H16.125C16.3405 24.25 16.5472 24.3356 16.6995 24.488C16.8519 24.6403 16.9375 24.847 16.9375 25.0625ZM19.375 21.8125C19.375 21.597 19.4606 21.3903 19.613 21.238C19.7653 21.0856 19.972 21 20.1875 21H21.8125C22.028 21 22.2347 21.0856 22.387 21.238C22.5394 21.3903 22.625 21.597 22.625 21.8125C22.625 22.028 22.5394 22.2347 22.387 22.387C22.2347 22.5394 22.028 22.625 21.8125 22.625H20.1875C19.972 22.625 19.7653 22.5394 19.613 22.387C19.4606 22.2347 19.375 22.028 19.375 21.8125ZM25.0625 21.8125C25.0625 21.597 25.1481 21.3903 25.3005 21.238C25.4528 21.0856 25.6595 21 25.875 21H27.5C27.7155 21 27.9222 21.0856 28.0745 21.238C28.2269 21.3903 28.3125 21.597 28.3125 21.8125C28.3125 22.028 28.2269 22.2347 28.0745 22.387C27.9222 22.5394 27.7155 22.625 27.5 22.625H25.875C25.6595 22.625 25.4528 22.5394 25.3005 22.387C25.1481 22.2347 25.0625 22.028 25.0625 21.8125ZM25.0625 25.0625C25.0625 24.847 25.1481 24.6403 25.3005 24.488C25.4528 24.3356 25.6595 24.25 25.875 24.25H27.5C27.7155 24.25 27.9222 24.3356 28.0745 24.488C28.2269 24.6403 28.3125 24.847 28.3125 25.0625C28.3125 25.278 28.2269 25.4847 28.0745 25.637C27.9222 25.7894 27.7155 25.875 27.5 25.875H25.875C25.6595 25.875 25.4528 25.7894 25.3005 25.637C25.1481 25.4847 25.0625 25.278 25.0625 25.0625Z"
                    fill="#0A0A0A"
                  />
                </svg>

                {/* <h3 className="text-sm font-semibold text-gray-900">
                  Delivery address
                </h3> */}
              </div>

              <div className="text-sm text-gray-900 leading-relaxed">
                <p className="font-semibold mb-1">Sarah Johnson</p>
                <p className="text-gray-600">123 Main Street, Apartment 4B</p>
                <p className="text-gray-600">New York, 10001</p>
                <p className="text-gray-600 mt-2">+1 (555) 123-4567</p>
              </div>
            </div>

            {/* Contact Support */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <div className="space-y-3">
                <button className="flex gap-2 w-[300px] items-center px-4 py-2 border border-[#E5E5E5] text-sm font-medium rounded-lg transition">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M20.8472 14.8554L16.4306 12.8764L16.4184 12.8707C16.1892 12.7727 15.939 12.7333 15.6907 12.7562C15.4424 12.7792 15.2037 12.8636 14.9963 13.002C14.9718 13.0181 14.9484 13.0357 14.9259 13.0545L12.6441 14.9998C11.1984 14.2976 9.70595 12.8164 9.00376 11.3895L10.9519 9.07294C10.9706 9.0495 10.9884 9.02606 11.0053 9.00075C11.1407 8.79384 11.2229 8.55667 11.2445 8.31035C11.2661 8.06402 11.2264 7.81618 11.1291 7.58887V7.57762L9.14438 3.15356C9.0157 2.85662 8.79444 2.60926 8.51362 2.44841C8.2328 2.28756 7.9075 2.22184 7.58626 2.26106C6.31592 2.42822 5.14986 3.05209 4.30588 4.01615C3.4619 4.98021 2.99771 6.21852 3.00001 7.49981C3.00001 14.9436 9.05626 20.9998 16.5 20.9998C17.7813 21.0021 19.0196 20.5379 19.9837 19.6939C20.9477 18.85 21.5716 17.6839 21.7388 16.4136C21.7781 16.0924 21.7125 15.7672 21.5518 15.4864C21.3911 15.2056 21.144 14.9843 20.8472 14.8554ZM16.5 19.4998C13.3185 19.4963 10.2682 18.2309 8.01856 15.9813C5.76888 13.7316 4.50348 10.6813 4.50001 7.49981C4.49648 6.58433 4.82631 5.69887 5.42789 5.00879C6.02947 4.3187 6.86167 3.87118 7.76907 3.74981C7.7687 3.75355 7.7687 3.75732 7.76907 3.76106L9.73782 8.16731L7.80001 10.4867C7.78034 10.5093 7.76247 10.5335 7.74657 10.5589C7.60549 10.7754 7.52273 11.0246 7.5063 11.2825C7.48988 11.5404 7.54035 11.7981 7.65282 12.0307C8.5022 13.7679 10.2525 15.5051 12.0084 16.3536C12.2428 16.465 12.502 16.5137 12.7608 16.495C13.0196 16.4762 13.2692 16.3907 13.485 16.2467C13.5091 16.2305 13.5322 16.2129 13.5544 16.1942L15.8334 14.2498L20.2397 16.2232C20.2397 16.2232 20.2472 16.2232 20.25 16.2232C20.1301 17.1319 19.6833 17.9658 18.9931 18.5689C18.3028 19.172 17.4166 19.5029 16.5 19.4998Z"
                      fill="#0A0A0A"
                    />
                  </svg>

                  <span>1-800-CALL-DHL</span>
                </button>

                <button className="flex gap-2 w-[300px] items-center px-4 py-2 border border-[#E5E5E5] text-sm font-medium rounded-lg transition">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M21 4.5H3C2.80109 4.5 2.61032 4.57902 2.46967 4.71967C2.32902 4.86032 2.25 5.05109 2.25 5.25V18C2.25 18.3978 2.40804 18.7794 2.68934 19.0607C2.97064 19.342 3.35218 19.5 3.75 19.5H20.25C20.6478 19.5 21.0294 19.342 21.3107 19.0607C21.592 18.7794 21.75 18.3978 21.75 18V5.25C21.75 5.05109 21.671 4.86032 21.5303 4.71967C21.3897 4.57902 21.1989 4.5 21 4.5ZM19.0716 6L12 12.4828L4.92844 6H19.0716ZM20.25 18H3.75V6.95531L11.4928 14.0531C11.6312 14.1801 11.8122 14.2506 12 14.2506C12.1878 14.2506 12.3688 14.1801 12.5072 14.0531L20.25 6.95531V18Z"
                      fill="#0A0A0A"
                    />
                  </svg>

                  <span>support@dhl.com</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
