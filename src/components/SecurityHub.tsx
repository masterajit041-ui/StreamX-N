const SecurityHub = () => {
  const mockFindings = [
    { id: 'finding-001', title: 'Open port 22 detected on node #3', severity: 'HIGH', status: 'ACTIVE' },
    { id: 'finding-002', title: 'Outdated Termux package (openssl)', severity: 'MEDIUM', status: 'ACTIVE' },
    { id: 'finding-003', title: 'Telegram bot token rotation recommended', severity: 'LOW', status: 'RESOLVED' },
  ];

  const getSeverityColor = (sev: string) => {
    if (sev === 'HIGH') return 'text-red-400 bg-red-900/30 border-red-700';
    if (sev === 'MEDIUM') return 'text-yellow-400 bg-yellow-900/30 border-yellow-700';
    return 'text-green-400 bg-green-900/30 border-green-700';
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Security Hub</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-[#0F1320] p-6 rounded-xl border border-gray-800 text-center">
          <p className="text-5xl font-black text-red-400">1</p>
          <p className="text-lg mt-2">Critical Findings</p>
        </div>
        <div className="bg-[#0F1320] p-6 rounded-xl border border-gray-800 text-center">
          <p className="text-5xl font-black text-yellow-400">4</p>
          <p className="text-lg mt-2">Medium Risk</p>
        </div>
        <div className="bg-[#0F1320] p-6 rounded-xl border border-gray-800 text-center">
          <p className="text-5xl font-black text-green-400">12</p>
          <p className="text-lg mt-2">Passed Checks</p>
        </div>
      </div>

      <div className="bg-[#0F1320] rounded-xl border border-gray-800 overflow-hidden">
        <div className="p-6 border-b border-gray-800">
          <h2 className="text-xl font-semibold">Security Findings</h2>
        </div>
        <div className="divide-y divide-gray-800">
          {mockFindings.map((finding) => (
            <div key={finding.id} className="p-6 hover:bg-[#1A1F2E] flex justify-between items-center">
              <div>
                <p className="font-medium">{finding.title}</p>
                <p className="text-sm text-gray-500 mt-1">ID: {finding.id}</p>
              </div>
              <div className="flex items-center gap-6">
                <span className={`px-4 py-1 rounded-full text-sm border ${getSeverityColor(finding.severity)}`}>
                  {finding.severity}
                </span>
                <span className="text-sm px-3 py-1 rounded bg-gray-700">{finding.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SecurityHub;