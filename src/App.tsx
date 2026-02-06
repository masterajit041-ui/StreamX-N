import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import Auth from './components/Auth';
import DashboardLayout from './components/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';

// Dashboard Pages
import ConsoleHome from './components/ConsoleHome';
import EC2Instances from './components/EC2Instances';
import Lambda from './components/Lambda';
import S3Buckets from './components/S3Buckets';
import SecurityHub from './components/SecurityHub';
import WAFShield from './components/WAFShield';
import BillingDashboard from './components/BillingDashboard';

// Placeholder
const Placeholder = ({ title }: { title: string }) => (
  <div className="text-3xl font-bold text-gray-400">{title} - Coming Soon</div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<Auth />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<ConsoleHome />} />
            <Route path="ec2" element={<EC2Instances />} />
            <Route path="lambda" element={<Lambda />} />
            <Route path="s3" element={<S3Buckets />} />
            <Route path="vpc" element={<Placeholder title="VPC Private" />} />
            <Route path="security" element={<SecurityHub />} />
            <Route path="waf" element={<WAFShield />} />
            <Route path="billing" element={<BillingDashboard />} />
            <Route path="settings" element={<Placeholder title="Console Settings" />} />
            <Route path="*" element={
              <div className="flex items-center justify-center h-96 text-2xl font-bold text-gray-500">
                404 - Resource Not Found
              </div>
            } />
          </Route>
        </Route>

        {/* Global 404 */}
        <Route path="*" element={
          <div className="min-h-screen flex items-center justify-center bg-[#05070A] text-white">
            <div className="text-center">
              <h1 className="text-7xl font-black mb-4">404</h1>
              <p className="text-2xl mb-8">Page not found</p>
              <a href="/" className="bg-[#EA580C] px-10 py-4 rounded font-bold hover:bg-[#C2410C] transition">
                Back to Home
              </a>
            </div>
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;