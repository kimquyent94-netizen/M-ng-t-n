import React, { useState, useEffect, useRef } from 'react';
import { 
  Trophy, 
  Sparkles, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  ArrowLeft, 
  Crosshair,
  Timer,
  Award,
  Zap
} from 'lucide-react';
import { playBowShot, playSparkleChime, playTastingSuccess } from '../../utils/audio';

interface ButterflyArcheryGameProps {
  soundEnabled: boolean;
  onToggleSound?: () => void;
  onEarnCoins: (amount: number) => void;
  onBackToHub: () => void;
}

interface TargetItem {
  id: number;
  type: 'blue' | 'pink' | 'gold' | 'red_envelope' | 'jade';
  x: number; // percentage 5-90%
  y: number; // percentage 10-85%
  points: number;
  icon: string;
  name: string;
  speed: number;
  direction: number; // angle or vx
}

export const ButterflyArcheryGame: React.FC<ButterflyArcheryGameProps> = ({
  soundEnabled,
  onToggleSound,
  onEarnCoins,
  onBackToHub
}) => {
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle');
  const [timeLeft, setTimeLeft] = useState<number>(30);
  const [score, setScore] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [targets, setTargets] = useState<TargetItem[]>([]);
  const [hitPopups, setHitPopups] = useState<{ id: number; x: number; y: number; text: string }[]>([]);
  
  const nextTargetId = useRef(1);
  const nextPopupId = useRef(1);

  // Spawn targets periodically when playing
  useEffect(() => {
    if (gameState !== 'playing') return;

    // Timer countdown
    const timerInterval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerInterval);
          setGameState('gameover');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Target spawner interval
    const spawnInterval = setInterval(() => {
      setTargets(prev => {
        if (prev.length >= 7) return prev;

        const rand = Math.random();
        let type: TargetItem['type'] = 'blue';
        let points = 10;
        let icon = '🦋';
        let name = 'Bướm Dạ Quang';

        if (rand > 0.88) {
          type = 'jade';
          points = 100;
          icon = '💎';
          name = 'Ngọc Bội Dạ Minh';
        } else if (rand > 0.72) {
          type = 'red_envelope';
          points = 75;
          icon = '🧧';
          name = 'Hồng Bao May Mắn';
        } else if (rand > 0.5) {
          type = 'gold';
          points = 50;
          icon = '✨';
          name = 'Bướm Hoàng Kim';
        } else if (rand > 0.25) {
          type = 'pink';
          points = 25;
          icon = '🌸';
          name = 'Bướm Mộng Điệp';
        }

        const newTarget: TargetItem = {
          id: nextTargetId.current++,
          type,
          x: 5 + Math.random() * 85,
          y: 10 + Math.random() * 70,
          points,
          icon,
          name,
          speed: 1 + Math.random() * 2,
          direction: Math.random() > 0.5 ? 1 : -1
        };

        return [...prev, newTarget];
      });
    }, 600);

    // Movement update loop
    const moveInterval = setInterval(() => {
      setTargets(prev => 
        prev.map(t => {
          let newX = t.x + (t.speed * 0.4 * t.direction);
          let newDir = t.direction;
          if (newX > 90) { newX = 90; newDir = -1; }
          if (newX < 5) { newX = 5; newDir = 1; }
          return { ...t, x: newX, direction: newDir };
        })
      );
    }, 50);

    return () => {
      clearInterval(timerInterval);
      clearInterval(spawnInterval);
      clearInterval(moveInterval);
    };
  }, [gameState]);

  // Handle Game Over Rewards
  useEffect(() => {
    if (gameState === 'gameover') {
      playTastingSuccess(soundEnabled);
      // Calculate reward coins based on score
      const rewardCoins = Math.max(20, Math.floor(score / 8));
      onEarnCoins(rewardCoins);
    }
  }, [gameState, score]);

  // Start game
  const handleStartGame = () => {
    setScore(0);
    setCombo(0);
    setTimeLeft(30);
    setTargets([]);
    setHitPopups([]);
    setGameState('playing');
  };

  // Handle shooting a target
  const handleShoot = (target: TargetItem, e: React.MouseEvent) => {
    e.stopPropagation();
    if (gameState !== 'playing') return;

    playBowShot(soundEnabled, true);

    // Calculate points with combo
    const comboMultiplier = combo >= 5 ? 2 : combo >= 2 ? 1.5 : 1;
    const addedPoints = Math.round(target.points * comboMultiplier);
    
    setScore(prev => prev + addedPoints);
    setCombo(prev => prev + 1);

    // Remove target
    setTargets(prev => prev.filter(t => t.id !== target.id));

    // Show popup
    const popupId = nextPopupId.current++;
    setHitPopups(prev => [
      ...prev, 
      { id: popupId, x: target.x, y: target.y, text: `+${addedPoints}` }
    ]);

    setTimeout(() => {
      setHitPopups(prev => prev.filter(p => p.id !== popupId));
    }, 800);
  };

  // Shoot empty air (miss)
  const handleMiss = () => {
    if (gameState !== 'playing') return;
    playBowShot(soundEnabled, false);
    setCombo(0);
  };

  return (
    <div className="relative w-full rounded-3xl bg-gradient-to-b from-[#1f1003] via-[#110802] to-[#050200] border-2 border-amber-500/50 shadow-[0_0_50px_rgba(245,158,11,0.3)] p-4 sm:p-8 overflow-hidden animate-in fade-in duration-300">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-amber-900/40">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToHub}
            className="p-2.5 rounded-2xl bg-black/60 hover:bg-amber-950/80 text-amber-300 border border-amber-800/50 transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Khu Vui Chơi</span>
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏹</span>
              <h3 className="font-serif-dream text-xl sm:text-2xl font-bold text-amber-100 text-glow">
                Xạ Tiễn & Bắt Bướm Mộng Điệp
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-amber-300/80 mt-0.5">
              Thử thách nhanh tay trong 30 giây ✦ Bắn trúng bướm dạ quang & ngọc bội để gom Xu thưởng!
            </p>
          </div>
        </div>

        {/* Tools */}
        <div className="flex items-center gap-3">
          {onToggleSound && (
            <button
              onClick={onToggleSound}
              className="p-2.5 rounded-2xl bg-black/60 hover:bg-amber-950/80 text-amber-300 border border-amber-800/50 transition-colors cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-5 h-5 text-amber-400" /> : <VolumeX className="w-5 h-5 text-red-500" />}
            </button>
          )}
        </div>
      </div>

      {/* IDLE STATE (Ready to Play) */}
      {gameState === 'idle' && (
        <div className="relative z-10 py-10 max-w-xl mx-auto text-center space-y-6">
          <div className="text-7xl animate-pulse">🏹✨🦋</div>
          <h4 className="font-serif-dream text-2xl sm:text-3xl font-bold text-amber-100">
            Trường Bắn Hoa Viên Đêm Trăng
          </h4>
          <p className="text-sm text-amber-200/90 leading-relaxed font-light">
            Trong <strong>30 giây</strong>, hãy nhanh tay ngắm bắn các mục tiêu bay lượn trong hoa viên:
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-2xl bg-black/60 border border-amber-900/50 text-center">
              <span className="text-2xl block mb-1">🦋</span>
              <span className="font-bold text-amber-200 block">Bướm Lam</span>
              <span className="text-amber-400/80 font-mono">+10 Điểm</span>
            </div>
            <div className="p-3 rounded-2xl bg-black/60 border border-amber-900/50 text-center">
              <span className="text-2xl block mb-1">🌸</span>
              <span className="font-bold text-rose-300 block">Bướm Hồng</span>
              <span className="text-rose-400/80 font-mono">+25 Điểm</span>
            </div>
            <div className="p-3 rounded-2xl bg-black/60 border border-amber-900/50 text-center">
              <span className="text-2xl block mb-1">✨</span>
              <span className="font-bold text-yellow-300 block">Bướm Kim</span>
              <span className="text-yellow-400/80 font-mono">+50 Điểm</span>
            </div>
            <div className="p-3 rounded-2xl bg-black/60 border border-amber-900/50 text-center">
              <span className="text-2xl block mb-1">💎</span>
              <span className="font-bold text-cyan-300 block">Ngọc Bội</span>
              <span className="text-cyan-400/80 font-mono">+100 Điểm</span>
            </div>
          </div>

          <button
            onClick={handleStartGame}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 hover:from-amber-500 hover:to-orange-500 text-white font-serif-dream text-base sm:text-lg font-bold shadow-[0_0_30px_rgba(245,158,11,0.6)] flex items-center gap-2.5 mx-auto transition-all cursor-pointer"
          >
            <Crosshair className="w-5 h-5" />
            <span>Bắt Đầu Bắn Cung (30 Giây) 🎯</span>
          </button>
        </div>
      )}

      {/* PLAYING STATE (Active Field) */}
      {gameState === 'playing' && (
        <div className="relative z-10 space-y-4">
          {/* HUD Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-black/70 border border-amber-500/50">
            <div className="flex items-center gap-4 text-xs sm:text-sm font-mono">
              <div className="flex items-center gap-1.5 text-amber-300">
                <Timer className="w-4 h-4 text-amber-400 animate-spin" />
                <span>Thời Gian: <strong className={`text-base ${timeLeft <= 5 ? 'text-red-400 animate-pulse' : 'text-amber-200'}`}>{timeLeft}s</strong></span>
              </div>
              <div className="flex items-center gap-1.5 text-amber-300">
                <Trophy className="w-4 h-4 text-yellow-400" />
                <span>Điểm: <strong className="text-base text-yellow-300">{score}</strong></span>
              </div>
            </div>

            {/* Combo */}
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-500/60 text-xs font-mono text-amber-200">
              <Zap className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
              <span>Combo: <strong className="text-yellow-300">{combo}x</strong></span>
            </div>
          </div>

          {/* Shooting Arena Canvas Box */}
          <div 
            onClick={handleMiss}
            className="relative w-full h-[360px] sm:h-[420px] rounded-3xl bg-gradient-to-b from-[#0b0502] via-[#050201] to-[#020100] border-2 border-amber-900/60 shadow-inner overflow-hidden cursor-crosshair select-none"
          >
            {/* Moon & Garden Silhouette Background */}
            <div className="absolute top-6 right-10 w-20 h-20 rounded-full bg-amber-200/20 blur-xl pointer-events-none" />
            <div className="absolute top-10 right-14 text-4xl opacity-70 pointer-events-none">🌕</div>
            <div className="absolute bottom-2 left-6 text-3xl opacity-40 pointer-events-none">🌸</div>
            <div className="absolute bottom-2 right-12 text-3xl opacity-40 pointer-events-none">🎋</div>

            {/* Render Targets */}
            {targets.map((target) => (
              <button
                key={target.id}
                onClick={(e) => handleShoot(target, e)}
                style={{ left: `${target.x}%`, top: `${target.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-full transition-transform hover:scale-125 active:scale-90 cursor-pointer animate-in zoom-in duration-150"
              >
                <span className="text-3xl sm:text-4xl filter drop-shadow-[0_0_10px_rgba(245,158,11,0.8)]">
                  {target.icon}
                </span>
              </button>
            ))}

            {/* Hit Popups */}
            {hitPopups.map((popup) => (
              <div
                key={popup.id}
                style={{ left: `${popup.x}%`, top: `${popup.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none text-amber-300 font-bold text-sm sm:text-base font-mono animate-bounce"
              >
                {popup.text}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* GAMEOVER STATE (Result & Reward) */}
      {gameState === 'gameover' && (
        <div className="relative z-10 py-8 max-w-lg mx-auto text-center space-y-6 animate-in zoom-in-95 duration-300">
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#2b1704] via-[#160a02] to-[#090401] border-2 border-amber-400/80 shadow-[0_0_40px_rgba(245,158,11,0.5)] space-y-4">
            <span className="text-6xl block">🏆✨</span>
            
            <h4 className="font-serif-dream text-2xl sm:text-3xl font-bold text-amber-100">
              Kết Thúc Thử Thách Xạ Kích!
            </h4>

            <div className="flex items-center justify-center gap-6 py-3 border-y border-amber-800/40">
              <div>
                <span className="text-xs text-amber-400/80 font-mono block">TỔNG ĐIỂM</span>
                <span className="font-serif-dream text-3xl font-bold text-amber-200">{score}</span>
              </div>
              <div className="w-px h-10 bg-amber-800/60" />
              <div>
                <span className="text-xs text-amber-400/80 font-mono block">XU NHẬN ĐƯỢC</span>
                <span className="font-serif-dream text-3xl font-bold text-yellow-400">
                  +{Math.max(20, Math.floor(score / 8))} 🪙
                </span>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-950 border border-amber-500/60 text-xs font-mono text-amber-300">
              <Award className="w-4 h-4 text-yellow-400" />
              <span>Danh Hiệu: {score > 400 ? 'Thần Tiễn Hoa Viên 🏹' : score > 200 ? 'Xạ Thủ Điêu Luyện ✨' : 'Tập Sự Hoa Viên 🌸'}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={handleStartGame}
              className="px-6 py-2.5 rounded-2xl bg-amber-950/90 hover:bg-amber-900 text-amber-100 text-xs sm:text-sm font-bold border border-amber-600/60 flex items-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Bắn Lại Lần Nữa 🎯</span>
            </button>

            <button
              onClick={onBackToHub}
              className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white text-xs sm:text-sm font-bold shadow-[0_0_20px_rgba(245,158,11,0.5)] transition-all cursor-pointer"
            >
              <span>Về Khu Vui Chơi 🏰</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
