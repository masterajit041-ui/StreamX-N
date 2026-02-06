const WAFShield = () => {
  const mockRules = [
    { name: 'Block SQL Injection', status: 'Enabled', hits: 23, action: 'Block' },
    { name: 'Rate Limit per IP (100/min)', status: 'Enabled', hits: 7, action: 'Count' },
    { name: 'Block Known Bad Bots', status: 'Enabled', hits: 412, action: 'Block' },
    { name: 'Geo-block non-IN traffic', status: 'Disabled', hits: 0, action: '-' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">WAF & Shield Protection</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-[#0F1320] p-6 rounded-xl border border-gray-800 text-center">
          <p className="text-4xl font-black text-red-400">0</p>
          <p className="mt-2">Blocked Attacks (24h)</p>
        </div>
        <div className="bg-[#0F1320] p-6 rounded-xl border border-gray-800 text-center">
          <p className="text-4xl font-black text-yellow-400">442</p>
          <p className="mt-2">Total Mitigations</p>
        </div>
        <div className="bg-[#0F1320] p-6 rounded-xl border border-gray-800 text-center">
          <p className="text-4xl font-black text-green-400">100%</p>
          <p className="mt-2">Uptime</p>
        </div>
        <div className="bg-[#0F1320] p-6 rounded-xl border border-gray-800 text-center">
          <p className="text-4xl font-black text-[#EA580C]">IN</p>
          <p className="mt-2">Primary Region</p>
        </div>
      </div>

      <div className="bg-[#0F1320] rounded-xl border border-gray-800 overflow-hidden">
        <div className="p-6 border-b border-gray-800">
          <h2 className="text-xl font-semibold">Web ACL Rules</h2>
        </div>
        <div className="divide-y divide-gray-800">
          {mockRules.map((rule) => (
            <div key={rule.name} className="p-6 flex justify-between items-center hover:bg-[#1A1F2E]">
              <div>
                <p className="font-medium">{rule.name}</p>
                <p className="text-sm text-gray-500 mt-1">Hits: {rule.hits}</p>
              </div>
              <div className="flex items-center gap-8">
                <span className={`px-4 py-1 rounded-full text-sm ${
                  rule.status === 'Enabled' 
                    ? 'bg-green-900/40 text-green-400 border border-green-700' 
                    : 'bg-gray-700 text-gray-400'
                }`}>
                  {rule.status}
                </span>
                <span className="font-mono text-sm">{rule.action}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 p-8 bg-[#0F1320] rounded-xl border border-gray-800">
        <h2 className="text-2xl font-bold mb-4">Coming Soon: Telegram-powered WAF</h2>
        <p className="text-gray-300 mb-6">
          Future plan: Use Telegram as edge proxy → Termux nodes run lightweight nginx + fail2ban rules.
        </p>
        <button className="bg-gray-700 hover:bg-gray-600 px-8 py-4 rounded transition cursor-not-allowed opacity-60">
          Enable Advanced Protection (WIP)
        </button>
      </div>
    </div>
  );
};

export default WAFShield;