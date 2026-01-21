import React from "react";
import bag from "../assets/images/products/bag.png";
import bag1 from "../assets/images/products/bag1.png";
import TopBar from "../components/layout/TopBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

export default function MyOrdersPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <TopBar />
      <Navbar />

      {/* CONTENT */}
      <main className="flex-1 py-10">
        <div className="w-full xl:w-[1232px] mx-auto px-4 xl:px-0">
          {/* Breadcrumb */}
          <p className="text-xs text-gray-400 mb-6">
            Home <span className="mx-1">/</span> My Orders
          </p>

          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-8 gap-4">
            <h1 className="text-[24px] font-semibold text-gray-900">
              My Orders
            </h1>

            <div className="relative w-full sm:w-[260px] bg-[#FAFAFA]">
              <input
                placeholder="Search orders..."
                className="w-full border border-gray-200 rounded-md pl-9 pr-3 py-2 text-sm outline-none focus:ring-1 focus:ring-black"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <mask id="path-1-inside-1_11197_2049" fill="white">
                    <path d="M16.1479 15.3519L12.6273 11.8321C13.6477 10.6071 14.1566 9.03577 14.048 7.44512C13.9394 5.85447 13.2217 4.36692 12.0443 3.29193C10.8668 2.21693 9.32029 1.63725 7.72635 1.67348C6.13241 1.7097 4.6138 2.35904 3.48642 3.48642C2.35904 4.6138 1.7097 6.13241 1.67348 7.72635C1.63725 9.32029 2.21693 10.8668 3.29193 12.0443C4.36692 13.2217 5.85447 13.9394 7.44512 14.048C9.03577 14.1566 10.6071 13.6477 11.8321 12.6273L15.3519 16.1479C15.4042 16.2001 15.4663 16.2416 15.5345 16.2699C15.6028 16.2982 15.676 16.3127 15.7499 16.3127C15.8238 16.3127 15.897 16.2982 15.9653 16.2699C16.0336 16.2416 16.0956 16.2001 16.1479 16.1479C16.2001 16.0956 16.2416 16.0336 16.2699 15.9653C16.2982 15.897 16.3127 15.8238 16.3127 15.7499C16.3127 15.676 16.2982 15.6028 16.2699 15.5345C16.2416 15.4663 16.2001 15.4042 16.1479 15.3519ZM2.81242 7.87492C2.81242 6.87365 3.10933 5.89487 3.6656 5.06234C4.22188 4.22982 5.01253 3.58094 5.93758 3.19778C6.86263 2.81461 7.88053 2.71435 8.86256 2.90969C9.84459 3.10503 10.7466 3.58718 11.4546 4.29519C12.1626 5.00319 12.6448 5.90524 12.8401 6.88727C13.0355 7.8693 12.9352 8.8872 12.5521 9.81225C12.1689 10.7373 11.52 11.528 10.6875 12.0842C9.85497 12.6405 8.87618 12.9374 7.87492 12.9374C6.53271 12.9359 5.24591 12.4021 4.29683 11.453C3.34775 10.5039 2.81391 9.21712 2.81242 7.87492Z" />
                  </mask>
                  <path
                    d="M16.1479 15.3519L12.6273 11.8321C13.6477 10.6071 14.1566 9.03577 14.048 7.44512C13.9394 5.85447 13.2217 4.36692 12.0443 3.29193C10.8668 2.21693 9.32029 1.63725 7.72635 1.67348C6.13241 1.7097 4.6138 2.35904 3.48642 3.48642C2.35904 4.6138 1.7097 6.13241 1.67348 7.72635C1.63725 9.32029 2.21693 10.8668 3.29193 12.0443C4.36692 13.2217 5.85447 13.9394 7.44512 14.048C9.03577 14.1566 10.6071 13.6477 11.8321 12.6273L15.3519 16.1479C15.4042 16.2001 15.4663 16.2416 15.5345 16.2699C15.6028 16.2982 15.676 16.3127 15.7499 16.3127C15.8238 16.3127 15.897 16.2982 15.9653 16.2699C16.0336 16.2416 16.0956 16.2001 16.1479 16.1479C16.2001 16.0956 16.2416 16.0336 16.2699 15.9653C16.2982 15.897 16.3127 15.8238 16.3127 15.7499C16.3127 15.676 16.2982 15.6028 16.2699 15.5345C16.2416 15.4663 16.2001 15.4042 16.1479 15.3519ZM2.81242 7.87492C2.81242 6.87365 3.10933 5.89487 3.6656 5.06234C4.22188 4.22982 5.01253 3.58094 5.93758 3.19778C6.86263 2.81461 7.88053 2.71435 8.86256 2.90969C9.84459 3.10503 10.7466 3.58718 11.4546 4.29519C12.1626 5.00319 12.6448 5.90524 12.8401 6.88727C13.0355 7.8693 12.9352 8.8872 12.5521 9.81225C12.1689 10.7373 11.52 11.528 10.6875 12.0842C9.85497 12.6405 8.87618 12.9374 7.87492 12.9374C6.53271 12.9359 5.24591 12.4021 4.29683 11.453C3.34775 10.5039 2.81391 9.21712 2.81242 7.87492Z"
                    fill="#0A0A0A"
                  />
                  <path
                    d="M16.1479 15.3519L17.5621 13.9377L17.562 13.9376L16.1479 15.3519ZM12.6273 11.8321L11.0906 10.5521L9.92183 11.9553L11.2133 13.2465L12.6273 11.8321ZM11.8321 12.6273L13.2465 11.2133L11.9553 9.92183L10.5521 11.0906L11.8321 12.6273ZM15.3519 16.1479L13.9376 17.562L13.9377 17.5621L15.3519 16.1479ZM16.3127 15.7499H18.3127H16.3127ZM2.81242 7.87492H0.812415L0.812418 7.87713L2.81242 7.87492ZM7.87492 12.9374L7.8727 14.9374H7.87492V12.9374ZM16.1479 15.3519L17.562 13.9376L14.0414 10.4177L12.6273 11.8321L11.2133 13.2465L14.7338 16.7663L16.1479 15.3519ZM12.6273 11.8321L14.1641 13.1121C15.5139 11.4916 16.187 9.41305 16.0433 7.30889L14.048 7.44512L12.0526 7.58135C12.1261 8.65849 11.7816 9.72252 11.0906 10.5521L12.6273 11.8321ZM14.048 7.44512L16.0433 7.30889C15.8997 5.20473 14.9503 3.23696 13.3928 1.81493L12.0443 3.29193L10.6958 4.76893C11.4931 5.49689 11.9791 6.50421 12.0526 7.58135L14.048 7.44512ZM12.0443 3.29193L13.3928 1.81493C11.8352 0.39289 9.78942 -0.373927 7.68091 -0.326008L7.72635 1.67348L7.77179 3.67296C8.85116 3.64843 9.89844 4.04097 10.6958 4.76893L12.0443 3.29193ZM7.72635 1.67348L7.68091 -0.326008C5.5724 -0.278088 3.56353 0.580878 2.07221 2.07221L3.48642 3.48642L4.90063 4.90063C5.66406 4.13721 6.69242 3.69749 7.77179 3.67296L7.72635 1.67348ZM3.48642 3.48642L2.07221 2.07221C0.580878 3.56353 -0.278088 5.5724 -0.326008 7.68091L1.67348 7.72635L3.67296 7.77179C3.69749 6.69242 4.13721 5.66406 4.90063 4.90063L3.48642 3.48642ZM1.67348 7.72635L-0.326008 7.68091C-0.373927 9.78942 0.39289 11.8352 1.81493 13.3928L3.29193 12.0443L4.76893 10.6958C4.04097 9.89844 3.64843 8.85116 3.67296 7.77179L1.67348 7.72635ZM3.29193 12.0443L1.81493 13.3928C3.23696 14.9503 5.20473 15.8997 7.30889 16.0433L7.44512 14.048L7.58135 12.0526C6.50421 11.9791 5.49689 11.4931 4.76893 10.6958L3.29193 12.0443ZM7.44512 14.048L7.30889 16.0433C9.41305 16.187 11.4916 15.5139 13.1121 14.1641L11.8321 12.6273L10.5521 11.0906C9.72252 11.7816 8.65849 12.1261 7.58135 12.0526L7.44512 14.048ZM11.8321 12.6273L10.4177 14.0414L13.9376 17.562L15.3519 16.1479L16.7663 14.7338L13.2465 11.2133L11.8321 12.6273ZM15.3519 16.1479L13.9377 17.5621C14.1757 17.8001 14.4582 17.9889 14.7692 18.1176L15.5345 16.2699L16.2999 14.4221C16.4743 14.4943 16.6327 14.6002 16.7662 14.7337L15.3519 16.1479ZM15.5345 16.2699L14.7692 18.1176C15.0801 18.2464 15.4133 18.3127 15.7499 18.3127V16.3127V14.3127C15.9387 14.3127 16.1256 14.3499 16.2999 14.4221L15.5345 16.2699ZM15.7499 16.3127V18.3127C16.0865 18.3127 16.4197 18.2464 16.7307 18.1176L15.9653 16.2699L15.1999 14.4221C15.3743 14.3499 15.5612 14.3127 15.7499 14.3127V16.3127ZM15.9653 16.2699L16.7307 18.1176C17.0416 17.9889 17.3241 17.8001 17.5621 17.5621L16.1479 16.1479L14.7337 14.7337C14.8671 14.6002 15.0256 14.4943 15.1999 14.4221L15.9653 16.2699ZM16.1479 16.1479L17.5621 17.5621C17.8001 17.3241 17.9889 17.0416 18.1176 16.7307L16.2699 15.9653L14.4221 15.1999C14.4943 15.0256 14.6002 14.8671 14.7337 14.7337L16.1479 16.1479ZM16.2699 15.9653L18.1176 16.7307C18.2464 16.4197 18.3127 16.0865 18.3127 15.7499H16.3127H14.3127C14.3127 15.5612 14.3499 15.3743 14.4221 15.1999L16.2699 15.9653ZM16.3127 15.7499H18.3127C18.3127 15.4133 18.2464 15.0801 18.1176 14.7692L16.2699 15.5345L14.4221 16.2999C14.3499 16.1256 14.3127 15.9387 14.3127 15.7499H16.3127ZM16.2699 15.5345L18.1176 14.7692C17.9889 14.4582 17.8001 14.1757 17.5621 13.9377L16.1479 15.3519L14.7337 16.7662C14.6002 16.6327 14.4943 16.4743 14.4221 16.2999L16.2699 15.5345ZM2.81242 7.87492H4.81242C4.81242 7.26921 4.99203 6.67711 5.32854 6.17348L3.6656 5.06234L2.00266 3.9512C1.22662 5.11262 0.812416 6.47809 0.812416 7.87492H2.81242ZM3.6656 5.06234L5.32854 6.17348C5.66505 5.66986 6.14335 5.27733 6.70295 5.04554L5.93758 3.19778L5.17221 1.35002C3.88171 1.88456 2.7787 2.78978 2.00266 3.9512L3.6656 5.06234ZM5.93758 3.19778L6.70295 5.04554C7.26255 4.81374 7.87831 4.75309 8.47238 4.87126L8.86256 2.90969L9.25274 0.94812C7.88275 0.675612 6.46272 0.815473 5.17221 1.35002L5.93758 3.19778ZM8.86256 2.90969L8.47238 4.87126C9.06645 4.98943 9.61213 5.2811 10.0404 5.7094L11.4546 4.29519L12.8689 2.88097C11.8811 1.89327 10.6227 1.22063 9.25274 0.94812L8.86256 2.90969ZM11.4546 4.29519L10.0404 5.7094C10.4687 6.1377 10.7604 6.68339 10.8786 7.27745L12.8401 6.88727L14.8017 6.49709C14.5292 5.1271 13.8566 3.86868 12.8689 2.88097L11.4546 4.29519ZM12.8401 6.88727L10.8786 7.27745C10.9967 7.87152 10.9361 8.48729 10.7043 9.04688L12.5521 9.81225L14.3998 10.5776C14.9344 9.28712 15.0742 7.86708 14.8017 6.49709L12.8401 6.88727ZM12.5521 9.81225L10.7043 9.04688C10.4725 9.60648 10.08 10.0848 9.57635 10.4213L10.6875 12.0842L11.7986 13.7472C12.9601 12.9711 13.8653 11.8681 14.3998 10.5776L12.5521 9.81225ZM10.6875 12.0842L9.57635 10.4213C9.07273 10.7578 8.48062 10.9374 7.87492 10.9374V12.9374V14.9374C9.27175 14.9374 10.6372 14.5232 11.7986 13.7472L10.6875 12.0842ZM7.87492 12.9374L7.87713 10.9374C7.0646 10.9365 6.2856 10.6133 5.71105 10.0388L4.29683 11.453L2.88262 12.8672C4.20623 14.1908 6.00083 14.9353 7.8727 14.9374L7.87492 12.9374ZM4.29683 11.453L5.71105 10.0388C5.1365 9.46424 4.81332 8.68524 4.81242 7.8727L2.81242 7.87492L0.812418 7.87713C0.814494 9.749 1.55901 11.5436 2.88262 12.8672L4.29683 11.453Z"
                    fill="#0A0A0A"
                    mask="url(#path-1-inside-1_11197_2049)"
                  />
                </svg>
              </span>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-8 text-sm border-b border-gray-200 pb-3 mb-8 overflow-x-auto">
            <button className="font-medium text-black border-b-2 border-black pb-2 whitespace-nowrap">
              All Orders <span className="ml-1 text-xs">(8)</span>
            </button>
            <button className="text-gray-400 whitespace-nowrap">
              To pay (3)
            </button>
            <button className="text-gray-400 whitespace-nowrap">
              Shipped (3)
            </button>
            <button className="text-gray-400 whitespace-nowrap">
              Delivered (3)
            </button>
            <button className="text-gray-400 whitespace-nowrap">
              Cancelled
            </button>
          </div>

          {/* ================= ORDER CARD 1 ================= */}
          <div className="border border-gray-200 rounded-md mb-6">
            {/* Header */}
            <div className="flex justify-between items-center bg-[#FAFAFA] px-6 py-4 border-b border-[#E5E5E5]">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Order #RECA83HKL9
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Placed on 12 Aug 2024
                </p>
              </div>

              <span className="text-xs border  border-[#E5E5E5] px-3 py-1 rounded">
                In Transit
              </span>
            </div>

            {/* Items */}
            <div className="px-6 py-5 space-y-5">
              <div className="flex gap-4">
                <img
                  src={bag}
                  alt=""
                  className="w-14 h-14 rounded bg-gray-100"
                />
                <div>
                  <p className="text-xs font-semibold uppercase text-gray-900">
                    CELINE
                  </p>
                  <p className="text-sm text-gray-600 leading-snug">
                    Celine Classic Box in Polished Calfskin
                    <br />
                    Black, S
                  </p>
                  <p className="text-xs text-gray-400 mt-1">Qty: 1</p>
                </div>
              </div>

              <div className="flex gap-4">
                <img
                  src={bag1}
                  alt=""
                  className="w-14 h-14 rounded bg-gray-100"
                />
                <div>
                  <p className="text-xs font-semibold uppercase text-gray-900">
                    SAINT LAURENT
                  </p>
                  <p className="text-sm text-gray-600 leading-snug">
                    Sac de Jour in Structured Leather
                    <br />
                    Charcoal, Medium
                  </p>
                  <p className="text-xs text-gray-400 mt-1">Qty: 1</p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 px-6 py-4 border-t  border-[#E5E5E5]">
              <p className="text-sm font-semibold text-gray-900">$18,300</p>

              <div className="flex gap-3">
                <button
                  onClick={() => navigate("/cart")}
                className="bg-black text-white px-5 py-2 rounded-md text-sm hover:bg-gray-800 transition">
                  Track Order
                </button>
                <button
                  onClick={() => navigate("/orderconfirmation")}
                className="border border-gray-300 px-5 py-2 rounded-md text-sm hover:bg-gray-50 transition">
                  View Details
                </button>
              </div>
            </div>
          </div>

          {/* ================= ORDER CARD 2 ================= */}
          <div className="border border-gray-200 rounded-md">
            <div className="flex justify-between items-center bg-[#FAFAFA] px-6 py-4 border-b border-[#E5E5E5]">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Order #RECA83HKL9
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Placed on 12 Aug 2024
                </p>
              </div>

              <span className="text-xs text-green-600 border border-[#E5E5E5] px-3 py-1 rounded">
                Completed
              </span>
            </div>

            <div className="px-6 py-5">
              <div className="flex gap-4">
                <img
                  src={bag1}
                  alt=""
                  className="w-14 h-14 rounded bg-gray-100"
                />
                <div>
                  <p className="text-xs font-semibold uppercase text-gray-900">
                    SAINT LAURENT
                  </p>
                  <p className="text-sm text-gray-600 leading-snug">
                    Sac de Jour in Structured Leather
                    <br />
                    Charcoal, Medium
                  </p>
                  <p className="text-xs text-gray-400 mt-1">Qty: 1</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 px-6 py-4 border-t border-[#E5E5E5]">
              <p className="text-sm font-semibold text-gray-900">$5,840</p>

              <div className="flex gap-3">
                 <button 
                  onClick={() => navigate("/RequestReturn")}
                className="bg-black text-white px-5 py-2 rounded-md text-sm hover:bg-gray-800 transition">
                Return product
                </button>
                <button 
                  onClick={() => navigate("/cart")}
                className="bg-black text-white px-5 py-2 rounded-md text-sm hover:bg-gray-800 transition">
                  Buy again
                </button>
                <button 
                  onClick={() => navigate("/orderconfirmation")}
                className="border border-gray-300 px-5 py-2 rounded-md text-sm hover:bg-gray-50 transition">
                  View Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
