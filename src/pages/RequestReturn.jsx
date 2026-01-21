import React, { useState } from "react";
import bag from "../assets/images/products/bag.png";
import TopBar from "../components/layout/TopBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

export default function RequestReturn() {
    const navigate = useNavigate();

  const [photos, setPhotos] = useState([]);

  return (
    <div className="min-h-screen bg-white">
        <TopBar />
        <Navbar />
      {/* HEADER */}
      <div className="border-b border-[#E5E5E5]">
        <div className="mx-auto max-w-[1200px] px-4 md:px-6 py-5 md:py-6">
          <h1 className="text-[22px] md:text-[24px] font-semibold text-[#111827]">
            Request a return
          </h1>
          <p className="text-[14px] text-[#6B7280] mt-1">
            Tell us why you’d like to return this item
          </p>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div
        className="
          mx-auto max-w-[1200px]
          px-4 md:px-6 py-6 md:py-10
          grid grid-cols-1 lg:grid-cols-[1fr_380px]
          gap-6 lg:gap-10
        "
      >
        {/* LEFT SECTION */}
        <div className="space-y-6">
          {/* ITEM TO RETURN */}
          <div className="border border-[#E5E5E5] rounded-lg bg-white">
            <div className="px-5 py-4 flex items-center gap-2">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M20.97 6.2017L12.72 1.68764C12.4996 1.56584 12.2518 1.50195 12 1.50195C11.7482 1.50195 11.5004 1.56584 11.28 1.68764L3.03 6.20358C2.7944 6.33249 2.59772 6.52229 2.46052 6.75316C2.32331 6.98404 2.25061 7.24751 2.25 7.51608V16.4823C2.25061 16.7509 2.32331 17.0144 2.46052 17.2452C2.59772 17.4761 2.7944 17.6659 3.03 17.7948L11.28 22.3108C11.5004 22.4326 11.7482 22.4964 12 22.4964C12.2518 22.4964 12.4996 22.4326 12.72 22.3108L20.97 17.7948C21.2056 17.6659 21.4023 17.4761 21.5395 17.2452C21.6767 17.0144 21.7494 16.7509 21.75 16.4823V7.51701C21.7499 7.24797 21.6774 6.98391 21.5402 6.7525C21.403 6.52108 21.206 6.33084 20.97 6.2017ZM12 3.00014L19.5319 7.12514L16.7409 8.65326L9.20813 4.52826L12 3.00014ZM12 11.2501L4.46812 7.12514L7.64625 5.38514L15.1781 9.51014L12 11.2501ZM3.75 8.43764L11.25 12.542V20.5848L3.75 16.4833V8.43764ZM20.25 16.4795L12.75 20.5848V12.5458L15.75 10.9042V14.2501C15.75 14.4491 15.829 14.6398 15.9697 14.7805C16.1103 14.9211 16.3011 15.0001 16.5 15.0001C16.6989 15.0001 16.8897 14.9211 17.0303 14.7805C17.171 14.6398 17.25 14.4491 17.25 14.2501V10.083L20.25 8.43764V16.4786V16.4795Z"
                  fill="#0A0A0A"
                />
              </svg>

              <span className="text-[14px] font-medium">Item to return</span>
            </div>

            <div className="px-5 py-4 flex gap-4">
              <img
                src={bag}
                alt="product"
                className="w-[64px] h-[64px] rounded object-cover"
              />
              <div>
                <p className="text-[12px] font-medium">CELINE</p>
                <p className="text-[14px] text-[#111827] leading-5">
                  Celine Classic Box in Polished Calfskin
                </p>
                <p className="text-[12px] text-[#6B7280] mt-1">Black, S</p>
                <p className="text-[12px] text-[#6B7280]">
                  Order #RCL-28491, 12 Aug 2024
                </p>
              </div>
            </div>
          </div>

          {/* REASON */}
          <div className="border border-[#E5E5E5] rounded-lg bg-white">
            <div className="px-5 py-4">
              <p className="text-[14px] font-medium">
                Reason for return <span className="text-red-500">*</span>
              </p>
            </div>
            <div className="px-5 py-4">
              <select className="w-full h-[44px] border rounded-lg px-4 text-[14px]">
                <option>Select a reason</option>
                <option>Damaged item</option>
                <option>Wrong item received</option>
                <option>Not as described</option>
              </select>
            </div>
          </div>

          {/* DETAILS */}
          <div className="border border-[#E5E5E5] rounded-lg bg-white">
            <div className="px-5 py-4">
              <p className="text-[14px] font-medium">
                Details <span className="text-red-500">*</span>
              </p>
            </div>
            <div className="px-5 py-4">
              <textarea
                className="w-full h-[120px] border border-[#E5E5E5] rounded-lg px-4 py-3 text-[14px] resize-none"
                placeholder="Explain the issue (e.g., stitching came loose, color different from photos...)"
                maxLength={300}
              />
              <p className="text-[12px] text-[#6B7280] mt-1">0/300</p>
            </div>
          </div>

          {/* PHOTOS */}
          <div className="border border-[#E5E5E5] rounded-lg bg-white">
            <div className="px-5 py-4">
              <p className="text-[14px] font-medium">Photos (optional)</p>
            </div>
            <div className="px-5 py-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
              <label className="w-[120px] h-[120px] bg-[#FAFAFA] border border-dashed rounded-lg flex flex-col items-center justify-center cursor-pointer">
                <input type="file" className="hidden" />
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
                    d="M30.75 22.6256V29.1256C30.75 29.3411 30.6644 29.5478 30.512 29.7002C30.3597 29.8525 30.153 29.9381 29.9375 29.9381H12.0625C11.847 29.9381 11.6403 29.8525 11.488 29.7002C11.3356 29.5478 11.25 29.3411 11.25 29.1256V22.6256C11.25 22.4102 11.3356 22.2035 11.488 22.0511C11.6403 21.8987 11.847 21.8131 12.0625 21.8131C12.278 21.8131 12.4847 21.8987 12.637 22.0511C12.7894 22.2035 12.875 22.4102 12.875 22.6256V28.3131H29.125V22.6256C29.125 22.4102 29.2106 22.2035 29.363 22.0511C29.5153 21.8987 29.722 21.8131 29.9375 21.8131C30.153 21.8131 30.3597 21.8987 30.512 22.0511C30.6644 22.2035 30.75 22.4102 30.75 22.6256ZM17.5123 15.888L20.1875 13.2118V22.6256C20.1875 22.8411 20.2731 23.0478 20.4255 23.2002C20.5778 23.3525 20.7845 23.4381 21 23.4381C21.2155 23.4381 21.4222 23.3525 21.5745 23.2002C21.7269 23.0478 21.8125 22.8411 21.8125 22.6256V13.2118L24.4877 15.888C24.6401 16.0404 24.8469 16.1261 25.0625 16.1261C25.2781 16.1261 25.4849 16.0404 25.6373 15.888C25.7898 15.7355 25.8755 15.5287 25.8755 15.3131C25.8755 15.0975 25.7898 14.8908 25.6373 14.7383L21.5748 10.6758C21.4994 10.6003 21.4098 10.5403 21.3111 10.4994C21.2125 10.4585 21.1068 10.4375 21 10.4375C20.8932 10.4375 20.7875 10.4585 20.6889 10.4994C20.5902 10.5403 20.5006 10.6003 20.4252 10.6758L16.3627 14.7383C16.2102 14.8908 16.1245 15.0975 16.1245 15.3131C16.1245 15.5287 16.2102 15.7355 16.3627 15.888C16.5151 16.0404 16.7219 16.1261 16.9375 16.1261C17.1531 16.1261 17.3599 16.0404 17.5123 15.888Z"
                    fill="#0A0A0A"
                  />
                </svg>

                <p className="text-[12px] text-[#6B7280]">Add Photos</p>
              </label>
            </div>
          </div>

          {/* RETURN METHOD */}
          <div className="border border-[#E5E5E5] rounded-lg bg-white">
            <div className="px-5 py-4">
              <p className="text-[14px] font-medium">
                Return method <span className="text-red-500">*</span>
              </p>
            </div>
            <div className="px-5 py-4 space-y-3">
              <label className="border rounded-lg p-4 flex gap-3 cursor-pointer">
                <input type="radio" name="return" defaultChecked />
                <div>
                  <p className="text-[14px] font-medium">
                    Pickup from your address
                  </p>
                  <p className="text-[12px] text-[#6B7280]">
                    Free · Next business day
                  </p>
                </div>
              </label>

              <label className="border rounded-lg p-4 flex gap-3 cursor-pointer">
                <input type="radio" name="return" />
                <div>
                  <p className="text-[14px] font-medium">Drop off at courier</p>
                  <p className="text-[12px] text-[#6B7280]">
                    Free · Multiple locations
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* REFUND TO */}
          <div className="border border-[#E5E5E5] rounded-lg bg-white">
            <div className="px-5 py-4">
              <p className="text-[14px] font-medium">Refund to</p>
            </div>
            <div className="px-5 py-4 space-y-3">
              <label className="border rounded-lg p-4 flex gap-3 cursor-pointer">
                <input type="radio" name="refund" defaultChecked />
                <div>
                  <p className="text-[14px] font-medium">Original payment</p>
                  <p className="text-[12px] text-[#6B7280]">
                    Visa ****4242 · 5–7 days
                  </p>
                </div>
              </label>

              <label className="border rounded-lg p-4 flex justify-between items-center cursor-pointer">
                <div className="flex gap-3">
                  <input type="radio" name="refund" />
                  <div>
                    <p className="text-[14px] font-medium">Store credit</p>
                    <p className="text-[12px] text-[#6B7280]">Instant refund</p>
                  </div>
                </div>
                <span className="w-[90px] h-[28px] flex items-center justify-center text-[10px] bg-black text-white rounded">
                  +5% bonus
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* RIGHT SUMMARY */}
        <div className="space-y-6 lg:sticky lg:top-6 order-last lg:order-none">
          {/* SUMMARY */}
          <div className="border border-[#F5F5F5] rounded-lg bg-[#FAFAFA]">
            <div className="px-6 py-4 border-b border-[#E5E5E5]">
              <p className="text-[14px] font-medium">Refund summary</p>
            </div>
            <div className="px-6 py-4 space-y-4 text-[14px]">
              <div className="flex justify-between text-[#6B7280]">
                <span>Item price</span>
                <span className="text-[#111827]">$18,300</span>
              </div>
              <div className="flex justify-between text-[#6B7280]">
                <span>Return shipping</span>
                <span className="text-[#10B981] font-medium">FREE</span>
              </div>
              <div className="border-t border-[#E5E5E5] pt-4 flex justify-between">
                <span className="font-medium">Refund amount</span>
                <span className="font-semibold text-[16px]">$19,764</span>
              </div>
            </div>
          </div>

          {/* POLICY */}
          <div className="border border-[#F5F5F5] rounded-lg bg-[#FAFAFA]">
            <div className="px-6 py-4 border-b border-[#E5E5E5]">
              <p className="text-[14px] font-medium">Return policy</p>
            </div>
            <div className="px-6 py-4 text-[12px] text-[#6B7280]">
              <ul className="list-disc ml-4 space-y-2">
                <li>Items must be returned within 14 days</li>
                <li>Products must be unused with all tags</li>
                <li>Packaging & authenticity included</li>
                <li>Refunds processed in 5–7 days</li>
              </ul>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-col md:flex-row gap-3">
            <button
              onClick={() => navigate("/returnsuccess")}
            className="w-full h-[44px] bg-[#1F1F1F] text-white rounded-lg text-[14px] font-medium">
              Submit return request
            </button>
            <button 
             onClick={() => navigate("/myorderpage")}
            className="w-full h-[44px] border rounded-lg text-[14px] font-medium">
              Cancel
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
