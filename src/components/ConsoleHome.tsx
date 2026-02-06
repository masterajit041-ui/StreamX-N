import { useAuth } from '../context/AuthContext';

const ConsoleHome = () => {
  const { userRole } = useAuth();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Welcome to StreamX Console</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Quick Stats Cards */}
        <div className="bg-[#0F1320] p-6 rounded-xl border border-gray-800">
          <h3 className="text-lg font-semibold mb-2">Running Instances</h3>
          <p className="text-4xl font-black text-[#EA580C]">0</p>
          <p className="text-sm text-gray-400 mt-1">EC2 / Termux nodes</p>
        </div>

        <div className="bg-[#0F1320] p-6 rounded-xl border border-gray-800">
          <h3 className="text-lg font-semibold mb-2">Storage Used</h3>
          <p className="text-4xl font-black text-[#EA580C]">0 GB</p>
          <p className="text-sm text-gray-400 mt-1">Telegram-based buckets</p>
        </div>

        <div className="bg-[#0F1320] p-6 rounded-xl border border-gray-800">
          <h3 className="text-lg font-semibold mb-2">Monthly Cost</h3>
          <p className="text-4xl font-black text-green-400">₹0.00</p>
          <p className="text-sm text-gray-400 mt-1">Decentralized = Free(ish)</p>
        </div>
      </div>

      {userRole === 'admin' && (
        <div className="mt-10 p-6 bg-red-900/20 border border-red-800 rounded-xl">
          <h2 className="text-2xl font-bold mb-4 text-red-400">Admin Zone</h2>
          <p>Manage global nodes, approve new Termux workers, view all users, etc.</p>
          <button className="mt-4 bg-red-600 px-6 py-3 rounded hover:bg-red-700 transition">
            Admin Controls →
          </button>
        </div>
      )}

      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <button className="bg-[#1A1F2E] hover:bg-[#252B3F] px-8 py-4 rounded-lg border border-gray-700 transition">
            Launch New Instance
          </button>
          <button className="bg-[#1A1F2E] hover:bg-[#252B3F] px-8 py-4 rounded-lg border border-gray-700 transition">
            Upload to Storage
          </button>
          <button className="bg-[#1A1F2E] hover:bg-[#252B3F] px-8 py-4 rounded-lg border border-gray-700 transition">
            View Billing Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConsoleHome;