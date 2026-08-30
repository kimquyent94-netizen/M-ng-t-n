import React, { useState } from 'react';
import { Sparkles, Trophy, ChefHat, BookOpen, Volume2, VolumeX } from 'lucide-react';
import { GardenHunt } from './GardenHunt';
import { KitchenCook } from './KitchenCook';
import { ServingReaction } from './ServingReaction';
import { RecipeBookModal } from './RecipeBookModal';
import { ActiveGoose, CookResult } from './types';
import { AppData, CharacterItem, ProfileData } from '../../types';

interface GooseGameSectionProps {
  appData: AppData;
  soundEnabled: boolean;
  onToggleSound?: () => void;
}

export const GooseGameSection: React.FC<GooseGameSectionProps> = ({
  appData,
  soundEnabled,
  onToggleSound
}) => {
  const [gameStage, setGameStage] = useState<'hunt' | 'cook' | 'serve'>('hunt');
  const [caughtGeese, setCaughtGeese] = useState<ActiveGoose[]>([]);
  const [cookResult, setCookResult] = useState<CookResult | null>(null);
  const [targetChar, setTargetChar] = useState<CharacterItem | ProfileData>(
    appData.characters.length > 0 ? appData.characters[0] : appData.profile
  );
  const [isServingAuthor, setIsServingAuthor] = useState<boolean>(false);
  const [recipeBookOpen, setRecipeBookOpen] = useState(false);

  // Cumulative game stats
  const [totalCooked, setTotalCooked] = useState<number>(0);
  const [totalCoins, setTotalCoins] = useState<number>(0);

  // Step 1 Finish Hunt -> Enter Kitchen
  const handleCompleteHunt = (geese: ActiveGoose[]) => {
    setCaughtGeese(geese);
    setGameStage('cook');
  };

  // Step 2 Finish Cooking -> Enter Serving
  const handleFinishCooking = (
    result: CookResult,
    target: CharacterItem | ProfileData,
    isAuthor: boolean
  ) => {
    setCookResult(result);
    setTargetChar(target);
    setIsServingAuthor(isAuthor);
    setTotalCooked(prev => prev + 1);
    if (result.quality === 'perfect' || result.quality === 'good') {
      setTotalCoins(prev => prev + 100);
    }
    setGameStage('serve');
  };

  // Actions from Stage 3
  const handleCookAgain = () => {
    setGameStage('cook');
  };

  const handleNewHunt = () => {
    setCaughtGeese([]);
    setCookResult(null);
    setGameStage('hunt');
  };

  return (
    <section 
      id="section-goosegame" 
      data-section="goosegame" 
      className="relative w-full py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20"
    >
      {/* SECTION HEADER */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/80 border border-red-600/60 text-xs font-mono text-red-200 mb-3 shadow-[0_0_15px_rgba(204,0,0,0.4)]">
          <span className="animate-spin text-sm">🪿</span>
          <span>TRÒ CHƠI HOA VIÊN · BẮT NGỖNG NẤU NƯỚNG</span>
          <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
        </div>

        <h2 className="font-serif-dream text-3xl sm:text-4xl lg:text-5xl font-bold text-red-100 mb-3 text-glow">
          Mộng Tàn Ngỗng Quán ✦ Ngự Thiện Phòng
        </h2>
        
        <p className="text-sm sm:text-base text-red-300/80 leading-relaxed font-light">
          Săn đuổi đàn ngỗng muôn màu trong hoa viên đêm trăng ✦ Tự tay nêm nếm gia vị, canh lửa chuẩn công thức cổ truyền và dâng món phục vụ các nhân vật yêu thích!
        </p>

        {/* Global Mini Stats Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-5">
          <div className="px-3.5 py-1.5 rounded-xl bg-black/60 border border-red-900/60 text-xs text-red-200 flex items-center gap-1.5 font-mono">
            <ChefHat className="w-3.5 h-3.5 text-rose-400" />
            <span>Món Đã Nấu: <strong className="text-amber-300">{totalCooked}</strong></span>
          </div>
          <div className="px-3.5 py-1.5 rounded-xl bg-black/60 border border-red-900/60 text-xs text-red-200 flex items-center gap-1.5 font-mono">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>Xu Kiếm Được: <strong className="text-amber-300">{totalCoins}</strong> 🪙</span>
          </div>
          <button
            onClick={() => setRecipeBookOpen(true)}
            className="px-3.5 py-1.5 rounded-xl bg-red-950/80 hover:bg-red-900 border border-red-600/60 text-xs text-red-100 flex items-center gap-1.5 font-bold transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>Thực Phổ Bí Truyền 📜</span>
          </button>
        </div>

        {/* 3 Steps Pipeline Tracker */}
        <div className="grid grid-cols-3 max-w-xl mx-auto gap-2 mt-6">
          <div className={`p-2 rounded-xl border text-center transition-all ${
            gameStage === 'hunt' 
              ? 'bg-red-950/90 border-red-500 text-white shadow-[0_0_12px_rgba(204,0,0,0.5)] font-bold' 
              : caughtGeese.length >= 10 
              ? 'bg-black/60 border-emerald-600/60 text-emerald-400' 
              : 'bg-black/30 border-red-950 text-red-400/50'
          }`}>
            <span className="text-xs block">1. Săn Ngỗng (10 Con)</span>
          </div>
          <div className={`p-2 rounded-xl border text-center transition-all ${
            gameStage === 'cook' 
              ? 'bg-red-950/90 border-red-500 text-white shadow-[0_0_12px_rgba(204,0,0,0.5)] font-bold' 
              : cookResult 
              ? 'bg-black/60 border-emerald-600/60 text-emerald-400' 
              : 'bg-black/30 border-red-950 text-red-400/50'
          }`}>
            <span className="text-xs block">2. Nồi Niêu & Gia Vị</span>
          </div>
          <div className={`p-2 rounded-xl border text-center transition-all ${
            gameStage === 'serve' 
              ? 'bg-red-950/90 border-red-500 text-white shadow-[0_0_12px_rgba(204,0,0,0.5)] font-bold' 
              : 'bg-black/30 border-red-950 text-red-400/50'
          }`}>
            <span className="text-xs block">3. Dâng Món & Bình Phẩm</span>
          </div>
        </div>
      </div>

      {/* GAME STAGE RENDERER */}
      {gameStage === 'hunt' && (
        <GardenHunt
          onCompleteHunt={handleCompleteHunt}
          soundEnabled={soundEnabled}
          onToggleSound={onToggleSound}
        />
      )}

      {gameStage === 'cook' && (
        <KitchenCook
          caughtGeese={caughtGeese}
          characters={appData.characters}
          profile={appData.profile}
          onFinishCooking={handleFinishCooking}
          onBackToHunt={() => setGameStage('hunt')}
          soundEnabled={soundEnabled}
          onToggleSound={onToggleSound}
        />
      )}

      {gameStage === 'serve' && cookResult && (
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

      {/* Global Recipe Book Modal */}
      <RecipeBookModal
        isOpen={recipeBookOpen}
        onClose={() => setRecipeBookOpen(false)}
      />
    </section>
  );
};
