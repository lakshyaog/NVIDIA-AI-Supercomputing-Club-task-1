export default function StatsBar({ total, critical, totalCapacity, avgPrice }) {
  const formatNumber = (num) => {
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
    if (num >= 1_000) return num.toLocaleString();
    return String(num);
  };

  const formatPrice = (num) => {
    if (num >= 1_000_000_000) return `${(num / 1_000_000_000).toFixed(1)}B CR`;
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M CR`;
    if (num >= 1_000) return `${(num / 1_000).toFixed(0)}K CR`;
    return `${num} CR`;
  };

  const stats = [
    {
      label: 'Total Ships',
      value: total,
      icon: (
        <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      ),
      color: 'text-white',
    },
    {
      label: 'Critical Alerts',
      value: critical,
      icon: (
        <svg className="w-6 h-6 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
      ),
      color: 'text-orange-400',
    },
    {
      label: 'Total Capacity',
      value: formatNumber(totalCapacity),
      icon: (
        <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      color: 'text-emerald-400',
    },
    {
      label: 'Avg. Price',
      value: formatPrice(avgPrice),
      icon: (
        <svg className="w-6 h-6 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'text-violet-400',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat) => (
        <div key={stat.label} className="stat-card flex items-center justify-between">
          <div>
            <p className="text-[11px] text-slate-400 uppercase tracking-widest font-medium mb-1">{stat.label}</p>
            <p className={`text-2xl md:text-3xl font-bold ${stat.color}`} style={{ fontFamily: 'Orbitron, sans-serif' }}>
              {stat.value}
            </p>
          </div>
          <div className="opacity-60">{stat.icon}</div>
        </div>
      ))}
    </div>
  );
}
