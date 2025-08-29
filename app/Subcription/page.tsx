export default function SubscriptionPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Free Plan */}
        <div className="p-6 border rounded-2xl shadow bg-white">
          <h2 className="text-2xl font-bold mb-4">Free Plan</h2>
          <ul className="space-y-2 mb-6">
            <li>✅ Limited daily usage</li>
            <li>✅ Basic reports</li>
            <li>❌ Ads included</li>
            <li>❌ No offline access</li>
          </ul>
          <button className="w-full py-2 bg-gray-300 rounded-lg cursor-not-allowed">
            Current Plan
          </button>
        </div>

        {/* Premium Plan */}
        <div className="p-6 border rounded-2xl shadow-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
          <h2 className="text-2xl font-bold mb-4">Premium Plan</h2>
          <ul className="space-y-2 mb-6">
            <li>🚀 Unlimited access</li>
            <li>📊 Advanced reports</li>
            <li>❌ No ads</li>
            <li>📥 Offline access</li>
          </ul>
          <button className="w-full py-2 bg-white text-indigo-600 font-semibold rounded-lg">
            Upgrade Now
          </button>
        </div>
      </div>
    </div>
  );
}