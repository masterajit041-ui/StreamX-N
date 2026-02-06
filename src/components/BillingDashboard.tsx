import { useAuth } from '../context/AuthContext';

const BillingDashboard = () => {
  const { userRole } = useAuth();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Billing & Cost Explorer</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-[#0F1320] p-6 rounded-xl border border-gray-800 text-center">
          <p className="text-sm text-gray-400 mb-2">Current Month</p>
          <p className="text-5xl font-black text-green-400">₹0.00</p>
          <p className="text-sm mt-3 text-gray-500">Decentralized = No cloud bills</p>
        </div>

        <div className="bg-[#0F1320] p-6 rounded-xl border border-gray-800 text-center">
          <p className="text-sm text-gray-400 mb-2">Forecast (30 days)</p>
          <p className="text-5xl font-black text-[#EA580C]">₹12 – ₹45</p>
          <p className="text-sm mt-3 text-gray-500">Based on electricity + data</p>
        </div>

        <div className="bg-[#0F1320] p-6 rounded-xl border border-gray-800 text-center">
          <p className="text-sm text-gray-400 mb-2">Total Savings vs AWS</p>
          <p className="text-5xl font-black text-purple-400">~₹18,400</p>
          <p className="text-sm mt-3 text-gray-500">Since project start</p>
        </div>
      </div>

      {userRole === 'admin' && (
        <div className="mb-10 p-6 bg-amber-900/20 border border-amber-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4 text-amber-300">Admin Cost Insights</h2>
          <p>• 4 active Termux nodes • Avg. 3.2 GB/day mobile data usage</p>
          <p>• Estimated electricity cost: ₹180–₹320 / month (all nodes)</p>
          <button className="mt-4 bg-amber-700 hover:bg-amber-600 px-6 py-3 rounded transition">
            Export Node Usage Report
          </button>
        </div>
      )}

      <div className="bg-[#0F1320] p-8 rounded-xl border border-gray-800">
        <h2 className="text-2xl font-bold mb-6">Usage Breakdown (Mock)</h2>
        <div className="space-y-6">
          <div>
            <div className="flex justify-between mb-2">
              <span>Compute (EC2 / Termux nodes)</span>
              <span className="text-green-400">₹0.00</span>
            </div>
            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 w-[0%]"></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span>Storage (Telegram buckets)</span>
              <span className="text-[#EA580C]">₹0.00</span>
            </div>
            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-[#EA580C] w-[12%]"></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span>Functions (Serverless)</span>
              <span className="text-blue-400">₹0.00</span>
            </div>
            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 w-[5%]"></div>
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-gray-500 italic">
          Real savings come from running everything on personal/mobile devices via Termux + Telegram
        </p>
      </div>
    </div>
  );
};

export default BillingDashboard;