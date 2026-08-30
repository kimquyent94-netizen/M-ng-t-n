import React, { useState } from 'react';
import { 
  Sparkles, 
  Trophy, 
  ChefHat, 
  BookOpen, 
  Volume2, 
  VolumeX, 
  Lock, 
  Unlock, 
  Coins, 
  Gamepad2,
  CheckCircle2,
  AlertCircle,
  X,
  Flame,
  ArrowRight
} from 'lucide-react';
import { ARCADE_GAMES_CATALOG, GameId, ArcadeGameInfo } from './types';
import { useArcadeStorage } from './useArcadeStorage';
import { GardenHunt } from '../GooseGame/GardenHunt';
import { KitchenCook } from '../GooseGame/KitchenCook';
import { ServingReaction } from '../GooseGame/ServingReaction';
import { RecipeBookModal } from '../GooseGame/RecipeBookModal';
import { ActiveGoose, CookResult } from '../GooseGame/types';
import { TeaSanctuaryGame } from './TeaSanctuaryGame';
import { ButterflyArcheryGame } from './ButterflyArcheryGame';
import { CharacterTriviaGame } from './CharacterTriviaGame';
import { DestinyCardGame } from './DestinyCardGame';
import { AppData, CharacterItem, ProfileData } from '../../types';

interface ArcadeHubProps {
  appData: AppData;
  soundEnabled: boolean;
  onToggleSound?: () => void;
}

