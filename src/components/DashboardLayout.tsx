import { useAuth } from '../context/AuthContext';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../services/firebase';
import { motion } from 'framer-motion';

const navItems = [
  { path: "/dashboard", label: "Console Home", icon: "🏠" },
  { path: "/dashboard/ec2", label: "EC2 Instances", icon: "🖥️" },
  { path: "/dashboard/lambda", label: "Lambda", icon: "⚡" },
  { path: "/dashboard/s3", label: "S3 Storage", icon: "📦" },
  { path: "/dashboard/vpc", label: "VPC & Networking", icon: "🌐" },
  { path: "/dashboard/security", label: "Security Hub", icon: "🛡️" },
  { path: "/dashboard/waf", label: "WAF & Shield", icon: "🔒" },
  { path: "/dashboard/billing", label: "Billing", icon: "💳" },
  { path: "/dashboard/settings", label: "Settings", icon: "⚙️" },
];

const DashboardLayout = () => {
  const { currentUser, userRole } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#05070A] text-white flex">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: 0 }}
        className="w-64 bg-[#0F1320] border-r border-gray-800 flex flex-col"
      >
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-2xl font-black text-[#EA580C]">StreamX</h1>
          <p className="text-sm text-gray-400 mt-1">Decentralized Fabric</p>
        </div>

        <div className="p-4 border-b border-gray-800">
          <p className="text-sm truncate">{currentUser?.email}</p>
          <span className={`text-xs px-2 py-1 rounded-full mt-1 inline-block ${
            userRole === 'admin' ? 'bg-red-600/30 text-red-400' : 'bg-green-600/30 text-green-400'
          }`}>
            {userRole?.toUpperCase() || 'Loading...'}
          </span>
        </div>

        <nav className="flex-1 p-4">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[#1A1F2E] transition"
                >
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button
            onClick={handleLogout}
            className="w-full bg-red-600/20 hover:bg-red-600/40 text-red-400 py-2 rounded transition"
          >
            Sign Out
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <header className="bg-[#0F1320] border-b border-gray-800 p-6 flex justify-between items-center">
          <h2 className="text-xl font-semibold">StreamX Console</h2>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">Region: ap-south-1</span>
            {/* You can add user avatar, notifications etc here later */}
          </div>
        </header>

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;