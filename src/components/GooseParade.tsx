import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles, Flame, Eye, Volume2, ArrowRight } from 'lucide-react';
import { CharacterItem, OpenWorldItem } from '../types';
import { playQuatQuatSound, playSparkleChime } from '../utils/audio';

interface ParadeItem {
  id: string;
  type: 'char' | 'ow';
  name: string;
  categoryOrGenre: string;
  image: string;
  taglineOrPremise: string;
  badge?: string;
  originalItem: CharacterItem | OpenWorldItem;
}

interface GooseParadeProps {
  characters: CharacterItem[];
  openWorlds: OpenWorldItem[];
  soundEnabled: boolean;
  onSelectItem: (item: CharacterItem | OpenWorldItem, type: 'char' | 'ow') => void;
}

export const GooseParade: React.FC<GooseParadeProps> = ({
  characters,
  openWorlds,
  soundEnabled,
  onSelectItem,
}) => {
  // Combine all items marked as featured in parade or recent
  const paradeItems: ParadeItem[] = [
    ...characters
      .filter((c) => c.featuredInParade)
      .map((c) => ({
        id: c.id,
        type: 'char' as const,
        name: c.name,
        categoryOrGenre: c.category,
        image: c.image,
        taglineOrPremise: c.tagline,
        badge: c.paradeBadge || 'Char Mới ✦',
        originalItem: c,
      })),
    ...openWorlds
      .filter((w) => w.featuredInParade)
      .map((w) => ({
        id: w.id,
        type: 'ow' as const,
        name: w.name,
        categoryOrGenre: w.genre,
        image: w.image,
        taglineOrPremise: w.premise,
        badge: 'Open World ✦',
        originalItem: w,
      })),
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [gooseSpeech, setGooseSpeech] = useState('Quạt quạt! Kéo char mới qua nè! 🦆✨');
  const [isHonking, setIsHonking] = useState(false);
  const touchStartX = useRef<number | null>(null);

  // Rotate items like advertisement billboard
  useEffect(() => {
    if (!isPlaying || paradeItems.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % paradeItems.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isPlaying, paradeItems.length]);

  const speechLines = [
    'Quạt quạt! Kéo char mới qua nè! 🦆✨',
    'Honk honk! Bấm vào xem lore đi người ơi! 🥀',
    'Cà cạp! Mộng Tàn vừa ra mắt con cưng mới! 🍗',
    'Quạt quạt! Kéo xích giấc mơ nào! ✦',
    'Bấm vô tui là kêu quạt quạt đó! 🦢'
  ];

  const handleGooseHonk = () => {
    setIsHonking(true);
    playQuatQuatSound(soundEnabled);
    const randomSpeech = speechLines[Math.floor(Math.random() * speechLines.length)];
    setGooseSpeech(randomSpeech);
    setTimeout(() => setIsHonking(false), 800);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + paradeItems.length) % paradeItems.length);
    playQuatQuatSound(soundEnabled);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % paradeItems.length);
    playQuatQuatSound(soundEnabled);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        // swipe left -> next
        setCurrentIndex((prev) => (prev + 1) % paradeItems.length);
      } else {
        // swipe right -> prev
        setCurrentIndex((prev) => (prev - 1 + paradeItems.length) % paradeItems.length);
      }
      playQuatQuatSound(soundEnabled);
    }
    touchStartX.current = null;
  };

  if (paradeItems.length === 0) return null;

  const current = paradeItems[currentIndex] || paradeItems[0];

  return (
    <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6">
      {/* Background ambient crimson glow */}
      <div className="absolute inset-0 bg-radial from-red-950/25 via-transparent to-transparent pointer-events-none" />

      {/* Main Parade Card Container with Artistic Flair Banner */}
      <div 
        className="relative rounded-2xl goose-banner p-4 sm:p-6 overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Top Control Bar */}
        <div className="flex items-center justify-between pb-3 border-b border-[rgba(204,0,0,0.25)] mb-4">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#cc0000]"></span>
            </span>
            <span className="font-serif-dream text-xs sm:text-sm font-semibold tracking-wider text-red-300 uppercase text-glow-subtle">
              Đoàn Ngỗng Kéo Quảng Cáo Mộng Cảnh Mới
            </span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#180407] border border-[rgba(204,0,0,0.35)] text-red-300 font-sans">
              {currentIndex + 1} / {paradeItems.length}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleGooseHonk}
              className="px-2.5 py-1 rounded-full bg-[#180407] border border-[rgba(204,0,0,0.4)] hover:border-[#cc0000] text-red-200 text-xs flex items-center gap-1 transition-all cursor-pointer shadow-sm hover:scale-105 active:scale-95"
              title="Bấm để đàn ngỗng kêu quạt quạt"
            >
              <Volume2 className="w-3.5 h-3.5 text-amber-300" />
              <span className="hidden sm:inline font-sans">Quạt quạt!</span>
            </button>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-1.5 rounded-full bg-[#180407] border border-[rgba(204,0,0,0.3)] hover:border-[rgba(204,0,0,0.7)] text-red-300 text-xs transition-colors cursor-pointer"
              title={isPlaying ? "Tạm dừng chạy tự động" : "Tiếp tục chạy tự động"}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* The Animated Goose Flock & Billboard Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Left / Goose Animation Stage */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative py-2">
            
            {/* Speech Bubble from Geese */}
            <div 
              onClick={handleGooseHonk}
              className={`relative mb-3 px-3.5 py-1.5 rounded-2xl bg-[#1c050a]/95 border border-[rgba(204,0,0,0.6)] text-red-200 text-xs font-serif-dream shadow-md cursor-pointer transition-all duration-300 hover:scale-105 ${
                isHonking ? 'scale-110 border-amber-400 text-amber-200 ring-2 ring-[#cc0000]' : ''
              }`}
            >
              <span>{gooseSpeech}</span>
              <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#1c050a] border-r border-b border-[rgba(204,0,0,0.6)] rotate-45"></div>
            </div>

            {/* Flock of 3 Animated Geese pulling red rope */}
            <div 
              onClick={handleGooseHonk}
              className="flex items-end justify-center gap-1.5 sm:gap-3 cursor-pointer select-none group"
              title="Bấm vào đàn ngỗng để nghe quạt quạt!"
            >
              {/* Goose 1 - Leader */}
              <div className="flex flex-col items-center animate-goose-waddle relative" style={{ animationDelay: '0s' }}>
                <span className="text-[10px] text-amber-300 font-bold -mb-1">👑 Quạt!</span>
                <svg className="w-14 h-14 sm:w-16 sm:h-16 drop-shadow-[0_0_8px_rgba(255,255,255,0.4)] group-hover:scale-110 transition-transform" viewBox="0 0 64 64" fill="none">
                  {/* Body */}
                  <ellipse cx="30" cy="40" rx="16" ry="12" fill="#FFFFFF" />
                  {/* Wing */}
                  <path d="M22 36 C28 32, 38 34, 38 42 C32 44, 24 42, 22 36 Z" fill="#F1F5F9" stroke="#E2E8F0" strokeWidth="1" />
                  {/* Neck & Head */}
                  <path d="M38 38 C42 34, 46 22, 44 14 C44 10, 48 10, 50 14 C52 20, 46 36, 42 40 Z" fill="#FFFFFF" />
                  {/* Head circle */}
                  <circle cx="48" cy="13" r="6" fill="#FFFFFF" />
                  {/* Eye */}
                  <circle cx="50" cy="12" r="1.5" fill="#0f172a" />
                  {/* Sparkle in eye */}
                  <circle cx="50.5" cy="11.5" r="0.5" fill="#ffffff" />
                  {/* Orange Beak */}
                  <polygon points="53,12 62,15 53,17" fill="#F97316" stroke="#EA580C" strokeWidth="0.5" />
                  {/* Blush */}
                  <ellipse cx="48" cy="15" rx="1.5" ry="1" fill="#FDA4AF" opacity="0.8" />
                  {/* Orange Legs */}
                  <path d="M26 50 L26 58 M24 58 L29 58" stroke="#F97316" strokeWidth="2" strokeLinecap="round" />
                  <path d="M34 50 L34 58 M32 58 L37 58" stroke="#F97316" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>

              {/* Goose 2 - Follower */}
              <div className="flex flex-col items-center animate-goose-waddle relative" style={{ animationDelay: '0.2s' }}>
                <span className="text-[9px] text-red-300 -mb-1">Quạt~</span>
                <svg className="w-12 h-12 sm:w-14 sm:h-14 drop-shadow-[0_0_6px_rgba(255,255,255,0.3)] group-hover:scale-105 transition-transform" viewBox="0 0 64 64" fill="none">
                  <ellipse cx="28" cy="42" rx="14" ry="10" fill="#FFFFFF" />
                  <path d="M20 38 C26 35, 34 37, 34 43 C28 45, 22 43, 20 38 Z" fill="#F1F5F9" />
                  <path d="M36 40 C40 36, 44 24, 42 16 C42 12, 46 12, 48 16 C50 22, 44 38, 40 42 Z" fill="#FFFFFF" />
                  <circle cx="46" cy="15" r="5" fill="#FFFFFF" />
                  <circle cx="48" cy="14" r="1.2" fill="#0f172a" />
                  <polygon points="50,14 58,16 50,18" fill="#FB923C" stroke="#EA580C" strokeWidth="0.5" />
                  <ellipse cx="46" cy="17" rx="1.2" ry="0.8" fill="#FDA4AF" opacity="0.7" />
                  <path d="M25 51 L25 58 M23 58 L27 58" stroke="#F97316" strokeWidth="2" strokeLinecap="round" />
                  <path d="M32 51 L32 58 M30 58 L34 58" stroke="#F97316" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>

              {/* Goose 3 - Little helper */}
              <div className="flex flex-col items-center animate-goose-waddle relative" style={{ animationDelay: '0.4s' }}>
                <span className="text-[8px] text-red-300 -mb-1">cạp!</span>
                <svg className="w-10 h-10 sm:w-12 sm:h-12 drop-shadow-[0_0_6px_rgba(255,255,255,0.3)] group-hover:scale-105 transition-transform" viewBox="0 0 64 64" fill="none">
                  <ellipse cx="26" cy="44" rx="12" ry="9" fill="#FFFFFF" />
                  <path d="M32 42 C36 38, 40 28, 38 20 C38 17, 42 17, 44 20 C46 25, 40 40, 36 44 Z" fill="#FFFFFF" />
                  <circle cx="42" cy="19" r="4.5" fill="#FFFFFF" />
                  <circle cx="44" cy="18" r="1" fill="#0f172a" />
                  <polygon points="46,18 53,20 46,22" fill="#FB923C" stroke="#EA580C" strokeWidth="0.5" />
                  <path d="M23 52 L23 58 M21 58 L25 58" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M29 52 L29 58 M27 58 L31 58" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
            </div>

            {/* Glowing Red Connecting Ribbon/Rope */}
            <div className="w-full flex items-center justify-center mt-2">
              <div className="h-0.5 w-3/4 bg-gradient-to-r from-transparent via-[#cc0000] to-red-800 shadow-[0_0_10px_#cc0000] relative">
                <span className="absolute right-0 -top-1 text-[10px] text-red-300 animate-ping">✦</span>
              </div>
            </div>
          </div>

          {/* Right / The Billboard Advertised Item */}
          <div 
            onClick={() => onSelectItem(current.originalItem, current.type)}
            className="lg:col-span-7 bg-[#0a0305] border border-[rgba(204,0,0,0.5)] hover:border-[#cc0000] rounded-xl p-3.5 sm:p-4 cursor-pointer transition-all duration-300 hover:shadow-[0_0_25px_rgba(204,0,0,0.4)] group relative overflow-hidden"
          >
            {/* Subtle background glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 rounded-full blur-2xl pointer-events-none group-hover:bg-red-600/20 transition-all" />

            <div className="flex flex-col sm:flex-row gap-4 items-center">
              {/* Thumbnail Image */}
              <div className="relative w-full sm:w-36 h-36 rounded-lg overflow-hidden shrink-0 border border-[rgba(204,0,0,0.4)] group-hover:border-[#cc0000] transition-colors shadow-inner">
                <img
                  src={current.image}
                  alt={current.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop';
                  }}
                />
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/85 backdrop-blur-sm border border-[rgba(204,0,0,0.5)] text-[10px] font-bold text-red-300 tracking-wider">
                  {current.badge}
                </div>
                <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-[#1f050a]/90 border border-[rgba(204,0,0,0.5)] text-[10px] font-semibold text-red-200">
                  {current.categoryOrGenre}
                </div>
              </div>

              {/* Info text */}
              <div className="flex-1 text-left w-full">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] font-sans text-red-400/80 uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-400" />
                    {current.type === 'char' ? 'Nhân vật được kéo tới' : 'Vũ trụ Open World'}
                  </span>
                  <span className="text-xs text-red-400/70 font-serif-dream italic">
                    Chạm để xem ➔
                  </span>
                </div>

                <h3 className="font-serif-dream text-lg sm:text-xl font-bold text-[#cc0000] group-hover:text-red-300 text-glow transition-colors line-clamp-1">
                  {current.name}
                </h3>

                <p className="text-xs text-red-200/75 font-sans line-clamp-2 mt-1.5 leading-relaxed">
                  {current.taglineOrPremise}
                </p>

                <div className="mt-3 flex items-center justify-between pt-2 border-t border-[rgba(204,0,0,0.25)]">
                  <span className="inline-flex items-center gap-1.5 text-xs text-red-300 font-medium group-hover:translate-x-1 transition-transform">
                    <span>Mở link & toàn bộ thiết lập</span>
                    <ArrowRight className="w-3.5 h-3.5 text-red-400" />
                  </span>

                  <span className="text-[11px] text-[#cc0000] font-chinese font-semibold">
                    残梦 · Mộng Tàn
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Carousel Bottom Indicator & Controls */}
        <div className="flex items-center justify-between mt-4 pt-2 border-t border-[rgba(204,0,0,0.25)]">
          <div className="flex items-center gap-1.5">
            {paradeItems.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex(idx);
                  playQuatQuatSound(soundEnabled);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === idx
                    ? 'w-6 bg-[#cc0000] shadow-[0_0_8px_#cc0000]'
                    : 'w-2 bg-[#200508] hover:bg-red-900'
                }`}
                title={`Chuyển tới mục ${idx + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={handlePrev}
              className="p-1.5 rounded-lg bg-[#180407] border border-[rgba(204,0,0,0.35)] hover:border-[#cc0000] text-red-300 transition-colors cursor-pointer hover:scale-105 active:scale-95"
              title="Quảng cáo trước"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="p-1.5 rounded-lg bg-[#180407] border border-[rgba(204,0,0,0.35)] hover:border-[#cc0000] text-red-300 transition-colors cursor-pointer hover:scale-105 active:scale-95"
              title="Quảng cáo tiếp theo"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
