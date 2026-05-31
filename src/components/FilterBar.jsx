export default function FilterBar({ filter, setFilter, sortBy, setSortBy }) {
  const tabs = [
    { value: 'all', label: 'All Vessels' },
    { value: 'critical', label: 'Critical Alerts' },
    { value: 'plasma', label: 'Plasma Core' },
    { value: 'fusion', label: 'Fusion Core' },
    { value: 'antimatter', label: 'Antimatter' },
  ];

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      {/* Tabs */}
      <div className="flex items-center gap-1 bg-slate-800/40 border border-slate-700/40 rounded-lg p-1 backdrop-blur-sm">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 whitespace-nowrap ${
              filter === tab.value
                ? 'bg-slate-700 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Sort */}
      <div className="flex items-center gap-2">
        <span className="text-slate-500 text-xs">Sort by:</span>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="bg-slate-800/60 border border-slate-700/50 rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-cyan-500/50 cursor-pointer appearance-none pr-7 bg-no-repeat bg-right"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
            backgroundSize: '16px',
            backgroundPosition: 'right 8px center',
          }}
        >
          <option value="name">Name</option>
          <option value="capacity">Capacity</option>
          <option value="price">Price</option>
          <option value="class">Ship Class</option>
        </select>
      </div>
    </div>
  );
}