export const ArcadeHub: React.FC<ArcadeHubProps> = ({
  appData,
  soundEnabled,
  onToggleSound
}) => {
  const { coins, unlockedGames, addCoins, isGameUnlocked, unlockGame } = useArcadeStorage(soundEnabled);
  
  // Current active game
  const [activeGameId, setActiveGameId] = useState<GameId>('goose-hunt');
  
  // Unlock Modal
  const [unlockModalGame, setUnlockModalGame] = useState<ArcadeGameInfo | null>(null);
  const [unlockFeedback, setUnlockFeedback] = useState<{ success: boolean; message: string } | null>(null);

  // Goose game stages state
  const [gooseStage, setGooseStage] = useState<'hunt' | 'cook' | 'serve'>('hunt');
  const [caughtGeese, setCaughtGeese] = useState<ActiveGoose[]>([]);
  const [cookResult, setCookResult] = useState<CookResult | null>(null);
  const [targetChar, setTargetChar] = useState<CharacterItem | ProfileData>(
    appData.characters.length > 0 ? appData.characters[0] : appData.profile
  );
  const [isServingAuthor, setIsServingAuthor] = useState<boolean>(false);
  const [recipeBookOpen, setRecipeBookOpen] = useState(false);
  const [totalCooked, setTotalCooked] = useState<number>(0);

  // Handle Tab Switch / Click
  const handleSelectGame = (game: ArcadeGameInfo) => {
    if (isGameUnlocked(game.id)) {
      setActiveGameId(game.id);
    } else {
      setUnlockFeedback(null);
      setUnlockModalGame(game);
    }
  };

  // Handle Unlocking
  const handleConfirmUnlock = () => {
    if (!unlockModalGame) return;
    const res = unlockGame(unlockModalGame.id);
    setUnlockFeedback(res);
    if (res.success) {
      setTimeout(() => {
        setActiveGameId(unlockModalGame.id);
        setUnlockModalGame(null);
      }, 1200);
    }
  };

  // Goose Game Handlers
  const handleCompleteHunt = (geese: ActiveGoose[]) => {
    setCaughtGeese(geese);
    setGooseStage('cook');
  };

  const handleFinishCooking = (
    result: CookResult,
    target: CharacterItem | ProfileData,
    isAuthor: boolean
  ) => {
    setCookResult(result);
    setTargetChar(target);
    setIsServingAuthor(isAuthor);
    setTotalCooked(prev => prev + 1);
    
    // Reward coins into persistent wallet
    if (result.quality === 'perfect' || result.quality === 'good') {
      addCoins(100);
    }
    setGooseStage('serve');
  };

  const handleCookAgain = () => {
    setGooseStage('cook');
  };

  const handleNewHunt = () => {
    setCaughtGeese([]);
    setCookResult(null);
    setGooseStage('hunt');
  };

  return (
    <section 
      id="section-goosegame" 
      data-section="goosegame" 
      className="relative w-full py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20"
    >
      {/* SECTION HEADER & COIN WALLET */}
      <div className="text-center max-w-4xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-red-950 via-rose-950 to-amber-950 border border-red-500/70 text-xs font-mono text-red-100 mb-3 shadow-[0_0_20px_rgba(204,0,0,0.5)]">
          <Gamepad2 className="w-4 h-4 text-amber-400 animate-pulse" />
          <span>HOA VIÊN GIẢI TRÍ QUÁN ✦ HỆ THỐNG TRÒ CHƠI & MỞ KHÓA BẰNG XU</span>
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
        </div>

        <h2 className="font-serif-dream text-3xl sm:text-4xl lg:text-5xl font-bold text-red-100 mb-3 text-glow">
          Mộng Tàn Tiên Viên ✦ Khu Vui Chơi & Trò Chơi Mở Khóa
        </h2>
        
        <p className="text-sm sm:text-base text-red-300/80 leading-relaxed font-light max-w-2xl mx-auto">
          Săn ngỗng nấu ngự thiện để kiếm <strong>Xu Hoa Viên</strong> 🪙 ✦ Dùng Xu tích lũy để mở khóa các trò chơi bí mật như Trà Đạo, Bắn Cung Hoa Viên, Khảo Thí Tri Thức & Quẻ Duyên!
        </p>

        {/* Global Wallet Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          {/* Shiny Coin Badge */}
          <div className="px-5 py-2 rounded-2xl bg-gradient-to-r from-amber-950/90 via-yellow-950/80 to-amber-950/90 border-2 border-amber-400/80 text-amber-100 flex items-center gap-2.5 font-mono shadow-[0_0_25px_rgba(245,158,11,0.4)] animate-in fade-in">
            <Coins className="w-5 h-5 text-yellow-400 animate-bounce" />
            <span className="text-xs sm:text-sm font-bold">
              Ví Xu Hoa Viên: <strong className="text-base sm:text-lg text-yellow-300 ml-1">{coins}</strong> 🪙
            </span>
          </div>

          <div className="px-4 py-2 rounded-2xl bg-black/60 border border-red-900/60 text-xs text-red-200 flex items-center gap-1.5 font-mono">
            <ChefHat className="w-4 h-4 text-rose-400" />
            <span>Nấu Đúng Món: <strong className="text-emerald-400">+100 Xu</strong></span>
          </div>

          <div className="px-4 py-2 rounded-2xl bg-black/60 border border-red-900/60 text-xs text-red-200 flex items-center gap-1.5 font-mono">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Đã Mở Khóa: <strong className="text-amber-300">{unlockedGames.length}/{ARCADE_GAMES_CATALOG.length}</strong> Game</span>
          </div>
        </div>

        {/* ARCADE GAME SELECTOR TABS */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 mt-8 text-left">
          {ARCADE_GAMES_CATALOG.map((game) => {
            const unlocked = isGameUnlocked(game.id);
            const isCurrent = activeGameId === game.id;

            return (
              <button
                key={game.id}
                onClick={() => handleSelectGame(game)}
                className={`p-3 rounded-2xl border-2 transition-all flex flex-col justify-between text-left relative overflow-hidden group cursor-pointer ${
                  isCurrent
                    ? 'bg-gradient-to-b from-red-950 to-rose-950 border-red-500 text-white shadow-[0_0_20px_rgba(204,0,0,0.6)] scale-[1.03]'
                    : unlocked
                    ? 'bg-black/50 border-red-900/50 hover:border-red-600/70 text-red-200 hover:scale-[1.01]'
                    : 'bg-zinc-950/60 border-zinc-800 text-zinc-400 hover:border-amber-500/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-2xl">{game.icon}</span>
                    {unlocked ? (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/60 text-emerald-300 flex items-center gap-1">
                        <Unlock className="w-2.5 h-2.5" /> Mở
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-950/80 border border-amber-500/60 text-amber-300 flex items-center gap-1">
                        <Lock className="w-2.5 h-2.5" /> {game.cost} Xu
                      </span>
                    )}
                  </div>
                  <h4 className="font-serif-dream text-xs sm:text-sm font-bold text-white leading-tight">
                    {game.title}
                  </h4>
                  <p className="text-[10px] text-red-300/70 line-clamp-1 mt-0.5">
                    {game.subtitle}
                  </p>
                </div>

                <div className="mt-2 pt-2 border-t border-red-900/30 flex items-center justify-between text-[10px] font-mono">
                  <span className={isCurrent ? 'text-amber-300 font-bold' : 'text-red-400/80'}>
                    {isCurrent ? '● Đang Chơi' : unlocked ? 'Chơi Ngay ➔' : 'Nhấn Mở Khóa'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ACTIVE GAME VIEWPORT */}
      <div className="relative">
        
        {/* GAME 1: GOOSE HUNT & COOK */}
        {activeGameId === 'goose-hunt' && (
          <div>
            {/* 3 Steps Pipeline Tracker for Goose Game */}
            <div className="grid grid-cols-3 max-w-xl mx-auto gap-2 mb-6">
              <div className={`p-2 rounded-xl border text-center transition-all ${
                gooseStage === 'hunt' 
                  ? 'bg-red-950/90 border-red-500 text-white shadow-[0_0_12px_rgba(204,0,0,0.5)] font-bold' 
                  : caughtGeese.length >= 10 
                  ? 'bg-black/60 border-emerald-600/60 text-emerald-400' 
                  : 'bg-black/30 border-red-950 text-red-400/50'
              }`}>
                <span className="text-xs block">1. Săn Ngỗng (10 Con)</span>
              </div>
              <div className={`p-2 rounded-xl border text-center transition-all ${
                gooseStage === 'cook' 
                  ? 'bg-red-950/90 border-red-500 text-white shadow-[0_0_12px_rgba(204,0,0,0.5)] font-bold' 
                  : cookResult 
                  ? 'bg-black/60 border-emerald-600/60 text-emerald-400' 
                  : 'bg-black/30 border-red-950 text-red-400/50'
              }`}>
                <span className="text-xs block">2. Nồi Niêu & Gia Vị</span>
              </div>
              <div className={`p-2 rounded-xl border text-center transition-all ${
                gooseStage === 'serve' 
                  ? 'bg-red-950/90 border-red-500 text-white shadow-[0_0_12px_rgba(204,0,0,0.5)] font-bold' 
                  : 'bg-black/30 border-red-950 text-red-400/50'
              }`}>
                <span className="text-xs block">3. Dâng Món (+100 Xu)</span>
              </div>
            </div>

            {gooseStage === 'hunt' && (
              <GardenHunt
                onCompleteHunt={handleCompleteHunt}
                soundEnabled={soundEnabled}
                onToggleSound={onToggleSound}
              />
            )}

            {gooseStage === 'cook' && (
              <KitchenCook
                caughtGeese={caughtGeese}
                characters={appData.characters}
                profile={appData.profile}
                onFinishCooking={handleFinishCooking}
                onBackToHunt={() => setGooseStage('hunt')}
                soundEnabled={soundEnabled}
                onToggleSound={onToggleSound}
              />
            )}

            {gooseStage === 'serve' && cookResult && (
              <ServingReaction
                cookResult={cookResult}
                targetChar={targetChar}
                isAuthor={isServingAuthor}
                onCookAgain={handleCookAgain}
                onNewHunt={handleNewHunt}
                onOpenRecipeBook={() => setRecipeBookOpen(true)}
                soundEnabled={soundEnabled}
                onToggleSound={onToggleSound}
              />
            )}

            <RecipeBookModal
              isOpen={recipeBookOpen}
              onClose={() => setRecipeBookOpen(false)}
            />
          </div>
        )}

        {/* GAME 2: TEA SANCTUARY */}
        {activeGameId === 'tea-sanctuary' && (
          <TeaSanctuaryGame
            characters={appData.characters}
            profile={appData.profile}
            soundEnabled={soundEnabled}
            onToggleSound={onToggleSound}
            onEarnCoins={addCoins}
            onBackToHub={() => setActiveGameId('goose-hunt')}
          />
        )}

        {/* GAME 3: BUTTERFLY ARCHERY */}
        {activeGameId === 'butterfly-archery' && (
          <ButterflyArcheryGame
            soundEnabled={soundEnabled}
            onToggleSound={onToggleSound}
            onEarnCoins={addCoins}
            onBackToHub={() => setActiveGameId('goose-hunt')}
          />
        )}

        {/* GAME 4: CHARACTER TRIVIA */}
        {activeGameId === 'character-trivia' && (
          <CharacterTriviaGame
            characters={appData.characters}
            soundEnabled={soundEnabled}
            onToggleSound={onToggleSound}
            onEarnCoins={addCoins}
            onBackToHub={() => setActiveGameId('goose-hunt')}
          />
        )}

        {/* GAME 5: DESTINY CARDS */}
        {activeGameId === 'destiny-cards' && (
          <DestinyCardGame
            characters={appData.characters}
            soundEnabled={soundEnabled}
            onToggleSound={onToggleSound}
            onEarnCoins={addCoins}
            onBackToHub={() => setActiveGameId('goose-hunt')}
          />
        )}

      </div>

      {/* UNLOCK MODAL */}
      {unlockModalGame && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg rounded-3xl bg-gradient-to-b from-[#24060c] via-[#140306] to-[#070102] border-2 border-amber-500/70 shadow-[0_0_50px_rgba(245,158,11,0.5)] p-6 sm:p-8 overflow-hidden animate-in zoom-in-95">
            
            {/* Close Button */}
            <button
              onClick={() => setUnlockModalGame(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-black/60 text-red-300 hover:text-white border border-red-800/50 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="text-center space-y-2 mb-6">
              <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-red-950 to-amber-950 border-2 border-amber-400 flex items-center justify-center text-4xl shadow-[0_0_25px_rgba(245,158,11,0.5)]">
                <span>{unlockModalGame.icon}</span>
              </div>
              <h3 className="font-serif-dream text-2xl font-bold text-red-100">
                Mở Khóa {unlockModalGame.title}
              </h3>
              <p className="text-xs sm:text-sm text-red-300/80">
                {unlockModalGame.description}
              </p>
            </div>

            {/* Features List */}
            <div className="p-4 rounded-2xl bg-black/60 border border-red-900/50 space-y-2 mb-6 text-xs text-red-200">
              <span className="font-bold text-amber-300 block font-mono">✦ ĐẶC ĐIỂM TRÒ CHƠI:</span>
              {unlockModalGame.features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* Cost & Balance Comparison */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-amber-950/80 to-red-950/80 border border-amber-500/50 mb-6 font-mono text-xs sm:text-sm">
              <div>
                <span className="text-red-300/80 block text-[11px]">CHI PHÍ MỞ KHÓA</span>
                <span className="font-bold text-amber-300 text-base sm:text-lg">{unlockModalGame.cost} Xu 🪙</span>
              </div>
              <div className="text-right">
                <span className="text-red-300/80 block text-[11px]">VÍ HIỆN TẠI</span>
                <span className={`font-bold text-base sm:text-lg ${coins >= unlockModalGame.cost ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {coins} Xu 🪙
                </span>
              </div>
            </div>

            {/* Feedback Alert */}
            {unlockFeedback && (
              <div className={`p-3.5 rounded-2xl mb-4 text-xs font-mono flex items-center gap-2 ${
                unlockFeedback.success 
                  ? 'bg-emerald-950 border border-emerald-400 text-emerald-200' 
                  : 'bg-rose-950 border border-rose-400 text-rose-200'
              }`}>
                {unlockFeedback.success ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertCircle className="w-4 h-4 text-rose-400" />}
                <span>{unlockFeedback.message}</span>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col gap-3">
              {coins >= unlockModalGame.cost ? (
                <button
                  onClick={handleConfirmUnlock}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 hover:from-amber-500 hover:to-yellow-500 text-black font-serif-dream text-base font-bold shadow-[0_0_25px_rgba(245,158,11,0.6)] flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Unlock className="w-5 h-5" />
                  <span>Dùng {unlockModalGame.cost} Xu Mở Khóa Ngay 🔓</span>
                </button>
              ) : (
                <div className="space-y-2 text-center">
                  <p className="text-xs text-rose-400/90 font-mono">
                    ⚠️ Bạn cần thêm <strong>{unlockModalGame.cost - coins} Xu</strong> nữa.
                  </p>
                  <button
                    onClick={() => {
                      setUnlockModalGame(null);
                      setActiveGameId('goose-hunt');
                      setGooseStage('hunt');
                    }}
                    className="w-full py-3 rounded-2xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-serif-dream text-sm font-bold shadow-[0_0_20px_rgba(204,0,0,0.5)] flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <span>Vào Săn Ngỗng & Nấu Ăn Kiếm Xu Ngay 🪿</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
