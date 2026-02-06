import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#05070A] to-[#0A0E1A] text-white flex flex-col">
      {/* Hero */}
      <header className="py-6 px-10 flex justify-between items-center border-b border-gray-800">
        <h1 className="text-3xl font-black text-[#EA580C]">StreamX</h1>
        <nav className="flex gap-8">
          <Link to="/auth" className="hover:text-[#EA580C] transition">Sign In</Link>
          <Link to="/auth" className="bg-[#EA580C] px-6 py-2 rounded font-medium hover:bg-[#C2410C] transition">
            Get Started
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-black mb-6 leading-tight"
        >
          Decentralized Cloud <br />
          <span className="text-[#EA580C]">Fabric</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl"
        >
          Powered by Termux + Telegram nodes • No AWS bills • Full control • Zero vendor lock-in
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Link
            to="/auth"
            className="bg-[#EA580C] text-black text-xl font-bold px-12 py-5 rounded-lg hover:bg-[#FF6B00] transition transform hover:scale-105"
          >
            Launch Console →
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-500 border-t border-gray-800">
        <p>© 2025 StreamX • Not affiliated with AWS • Experimental Decentralized Cloud</p>
      </footer>
    </div>
  );
};

export default LandingPage;