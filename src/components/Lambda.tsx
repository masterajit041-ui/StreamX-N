import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

interface MockFunction {
  name: string;
  runtime: string;
  lastModified: string;
  invocations: number;
  status: 'Active' | 'Inactive';
}

const mockFunctions: MockFunction[] = [
  { name: 'process-video-upload', runtime: 'nodejs20.x (Termux)', lastModified: '2025-02-10', invocations: 1245, status: 'Active' },
  { name: 'telegram-bot-handler', runtime: 'python3.11', lastModified: '2025-01-28', invocations: 3789, status: 'Active' },
  { name: 'cleanup-old-logs', runtime: 'nodejs20.x', lastModified: '2025-02-01', invocations: 89, status: 'Inactive' },
];

const Lambda = () => {
  const { userRole } = useAuth();
  const [functions] = useState(mockFunctions);

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">AWS Lambda → StreamX Functions</h1>
        <button className="bg-[#EA580C] hover:bg-[#C2410C] px-6 py-3 rounded font-medium transition">
          Create Function
        </button>
      </div>

      {userRole === 'admin' && (
        <div className="mb-8 p-5 bg-indigo-900/20 border border-indigo-800 rounded-lg">
          Admin view: 7 functions deployed across 3 Termux nodes • Total invocations this month: 5,123
        </div>
      )}

      <div className="bg-[#0F1320] rounded-xl border border-gray-800 overflow-hidden mb-10">
        <table className="w-full text-left">
          <thead className="bg-[#1A1F2E]">
            <tr>
              <th className="p-4">Function Name</th>
              <th className="p-4">Runtime</th>
              <th className="p-4">Last Modified</th>
              <th className="p-4">Invocations (30d)</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {functions.map((fn) => (
              <tr key={fn.name} className="hover:bg-[#1A1F2E]">
                <td className="p-4 font-medium">{fn.name}</td>
                <td className="p-4 text-gray-300">{fn.runtime}</td>
                <td className="p-4 text-gray-400">{fn.lastModified}</td>
                <td className="p-4">{fn.invocations.toLocaleString()}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    fn.status === 'Active' 
                      ? 'bg-green-900/40 text-green-400 border border-green-700' 
                      : 'bg-gray-700 text-gray-400'
                  }`}>
                    {fn.status}
                  </span>
                </td>
                <td className="p-4 flex gap-4">
                  <button className="text-[#EA580C] hover:underline text-sm">View</button>
                  <button className="text-blue-400 hover:underline text-sm">Test</button>
                  <button className="text-red-400 hover:underline text-sm">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-8 bg-[#0F1320] rounded-xl border border-gray-800">
        <h2 className="text-2xl font-bold mb-6">Deploy New Serverless Function</h2>
        <p className="text-gray-300 mb-6">
          Upload your code zip → Telegram bot deploys it to available Termux nodes automatically.
        </p>
        <div className="flex flex-wrap gap-6">
          <div className="flex-1 min-w-[280px]">
            <label className="block mb-2 text-gray-300">Function Name</label>
            <input 
              type="text" 
              placeholder="my-cool-function"
              className="w-full p-3 bg-[#1A1F2E] border border-gray-700 rounded focus:border-[#EA580C] outline-none"
            />
          </div>
          <div className="flex-1 min-w-[280px]">
            <label className="block mb-2 text-gray-300">Runtime</label>
            <select className="w-full p-3 bg-[#1A1F2E] border border-gray-700 rounded focus:border-[#EA580C] outline-none">
              <option>nodejs20.x (recommended)</option>
              <option>python3.11</option>
              <option>bash (Termux native)</option>
            </select>
          </div>
        </div>
        <button className="mt-8 bg-green-600 hover:bg-green-700 px-10 py-4 rounded font-bold transition">
          Deploy via Telegram →
        </button>
      </div>
    </div>
  );
};

export default Lambda;