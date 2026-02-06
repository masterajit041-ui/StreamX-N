import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

interface MockInstance {
  id: string;
  name: string;
  status: 'running' | 'stopped' | 'terminated';
  type: string;
  region: string;
  launched: string;
}

const mockInstances: MockInstance[] = [
  { id: 'i-0a1b2c3d4e5f67890', name: 'web-server-01', status: 'running', type: 't3.micro (Termux)', region: 'ap-south-1', launched: '2025-01-15' },
  { id: 'i-09f8e7d6c5b4a3210', name: 'worker-node-02', status: 'stopped', type: 't4g.small', region: 'ap-south-1', launched: '2025-02-03' },
];

const EC2Instances = () => {
  const { userRole } = useAuth();
  const [instances] = useState(mockInstances);

  const getStatusColor = (status: string) => {
    if (status === 'running') return 'bg-green-500/30 text-green-400 border-green-600';
    if (status === 'stopped') return 'bg-yellow-500/30 text-yellow-400 border-yellow-600';
    return 'bg-red-500/30 text-red-400 border-red-600';
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">EC2 Instances</h1>
        <button className="bg-[#EA580C] hover:bg-[#C2410C] px-6 py-3 rounded font-medium transition">
          Launch Instance
        </button>
      </div>

      {userRole === 'admin' && (
        <div className="mb-6 p-4 bg-purple-900/20 border border-purple-800 rounded-lg">
          Admin: {instances.length} active Termux nodes connected
        </div>
      )}

      <div className="bg-[#0F1320] rounded-xl border border-gray-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-[#1A1F2E]">
            <tr>
              <th className="p-4">Instance ID</th>
              <th className="p-4">Name</th>
              <th className="p-4">Status</th>
              <th className="p-4">Type</th>
              <th className="p-4">Region</th>
              <th className="p-4">Launched</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {instances.map((inst) => (
              <tr key={inst.id} className="border-t border-gray-800 hover:bg-[#1A1F2E]">
                <td className="p-4 font-mono text-sm">{inst.id}</td>
                <td className="p-4">{inst.name}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs border ${getStatusColor(inst.status)}`}>
                    {inst.status.toUpperCase()}
                  </span>
                </td>
                <td className="p-4">{inst.type}</td>
                <td className="p-4">{inst.region}</td>
                <td className="p-4">{inst.launched}</td>
                <td className="p-4 flex gap-3">
                  <button className="text-[#EA580C] hover:underline">Details</button>
                  {inst.status === 'running' ? (
                    <button className="text-yellow-400 hover:underline">Stop</button>
                  ) : (
                    <button className="text-green-400 hover:underline">Start</button>
                  )}
                  <button className="text-red-400 hover:underline">Terminate</button>
                </td>
              </tr>
            ))}
            {instances.length === 0 && (
              <tr>
                <td colSpan={7} className="p-8 text-center text-gray-500">
                  No instances running. Launch your first Termux node!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-8 p-6 bg-[#0F1320] rounded-xl border border-gray-800">
        <h2 className="text-xl font-semibold mb-4">Quick Launch</h2>
        <p className="text-gray-400 mb-4">
          Select a Termux-powered instance type and connect via Telegram bot command.
        </p>
        {/* Later: dropdown + form to trigger bot */}
        <button className="bg-green-600 hover:bg-green-700 px-8 py-4 rounded transition">
          Start New t3.micro Node →
        </button>
      </div>
    </div>
  );
};

export default EC2Instances;