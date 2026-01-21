function ProcessingModal() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg w-[360px] p-8 text-center shadow-xl">
        {/* Loader */}
        <div className="mb-6">
          <div className="w-8 h-8 border-4 border-gray-300 border-t-black rounded-full animate-spin mx-auto" />
        </div>

        <h2 className="text-lg font-semibold mb-2">
          Processing Payment
        </h2>

        <p className="text-sm text-gray-500 mb-6">
          Please wait while we securely process your payment...
        </p>

        <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
          🔒 SSL Encrypted Connection
        </div>
      </div>
    </div>
  );
}
export default ProcessingModal;