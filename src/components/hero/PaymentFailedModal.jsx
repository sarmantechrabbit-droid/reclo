import { useNavigate } from "react-router-dom";

function PaymentFailedModal({ onRetry, onClose }) {
      const navigate = useNavigate();
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={onClose} // 👈 click on bg closes modal
    >
      <div
        className="bg-white rounded-lg w-[360px] p-8 text-center shadow-xl"
        onClick={(e) => e.stopPropagation()} // 👈 prevent close when clicking modal
      >
        {/* Error Icon */}
        <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
          <span className="text-red-600 text-2xl font-bold">!</span>
        </div>

        <h2 className="text-lg font-semibold mb-2">
          Payment Failed
        </h2>

        <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-md mb-5">
          Your card was declined due to insufficient funds.  
          Please try a different payment method.
          <div className="text-xs mt-1">
            Error Code: INSUFFICIENT_FUNDS
          </div>
        </div>

        <button
          onClick={onRetry}
          className="w-full bg-black text-white py-3 rounded-md mb-3"
        >
          Retry Payment
        </button>

        <button   onClick={() => navigate("/orderconfirmedpage")} className="w-full border py-3 rounded-md text-sm mb-4">
          Use Different Card
        </button>

        <p
          className="text-xs text-gray-500 mb-3 cursor-pointer"
          onClick={onClose}
        >
          Return to Cart
        </p>

        <p className="text-xs text-gray-500">
          Need help?{" "}
          <span className="text-black font-medium cursor-pointer">
            Contact Support Team
          </span>
        </p>
      </div>
    </div>
  );
}

export default PaymentFailedModal;
