import { useMemo } from 'react';

// Deterministic image selection from a curated list of space/sci-fi images
const SHIP_IMAGES = [
  'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=400&h=250&fit=crop&q=80',
  'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=400&h=250&fit=crop&q=80',
  'https://images.unsplash.com/photo-1581822261290-991b38693d1b?w=400&h=250&fit=crop&q=80',
  'https://images.unsplash.com/photo-1516849677043-ef67c9557e16?w=400&h=250&fit=crop&q=80',
  'https://images.unsplash.com/photo-1462332420958-a05d1e002413?w=400&h=250&fit=crop&q=80',
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=250&fit=crop&q=80',
  'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=400&h=250&fit=crop&q=80',
  'https://images.unsplash.com/photo-1534996858221-380b92700493?w=400&h=250&fit=crop&q=80',
  'https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=400&h=250&fit=crop&q=80',
  'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=250&fit=crop&q=80',
  'https://images.unsplash.com/photo-1484589065579-248aad0d628b?w=400&h=250&fit=crop&q=80',
  'https://images.unsplash.com/photo-1610296669228-602fa827fc1f?w=400&h=250&fit=crop&q=80',
  'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=250&fit=crop&q=80',
  'https://images.unsplash.com/photo-1454789548928-9efd52dc4031?w=400&h=250&fit=crop&q=80',
  'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=250&fit=crop&q=80',
  'https://images.unsplash.com/photo-1457364559154-aa2644600ebb?w=400&h=250&fit=crop&q=80',
];

function getShipImage(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % SHIP_IMAGES.length;
  return SHIP_IMAGES[index];
}

export default function ShipCard({ ship }) {
  const {
    name,
    shipClass,
    priceDisplay,
    capacityDisplay,
    status,
    coreType,
    isCriticalAlert,
  } = ship;

  const shipImage = useMemo(() => getShipImage(name), [name]);
  const cardClass = isCriticalAlert ? 'card-alert' : 'card-normal';
  const statusBadgeClass = getStatusBadgeClass(status, isCriticalAlert);

  return (
    <div className={`${cardClass} rounded-xl overflow-hidden flex flex-col`}>
      {/* Ship Image Area */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={shipImage}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          loading="lazy"
        />
        {/* Gradient overlay on image */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />

        {/* Alert badge */}
        {isCriticalAlert && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-orange-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-md shadow-lg shadow-orange-500/30">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            ALERT
          </div>
        )}

        {/* Ship name overlay on image bottom */}
        <div className="absolute bottom-3 left-4 right-4">
          <h3 className="text-white font-semibold text-sm truncate drop-shadow-lg">{name}</h3>
          <p className="text-slate-300/80 text-xs mt-0.5 drop-shadow">{shipClass}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 gap-3">
        {/* Stats Grid */}
        <div className="space-y-2.5 text-xs">
          <div className="flex justify-between items-center">
            <span className="text-slate-500">Capacity</span>
            <span className="text-slate-200 font-medium">{capacityDisplay} Units</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-500">Price</span>
            <span className={`font-semibold ${isCriticalAlert ? 'text-orange-400' : 'text-cyan-400'}`}>
              {priceDisplay}
            </span>
          </div>
          {coreType && (
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Core Type</span>
              <span className={`font-medium capitalize ${getCoreColor(coreType)}`}>
                {coreType}
              </span>
            </div>
          )}
        </div>

        {/* Status Badge */}
        <div className="mt-auto pt-2 flex items-center justify-between">
          <span className={`status-badge ${statusBadgeClass}`}>
            {getStatusLabel(status)}
          </span>
          <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function getCoreColor(coreType) {
  switch (coreType) {
    case 'plasma': return 'text-orange-400';
    case 'fusion': return 'text-cyan-400';
    case 'antimatter': return 'text-violet-400';
    default: return 'text-slate-400';
  }
}

function getStatusLabel(status) {
  const s = status?.toLowerCase() ?? '';
  if (s.includes('active') || s.includes('operational') || s.includes('ready') || s.includes('new') || s.includes('pristine')) return 'ACTIVE';
  if (s.includes('damaged') || s.includes('destroyed') || s.includes('infected') || s.includes('critical') || s.includes('scrap')) return 'REPAIR REQUIRED';
  if (s.includes('maintenance') || s.includes('refurbished') || s.includes('storage') || s.includes('idle') || s.includes('working') || s.includes('dock')) return 'IN DOCK';
  if (s.includes('missing') || s.includes('classified') || s.includes('lost')) return 'MISSING';
  if (s.includes('combat')) return 'IN COMBAT';
  if (s.includes('route') || s.includes('exploring')) return 'EN ROUTE';
  return status?.toUpperCase() ?? 'UNKNOWN';
}

function getStatusBadgeClass(status, isAlert) {
  if (isAlert) return 'badge-repair';
  const s = status?.toLowerCase() ?? '';
  if (s.includes('active') || s.includes('operational') || s.includes('ready') || s.includes('new') || s.includes('pristine')) return 'badge-active';
  if (s.includes('damaged') || s.includes('destroyed') || s.includes('infected') || s.includes('critical') || s.includes('scrap')) return 'badge-repair';
  if (s.includes('maintenance') || s.includes('refurbished') || s.includes('storage') || s.includes('idle') || s.includes('working') || s.includes('dock')) return 'badge-dock';
  if (s.includes('missing') || s.includes('classified') || s.includes('lost')) return 'badge-alert';
  return 'badge-default';
}
