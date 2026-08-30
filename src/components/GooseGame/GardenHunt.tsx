import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Trophy, Play, RotateCcw, Volume2, VolumeX, ArrowRight, ShieldCheck } from 'lucide-react';
import { ActiveGoose, GooseColor, GooseSize } from './types';
import { GOOSE_COLORS_CONFIG } from './gameData';
import { playGooseCatchSound, playSparkleChime, playQuatQuatSound } from '../../utils/audio';

interface GardenHuntProps {
  onCompleteHunt: (caughtGeese: ActiveGoose[]) => void;
  soundEnabled: boolean;
  onToggleSound?: () => void;
}

const HONK_PHRASES = [
  'Quạc quạc!',
  'Cạc cạc!',
  'Bắt trượt rồi!',
  'Chạy thoăn thoắt!',
  'Ú nù nè!',
  'Ta là ngỗng thần!',
  'Quàng quạc~',
  'Đố bắt được ta!',
  'Béo tốt thơm ngon!'
];

export const GardenHunt: React.FC<GardenHuntProps> = ({
  onCompleteHunt,
  soundEnabled,
  onToggleSound
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeGeese, setActiveGeese] = useState<ActiveGoose[]>([]);
  const [caughtGeese, setCaughtGeese] = useState<ActiveGoose[]>([]);
  const [floatingPoints, setFloatingPoints] = useState<{ id: string; x: number; y: number; text: string; color: string }[]>([]);
  const [huntFinished, setHuntFinished] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const requiredCount = 10;
  const isComplete = caughtGeese.length >= requiredCount;

  // Start / Reset Game
  const handleStartGame = () => {
    setIsPlaying(true);
    setCaughtGeese([]);
    setActiveGeese([]);
    setFloatingPoints([]);
    setHuntFinished(false);
    playQuatQuatSound(soundEnabled);
  };

  const handleResetGame = () => {
    setIsPlaying(false);
    setCaughtGeese([]);
    setActiveGeese([]);
    setFloatingPoints([]);
    setHuntFinished(false);
  };

  // Spawn Goose Logic
  useEffect(() => {
    if (!isPlaying || isComplete) return;

    const spawnGoose = () => {
      const colors: GooseColor[] = ['white', 'white', 'gold', 'red', 'dark', 'jade', 'rainbow', 'pink'];
      const sizes: GooseSize[] = ['small', 'normal', 'normal', 'large', 'giant'];
      
      const chosenColor = colors[Math.floor(Math.random() * colors.length)];
      const chosenSize = sizes[Math.floor(Math.random() * sizes.length)];
      
      // Calculate random duration based on size
      let durationMs = 2500;
      if (chosenSize === 'small') durationMs = 1500 + Math.random() * 800;
      else if (chosenSize === 'normal') durationMs = 2200 + Math.random() * 1200;
      else if (chosenSize === 'large') durationMs = 3000 + Math.random() * 1500;
      else if (chosenSize === 'giant') durationMs = 3800 + Math.random() * 1800;

      const randomPhrase = HONK_PHRASES[Math.floor(Math.random() * HONK_PHRASES.length)];

      const newGoose: ActiveGoose = {
        id: `goose-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        x: 8 + Math.random() * 74, // 8% to 82%
        y: 12 + Math.random() * 66, // 12% to 78%
        color: chosenColor,
        size: chosenSize,
        durationMs,
        createdAt: Date.now(),
        wobbleSpeed: 0.5 + Math.random() * 0.8,
        label: randomPhrase
      };

      setActiveGeese(prev => {
        // Keep max 5 on screen simultaneously
        if (prev.length >= 5) return prev;
        return [...prev, newGoose];
      });
    };

    // Initial burst of 2 geese
    spawnGoose();
    spawnGoose();

    const interval = setInterval(() => {
      spawnGoose();
    }, 900 + Math.random() * 700);

    return () => clearInterval(interval);
  }, [isPlaying, isComplete]);

  // Clean up expired geese
  useEffect(() => {
    if (!isPlaying || isComplete) return;

    const cleanupInterval = setInterval(() => {
      const now = Date.now();
      setActiveGeese(prev => prev.filter(g => now - g.createdAt < g.durationMs));
    }, 200);

    return () => clearInterval(cleanupInterval);
  }, [isPlaying, isComplete]);

  // Handle Catching a Goose
  const handleCatchGoose = (goose: ActiveGoose, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isPlaying || isComplete) return;

    // Remove from active
    setActiveGeese(prev => prev.filter(g => g.id !== goose.id));

    // Add to caught
    const updated = [...caughtGeese, goose];
    setCaughtGeese(updated);

    // Audio effect
    playGooseCatchSound(soundEnabled);

    // Floating text point
    const config = GOOSE_COLORS_CONFIG[goose.color];
    const pointId = `point-${Date.now()}`;
    setFloatingPoints(prev => [
      ...prev,
      {
        id: pointId,
        x: goose.x,
        y: goose.y,
        text: `+1 ${config.name}! 🪿`,
        color: config.glow
      }
    ]);

    setTimeout(() => {
      setFloatingPoints(prev => prev.filter(p => p.id !== pointId));
    }, 1200);

    // Check completion
    if (updated.length >= requiredCount) {
      setHuntFinished(true);
      playSparkleChime(soundEnabled);
    }
  };

  return (
    <div className="relative w-full rounded-3xl bg-gradient-to-b from-[#180407] via-[#0f0205] to-[#060102] border-2 border-[rgba(204,0,0,0.6)] shadow-[0_0_50px_rgba(204,0,0,0.35)] p-4 sm:p-8 overflow-hidden">
      
      {/* Background Decorative Garden Atmosphere */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-rose-700/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-red-600/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />
      </div>

      {/* Top Controller Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-red-900/40">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl animate-bounce">🪿</span>
            <h3 className="font-serif-dream text-xl sm:text-2xl font-bold text-red-100 text-glow">
              Giai Đoạn 1: Bắt Ngỗng Trong Hoa Viên
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-red-300/80 mt-1">
            Bấm nhanh tay bắt đủ <strong className="text-amber-300">10 chú ngỗng béo tốt</strong> đang tung tăng trong vườn để sơ chế nguyên liệu vào bếp!
          </p>
        </div>

        {/* Counter & Action Controls */}
        <div className="flex items-center gap-3">
          {/* Progress Badge */}
          <div className="px-4 py-2 rounded-2xl bg-black/60 border border-red-700/60 flex items-center gap-3 shadow-inner">
            <div className="text-left">
              <p className="text-[10px] text-red-400 font-mono uppercase tracking-wider">Ngỗng Đã Bắt</p>
              <p className="font-mono text-xl sm:text-2xl font-bold text-amber-300">
                {caughtGeese.length} <span className="text-sm text-red-400/70">/ {requiredCount}</span>
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-red-950/80 border border-red-500/50 flex items-center justify-center text-xl">
              {caughtGeese.length >= 10 ? '✨' : '🪶'}
            </div>
          </div>

          {/* Sound Toggle */}
          {onToggleSound && (
            <button
              onClick={onToggleSound}
              className="p-2.5 rounded-2xl bg-black/60 hover:bg-red-950/80 text-red-300 border border-red-800/50 transition-colors cursor-pointer"
              title="Bật/Tắt âm thanh"
            >
              {soundEnabled ? <Volume2 className="w-5 h-5 text-amber-400" /> : <VolumeX className="w-5 h-5 text-red-500" />}
            </button>
          )}

          {/* Reset / Restart */}
          {isPlaying && (
            <button
              onClick={handleResetGame}
              className="p-2.5 rounded-2xl bg-red-950/60 hover:bg-red-900 text-red-200 border border-red-700/50 transition-colors cursor-pointer"
              title="Bắt đầu lại vòng mới"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Main Interactive Garden Stage */}
      <div 
        ref={containerRef}
        className="relative z-10 w-full h-[360px] sm:h-[460px] my-6 rounded-3xl bg-gradient-to-b from-[#1a080c] via-[#120407] to-[#090203] border border-red-900/60 overflow-hidden shadow-inner select-none cursor-crosshair"
      >
        {/* Garden scenery background elements */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Moon & Mist */}
          <div className="absolute top-4 right-8 w-16 h-16 rounded-full bg-amber-200/20 border border-amber-300/40 blur-[1px] shadow-[0_0_30px_rgba(251,191,36,0.3)] flex items-center justify-center">
            <span className="text-amber-100 text-xs font-serif opacity-70">残月</span>
          </div>

          {/* Pond reflection */}
          <div className="absolute bottom-6 left-12 w-64 h-24 rounded-[50%] bg-teal-950/40 border border-teal-800/30 blur-sm -rotate-6" />
          
          {/* Garden stones & flowers */}
          <div className="absolute bottom-4 left-6 text-xl opacity-60">🪨</div>
          <div className="absolute bottom-10 left-28 text-2xl opacity-80">🌸</div>
          <div className="absolute top-20 left-16 text-lg opacity-40">🎋</div>
          <div className="absolute bottom-16 right-20 text-3xl opacity-75">🪷</div>
          <div className="absolute bottom-8 right-8 text-2xl opacity-60">🪨</div>
          <div className="absolute top-16 right-36 text-xl opacity-50">🌸</div>
          <div className="absolute top-36 left-1/2 text-sm text-red-500/30 font-chinese select-none">
            梦残花园 · Ngỗng Lượn Hoa Viên
          </div>
        </div>

        {/* Start Game Splash Overlay if not playing */}
        {!isPlaying && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/75 backdrop-blur-sm p-6 text-center animate-in fade-in">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-red-600 via-rose-700 to-amber-700 border-2 border-red-400 flex items-center justify-center text-4xl shadow-[0_0_40px_rgba(225,29,72,0.6)] mb-4 animate-bounce">
              🪿
            </div>
            <h4 className="font-serif-dream text-2xl sm:text-3xl font-bold text-red-100 mb-2 text-glow">
              Hoa Viên Mộng Tàn Săn Ngỗng
            </h4>
            <p className="max-w-md text-xs sm:text-sm text-red-300/80 mb-6 leading-relaxed">
              Các chú ngỗng đủ màu sắc (Bạch Tuyết, Hoàng Kim, Đỏ Mộng Tàn, Ngũ Sắc...) sẽ bất ngờ xuất hiện và lặn mất trong nháy mắt. Hãy nhanh tay bắt đủ 10 con để tiến vào bếp!
            </p>
            <button
              onClick={handleStartGame}
              className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#cc0000] to-rose-700 hover:from-red-600 hover:to-rose-600 text-white font-serif-dream text-base font-bold flex items-center gap-3 shadow-[0_0_25px_rgba(204,0,0,0.6)] hover:scale-105 transition-all cursor-pointer"
            >
              <Play className="w-5 h-5 fill-white" />
              <span>BẮT ĐẦU SĂN NGỖNG NGAY!</span>
            </button>
          </div>
        )}

        {/* Finished / Victory Splash Banner inside Garden */}
        {isComplete && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/85 backdrop-blur-md p-6 text-center animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-400 to-yellow-600 border-2 border-amber-300 flex items-center justify-center text-4xl shadow-[0_0_50px_rgba(245,158,11,0.7)] mb-4 animate-pulse">
              🎉
            </div>
            <h4 className="font-serif-dream text-2xl sm:text-3xl font-bold text-amber-200 mb-2">
              ĐÃ BẮT ĐỦ 10 CHÚ NGỖNG BÉO TỐT!
            </h4>
            <p className="max-w-lg text-xs sm:text-sm text-red-200/90 mb-6 leading-relaxed">
              Nguyên liệu tươi ngon thượng hạng đã sẵn sàng! Bây giờ hãy chọn nhân vật yêu thích và tiến vào Ngự Trù trổ tài nêm nếm gia vị nhé!
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => onCompleteHunt(caughtGeese)}
                className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-serif-dream text-base font-bold flex items-center gap-3 shadow-[0_0_30px_rgba(204,0,0,0.7)] hover:scale-105 transition-all cursor-pointer"
              >
                <span>TIẾN VÀO BẾP NẤU ĂN CHO CHAR ✦</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={handleStartGame}
                className="px-5 py-3 rounded-2xl bg-black/80 hover:bg-red-950 text-red-300 text-xs font-bold border border-red-700/60 transition-colors cursor-pointer"
              >
                Săn Lại Vòng Khác
              </button>
            </div>
          </div>
        )}

        {/* Active Geese on Stage */}
        {isPlaying && !isComplete && activeGeese.map((goose) => {
          const config = GOOSE_COLORS_CONFIG[goose.color];
          
          // Size dimensions
          let sizeClass = 'w-14 h-14 text-2xl';
          if (goose.size === 'small') sizeClass = 'w-10 h-10 text-lg';
          else if (goose.size === 'large') sizeClass = 'w-18 h-18 text-3xl';
          else if (goose.size === 'giant') sizeClass = 'w-22 h-22 text-4xl';

          return (
            <div
              key={goose.id}
              onClick={(e) => handleCatchGoose(goose, e)}
              style={{
                left: `${goose.x}%`,
                top: `${goose.y}%`,
                animationDuration: `${goose.wobbleSpeed}s`
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer transition-transform hover:scale-125 active:scale-95 group animate-bounce`}
            >
              {/* Honk Speech Bubble */}
              <div className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-full bg-black/80 border border-red-500/60 text-[10px] font-bold text-red-200 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                {goose.label}
              </div>

              {/* Goose Body Avatar */}
              <div 
                className={`${sizeClass} rounded-full bg-gradient-to-br ${config.bg} border-2 ${config.border} shadow-[0_0_20px_${config.glow}] flex items-center justify-center relative overflow-hidden transition-all`}
              >
                {/* Goose Icon */}
                <span className="select-none filter drop-shadow">🪿</span>
                
                {/* Special sparkles for rare geese */}
                {(goose.color === 'gold' || goose.color === 'rainbow' || goose.color === 'red') && (
                  <span className="absolute top-0.5 right-0.5 text-[10px] animate-spin">✨</span>
                )}
              </div>

              {/* Feather Ring Pulsing */}
              <div 
                className="absolute inset-0 rounded-full border border-red-400/40 animate-ping pointer-events-none opacity-40" 
                style={{ animationDuration: '1.2s' }}
              />
            </div>
          );
        })}

        {/* Floating Point Scores */}
        {floatingPoints.map((point) => (
          <div
            key={point.id}
            style={{
              left: `${point.x}%`,
              top: `${point.y}%`
            }}
            className="absolute z-40 -translate-x-1/2 -translate-y-1/2 pointer-events-none font-bold text-xs sm:text-sm text-amber-300 font-mono bg-black/90 px-3 py-1 rounded-full border border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.6)] animate-out fade-out slide-out-to-top-6 duration-1000"
          >
            {point.text}
          </div>
        ))}

      </div>

      {/* Caught Geese Basket Preview */}
      <div className="relative z-10 p-4 rounded-2xl bg-black/50 border border-red-900/40">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold text-red-300 uppercase tracking-wider flex items-center gap-2">
            <span>🧺</span> Giỏ Ngỗng Đã Bắt ({caughtGeese.length}/10):
          </span>
          <span className="text-[11px] text-red-400/70 font-mono">
            {caughtGeese.length === 0 ? 'Chưa bắt chú ngỗng nào' : caughtGeese.length >= 10 ? '✦ Đã đầy giỏ' : `Cần thêm ${10 - caughtGeese.length} con nữa`}
          </span>
        </div>

        {/* 10 Slots Grid */}
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
          {Array.from({ length: 10 }).map((_, index) => {
            const goose = caughtGeese[index];
            if (goose) {
              const config = GOOSE_COLORS_CONFIG[goose.color];
              return (
                <div
                  key={index}
                  className={`h-12 rounded-xl bg-gradient-to-br ${config.bg} border-2 ${config.border} flex flex-col items-center justify-center shadow-md relative group`}
                  title={`${config.name} (${config.rarity})`}
                >
                  <span className="text-base select-none">🪿</span>
                  <span className="text-[8px] font-bold text-black/80 truncate px-1 max-w-full">
                    #{index + 1}
                  </span>
                </div>
              );
            }
            return (
              <div
                key={index}
                className="h-12 rounded-xl bg-[#120306] border border-red-900/40 border-dashed flex items-center justify-center text-red-700/40 text-xs font-mono"
              >
                {index + 1}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
