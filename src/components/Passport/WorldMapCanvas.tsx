import React, { useState } from 'react';
import { Compass, ZoomIn, ZoomOut, RotateCcw, Sparkles, MapPin, Heart, Globe, Moon } from 'lucide-react';
import { CharacterItem, PassportWaypoint, RealmType } from '../../types';
import { playSparkleChime, playStampThud } from '../../utils/audio';

interface WorldMapCanvasProps {
  realm: RealmType;
  setRealm: (realm: RealmType) => void;
  selectedChar: CharacterItem | null;
  waypoints: PassportWaypoint[];
  activeWaypoint: PassportWaypoint | null;
  setActiveWaypoint: (wp: PassportWaypoint | null) => void;
  onOpenPassport: (charId: string) => void;
  onOpenQuoteModal: (locationName: string, quote?: string) => void;
  isCreatorMode?: boolean;
  onMapClickForCoord?: (x: number, y: number) => void;
  soundEnabled: boolean;
}

export const WorldMapCanvas: React.FC<WorldMapCanvasProps> = ({
  realm,
  setRealm,
  selectedChar,
  waypoints,
  activeWaypoint,
  setActiveWaypoint,
  onOpenPassport,
  onOpenQuoteModal,
  isCreatorMode,
  onMapClickForCoord,
  soundEnabled,
}) => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Filter waypoints for current realm
  const realmWaypoints = waypoints.filter((w) => w.realm === realm);

  // Generate SVG path connecting waypoints in order
  const generateTrailPath = () => {
    if (realmWaypoints.length < 2) return '';
    return realmWaypoints.reduce((acc, wp, idx) => {
      if (idx === 0) return `M ${wp.x} ${wp.y}`;
      // Smooth quadratic curve between points
      const prev = realmWaypoints[idx - 1];
      const midX = (prev.x + wp.x) / 2;
      const midY = (prev.y + wp.y) / 2 - 4; // slight arch
      return `${acc} Q ${midX} ${midY}, ${wp.x} ${wp.y}`;
    }, '');
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 0) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPanOffset({
        x: Math.max(-200, Math.min(200, e.clientX - dragStart.x)),
        y: Math.max(-150, Math.min(150, e.clientY - dragStart.y)),
      });
    }
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isCreatorMode && onMapClickForCoord) {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = ((e.clientX - rect.left) / rect.width) * 100;
      const clickY = ((e.clientY - rect.top) / rect.height) * 100;
      onMapClickForCoord(Math.round(clickX), Math.round(clickY));
      playStampThud(soundEnabled);
    }
  };

  return (
    <div className="relative w-full h-[520px] sm:h-[580px] md:h-[640px] rounded-2xl overflow-hidden border border-[rgba(204,0,0,0.35)] bg-[#080204] shadow-[0_0_30px_rgba(0,0,0,0.9)] select-none">
      
      {/* Top Controls: Realm Switcher & Map Tools */}
      <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 pointer-events-auto">
        
        {/* Realm Selector Tabs */}
        <div className="flex items-center p-1 rounded-full bg-[#120306]/90 backdrop-blur-md border border-[rgba(204,0,0,0.4)] shadow-lg shadow-black/80">
          <button
            id="map-tab-earth"
            onClick={() => {
              setRealm('earth');
              setActiveWaypoint(null);
              playSparkleChime(soundEnabled);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
              realm === 'earth'
                ? 'bg-gradient-to-r from-red-950 to-[#3b0808] text-red-100 border border-[#cc0000] shadow-[0_0_12px_rgba(204,0,0,0.5)]'
                : 'text-red-400/70 hover:text-red-200'
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-blue-400" />
            <span>Trái Đất (Trần Gian)</span>
          </button>

          <button
            id="map-tab-otherworld"
            onClick={() => {
              setRealm('otherworld');
              setActiveWaypoint(null);
              playSparkleChime(soundEnabled);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
              realm === 'otherworld'
                ? 'bg-gradient-to-r from-purple-950 to-[#2a083b] text-purple-100 border border-purple-500 shadow-[0_0_12px_rgba(147,51,234,0.5)]'
                : 'text-purple-400/70 hover:text-purple-200'
            }`}
          >
            <Moon className="w-3.5 h-3.5 text-purple-400" />
            <span>Dị Giới & Tinh Vân</span>
          </button>
        </div>

        {/* Zoom & View Controls */}
        <div className="flex items-center gap-1.5 p-1 rounded-full bg-[#120306]/90 backdrop-blur-md border border-[rgba(204,0,0,0.3)] shadow-lg">
          <button
            onClick={() => setZoomLevel((prev) => Math.min(1.6, prev + 0.15))}
            className="p-1.5 rounded-full text-red-400 hover:text-red-100 hover:bg-red-950/60 transition-colors"
            title="Phóng to"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoomLevel((prev) => Math.max(0.85, prev - 0.15))}
            className="p-1.5 rounded-full text-red-400 hover:text-red-100 hover:bg-red-950/60 transition-colors"
            title="Thu nhỏ"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              setZoomLevel(1);
              setPanOffset({ x: 0, y: 0 });
            }}
            className="p-1.5 rounded-full text-red-400 hover:text-red-100 hover:bg-red-950/60 transition-colors"
            title="Đặt lại góc nhìn"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Map Information Banner */}
      <div className="absolute top-16 left-4 z-10 pointer-events-none hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0e0204]/80 backdrop-blur-md border border-[rgba(204,0,0,0.25)] text-xs text-red-300">
        <Compass className="w-4 h-4 text-[#cc0000] animate-spin" style={{ animationDuration: '24s' }} />
        <span>
          {selectedChar ? (
            <>Hành trình của: <strong className="text-red-200 font-serif-dream">{selectedChar.name}</strong> ({realmWaypoints.length} địa điểm)</>
          ) : (
            'Chọn một nhân vật bên dưới để xem vết tích hành trình'
          )}
        </span>
      </div>

      {/* Interactive Map Canvas Body */}
      <div
        id="interactive-map-area"
        onClick={handleMapClick}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className={`w-full h-full relative cursor-grab active:cursor-grabbing transition-transform duration-100 ease-out`}
        style={{
          transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoomLevel})`,
          transformOrigin: 'center center',
        }}
      >
        {/* Background Visual Map */}
        {realm === 'earth' ? (
          /* Earth Realm Map: Antique Cartography with Continents & Grid */
          <div className="absolute inset-0 w-full h-full pointer-events-none">
            {/* Grid & Latitude/Longitude Lines */}
            <svg className="w-full h-full opacity-25" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid-earth" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#cc0000" strokeWidth="0.4" strokeDasharray="2,4" />
                </pattern>
                <radialGradient id="earth-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#250509" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#050102" stopOpacity="1" />
                </radialGradient>
              </defs>
              <rect width="100%" height="100%" fill="url(#earth-glow)" />
              <rect width="100%" height="100%" fill="url(#grid-earth)" />
              {/* Equator & Prime Meridian */}
              <line x1="0%" y1="50%" x2="100%" y2="50%" stroke="#cc0000" strokeWidth="0.8" strokeDasharray="4,4" opacity="0.4" />
              <line x1="50%" y1="0%" x2="50%" y2="100%" stroke="#cc0000" strokeWidth="0.8" strokeDasharray="4,4" opacity="0.4" />
            </svg>

            {/* Continents Vectors (Simplified Gothic Stylized World Map) */}
            <svg viewBox="0 0 1000 600" className="absolute inset-0 w-full h-full opacity-45">
              {/* North America */}
              <path
                d="M 120 120 Q 200 80 260 140 Q 280 220 230 280 Q 180 320 160 250 Q 110 200 120 120 Z"
                fill="#1f0608"
                stroke="rgba(204,0,0,0.5)"
                strokeWidth="1.5"
              />
              {/* South America */}
              <path
                d="M 230 330 Q 300 360 280 460 Q 240 540 220 500 Q 200 420 230 330 Z"
                fill="#1a0507"
                stroke="rgba(204,0,0,0.4)"
                strokeWidth="1.5"
              />
              {/* Europe */}
              <path
                d="M 450 140 Q 540 120 560 200 Q 510 240 460 220 Q 420 180 450 140 Z"
                fill="#24070a"
                stroke="rgba(204,0,0,0.55)"
                strokeWidth="1.5"
              />
              {/* Africa */}
              <path
                d="M 460 240 Q 560 250 550 380 Q 520 480 470 440 Q 440 340 460 240 Z"
                fill="#1c0508"
                stroke="rgba(204,0,0,0.45)"
                strokeWidth="1.5"
              />
              {/* Asia */}
              <path
                d="M 570 120 Q 820 100 880 220 Q 820 340 700 320 Q 640 240 570 210 Z"
                fill="#2b080d"
                stroke="rgba(204,0,0,0.6)"
                strokeWidth="1.8"
              />
              {/* Australia */}
              <path
                d="M 780 400 Q 860 390 880 470 Q 820 510 770 460 Z"
                fill="#180407"
                stroke="rgba(204,0,0,0.4)"
                strokeWidth="1.5"
              />
              {/* Japan / East Asia Archipelago */}
              <path d="M 880 210 Q 900 230 890 270" fill="none" stroke="#cc0000" strokeWidth="2" strokeDasharray="3,3" />
              {/* UK / Nordic Isles */}
              <circle cx="430" cy="140" r="10" fill="#1f0608" stroke="rgba(204,0,0,0.5)" strokeWidth="1" />
            </svg>

            {/* Vintage Rose Compass */}
            <div className="absolute bottom-8 left-8 opacity-40 pointer-events-none hidden md:block">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-dashed border-[#cc0000] animate-spin" style={{ animationDuration: '60s' }} />
                <div className="font-serif-dream text-[10px] text-[#cc0000] font-bold tracking-widest text-center">
                  <div>N</div>
                  <div className="flex justify-between w-20 px-1 my-1">
                    <span>W</span>
                    <span>E</span>
                  </div>
                  <div>S</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Otherworld Realm Map: Fantasy Celestial Nebula & Astral Islands */
          <div className="absolute inset-0 w-full h-full pointer-events-none">
            {/* Nebula Background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#2a083b] via-[#100318] to-[#040106]" />

            {/* Constellation Lines & Starfields */}
            <svg className="w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="celestial-grid" width="80" height="80" patternUnits="userSpaceOnUse">
                  <circle cx="40" cy="40" r="1" fill="#c084fc" opacity="0.6" />
                  <path d="M 0 40 L 80 40 M 40 0 L 40 80" stroke="#9333ea" strokeWidth="0.3" strokeDasharray="2,6" opacity="0.3" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#celestial-grid)" />
              {/* Astral Leylines */}
              <path d="M 150 150 Q 500 280 850 180" fill="none" stroke="#a855f7" strokeWidth="1" strokeDasharray="4,8" opacity="0.5" />
              <path d="M 250 480 Q 500 320 750 490" fill="none" stroke="#ec4899" strokeWidth="1" strokeDasharray="4,8" opacity="0.5" />
            </svg>

            {/* Floating Fantasy Continents */}
            <svg viewBox="0 0 1000 600" className="absolute inset-0 w-full h-full opacity-60">
              {/* Cửu U Huyết Điện Isle */}
              <path
                d="M 180 200 Q 280 150 360 220 Q 340 320 240 340 Q 160 290 180 200 Z"
                fill="#2d0a27"
                stroke="rgba(192,132,252,0.6)"
                strokeWidth="1.5"
              />
              <text x="230" y="270" fill="#e9d5ff" fontSize="12" fontFamily="serif" opacity="0.7">✦ Cửu U Thánh Điện</text>

              {/* Tàn Nguyệt Pháo Đài Isle */}
              <path
                d="M 450 100 Q 600 80 620 180 Q 540 250 460 200 Z"
                fill="#190d33"
                stroke="rgba(147,51,234,0.6)"
                strokeWidth="1.5"
              />
              <text x="500" y="150" fill="#c084fc" fontSize="12" fontFamily="serif" opacity="0.7">✦ Thánh Quốc Tàn Nguyệt</text>

              {/* Vực Thẳm Tinh Tú */}
              <path
                d="M 680 280 Q 880 240 890 390 Q 780 460 670 410 Z"
                fill="#360c22"
                stroke="rgba(244,63,94,0.6)"
                strokeWidth="1.5"
              />
              <text x="730" y="360" fill="#fbcfe8" fontSize="12" fontFamily="serif" opacity="0.7">✦ Vực Thẳm Tinh Tú</text>

              {/* Hải Đảo Mộng Tàn */}
              <circle cx="520" cy="420" r="55" fill="#20051a" stroke="rgba(204,0,0,0.6)" strokeWidth="1.5" strokeDasharray="3,3" />
              <text x="475" y="425" fill="#fca5a5" fontSize="11" fontFamily="serif" opacity="0.8">✦ Đảo Mộng Tàn</text>
            </svg>
          </div>
        )}

        {/* SVG Connecting Journey Trails */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
        >
          {generateTrailPath() && (
            <>
              {/* Outer Glow Trail */}
              <path
                d={generateTrailPath()}
                fill="none"
                stroke={realm === 'earth' ? 'rgba(204,0,0,0.3)' : 'rgba(168,85,247,0.3)'}
                strokeWidth="2.5"
                strokeDasharray="3,3"
              />
              {/* Inner Animated Core Line */}
              <path
                d={generateTrailPath()}
                fill="none"
                stroke={realm === 'earth' ? '#ff3333' : '#c084fc'}
                strokeWidth="1.2"
                strokeDasharray="2,4"
                className="animate-pulse"
              />
            </>
          )}
        </svg>

        {/* Interactive Waypoint Pins on Map */}
        {realmWaypoints.map((wp, idx) => {
          const isActive = activeWaypoint?.id === wp.id;
          return (
            <div
              key={wp.id}
              style={{ left: `${wp.x}%`, top: `${wp.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-auto"
            >
              {/* Pulse ripple for active pin */}
              {isActive && (
                <div className={`absolute -inset-3 rounded-full animate-ping opacity-60 ${realm === 'earth' ? 'bg-red-600' : 'bg-purple-600'}`} />
              )}

              {/* Waypoint Marker Button */}
              <button
                id={`waypoint-pin-${wp.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveWaypoint(isActive ? null : wp);
                  playStampThud(soundEnabled);
                }}
                className={`relative group flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-300 shadow-xl cursor-pointer ${
                  isActive
                    ? realm === 'earth'
                      ? 'bg-red-600 border-white text-white scale-125 shadow-[0_0_20px_rgba(204,0,0,0.9)]'
                      : 'bg-purple-600 border-white text-white scale-125 shadow-[0_0_20px_rgba(147,51,234,0.9)]'
                    : realm === 'earth'
                    ? 'bg-[#180407] border-[#cc0000] text-red-200 hover:scale-115 hover:border-red-400'
                    : 'bg-[#1b0826] border-purple-500 text-purple-200 hover:scale-115 hover:border-purple-300'
                }`}
                title={wp.name}
              >
                <span className="text-xs font-bold font-mono">{idx + 1}</span>
              </button>

              {/* Label Pill */}
              <div
                className={`absolute top-full left-1/2 -translate-x-1/2 mt-1.5 whitespace-nowrap px-2 py-0.5 rounded text-[11px] font-medium border shadow-md pointer-events-none transition-all duration-200 ${
                  isActive
                    ? 'bg-black/95 text-red-100 border-[#cc0000] scale-105 z-30'
                    : 'bg-black/80 text-gray-300 border-white/10 group-hover:border-red-500/50'
                }`}
              >
                {wp.name}
              </div>
            </div>
          );
        })}

        {/* Creator Guide Overlay */}
        {isCreatorMode && (
          <div className="absolute bottom-3 right-3 z-20 pointer-events-none px-3 py-1.5 rounded-lg bg-red-950/90 border border-red-500/60 text-[11px] text-red-200 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>Chế độ tác giả: Click lên bản đồ để chọn tọa độ mới</span>
          </div>
        )}
      </div>

      {/* Floating Active Waypoint Card & Love Quote Trigger */}
      {activeWaypoint && (
        <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-96 z-30 p-4 rounded-xl bg-[#0d0205]/95 backdrop-blur-xl border border-[rgba(204,0,0,0.6)] shadow-2xl shadow-black/90 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-start justify-between gap-3 mb-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-red-950 border border-red-500 flex items-center justify-center text-xs text-red-200 font-bold">
                <MapPin className="w-3.5 h-3.5 text-red-400" />
              </div>
              <div>
                <h4 className="font-serif-dream text-sm font-bold text-red-100">{activeWaypoint.name}</h4>
                <p className="text-[10px] text-red-400/80 font-mono">{activeWaypoint.dateOrEra || 'Kỷ nguyên Mộng Tàn'}</p>
              </div>
            </div>
            <button
              onClick={() => setActiveWaypoint(null)}
              className="text-gray-400 hover:text-white text-xs p-1"
            >
              ✕
            </button>
          </div>

          <p className="text-xs text-gray-300 leading-relaxed mb-3 italic">
            "{activeWaypoint.description || 'Dấu chân lưu lại trong giấc mộng vạn dặm.'}"
          </p>

          <div className="flex items-center gap-2 pt-2 border-t border-red-900/30">
            {/* View Love Quote Button */}
            <button
              id="btn-view-love-quote"
              onClick={() => {
                onOpenQuoteModal(activeWaypoint.name, activeWaypoint.loveQuote);
                playSparkleChime(soundEnabled);
              }}
              className="flex-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-red-950 to-[#3b0808] border border-[rgba(204,0,0,0.5)] hover:border-[#cc0000] text-red-200 hover:text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer"
            >
              <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500 animate-pulse" />
              <span>Lời Tình Si Nơi Này ✦</span>
            </button>

            {/* Open Full Passport */}
            {selectedChar && (
              <button
                id="btn-open-char-passport"
                onClick={() => {
                  onOpenPassport(selectedChar.id);
                  playSparkleChime(soundEnabled);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#180407] border border-[rgba(204,0,0,0.3)] hover:border-red-400 text-red-300 hover:text-white text-xs font-medium transition-colors"
                title="Mở Hộ Chiếu"
              >
                📖 Hộ Chiếu
              </button>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
