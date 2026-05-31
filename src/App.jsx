import { useState, useEffect, useMemo } from 'react';
import { normalizeShips } from './utils/normalizeShips';
import ShipCard from './components/ShipCard';
import Navbar from './components/Navbar';
import StatsBar from './components/StatsBar';
import FilterBar from './components/FilterBar';
import StarfieldBg from './components/StarfieldBg';

const API_URL = '/api/ships';

function App() {
  const [ships, setShips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');

  useEffect(() => {
    async function fetchShips() {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const rawData = await response.json();
        const normalized = normalizeShips(rawData);
        setShips(normalized);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchShips();
  }, []);

  const stats = useMemo(() => {
    const criticalCount = ships.filter((s) => s.isCriticalAlert).length;
    const totalCapacity = ships.reduce((sum, s) => sum + (s.capacity ?? 0), 0);
    const pricesWithValue = ships.filter((s) => s.price !== null && s.price > 0);
    const avgPrice = pricesWithValue.length > 0
      ? pricesWithValue.reduce((sum, s) => sum + s.price, 0) / pricesWithValue.length
      : 0;
    return { criticalCount, totalCapacity, avgPrice };
  }, [ships]);

  const filteredShips = useMemo(() => {
    let result = ships.filter((ship) => {
      const matchesFilter =
        filter === 'all' ||
        (filter === 'critical' && ship.isCriticalAlert) ||
        (filter === 'normal' && !ship.isCriticalAlert) ||
        (filter === 'plasma' && ship.coreType === 'plasma') ||
        (filter === 'fusion' && ship.coreType === 'fusion') ||
        (filter === 'antimatter' && ship.coreType === 'antimatter');

      const matchesSearch =
        !searchQuery ||
        ship.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ship.shipClass.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (ship.coreType && ship.coreType.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesFilter && matchesSearch;
    });

    result.sort((a, b) => {
      switch (sortBy) {
        case 'name': return a.name.localeCompare(b.name);
        case 'capacity': return (b.capacity ?? 0) - (a.capacity ?? 0);
        case 'price': return (b.price ?? 0) - (a.price ?? 0);
        case 'class': return a.shipClass.localeCompare(b.shipClass);
        default: return 0;
      }
    });

    return result;
  }, [ships, filter, searchQuery, sortBy]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center relative">
        <StarfieldBg />
        <div className="video-overlay"></div>
        <div className="text-center z-10">
          <div className="inline-block w-14 h-14 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-slate-300 text-lg font-medium">Initializing fleet systems...</p>
          <p className="text-slate-500 text-sm mt-1">Connecting to shipyard database</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center relative">
        <StarfieldBg />
        <div className="video-overlay"></div>
        <div className="text-center bg-red-950/40 border border-red-500/40 rounded-2xl p-8 max-w-md backdrop-blur-xl z-10">
          <p className="text-red-400 text-lg font-semibold mb-2">Connection Lost</p>
          <p className="text-slate-400">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-red-500/20 border border-red-500/40 rounded-lg text-red-300 hover:bg-red-500/30 transition-colors"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      {/* Animated Starfield Background */}
      <StarfieldBg />
      <div className="video-overlay"></div>

      {/* Content */}
      <div className="relative z-10">
        <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

        <main className="px-4 md:px-8 lg:px-12 xl:px-16 py-8 max-w-[1600px] mx-auto">
          {/* Title */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Galactic Fleet Inventory
            </h1>
            <p className="text-slate-400 text-sm md:text-base">
              Sector 7G Real-time Asset Monitoring
            </p>
          </div>

          {/* Stats */}
          <StatsBar
            total={ships.length}
            critical={stats.criticalCount}
            totalCapacity={stats.totalCapacity}
            avgPrice={stats.avgPrice}
          />

          {/* Filters */}
          <FilterBar
            filter={filter}
            setFilter={setFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />

          {/* Ship Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-6">
            {filteredShips.map((ship, index) => (
              <ShipCard key={`${ship.name}-${index}`} ship={ship} />
            ))}
          </div>

          {filteredShips.length === 0 && (
            <div className="text-center py-20">
              <p className="text-slate-500 text-lg">No vessels match your search criteria.</p>
              <p className="text-slate-600 text-sm mt-1">Try adjusting your filters</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
