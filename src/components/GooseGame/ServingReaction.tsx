import React, { useEffect } from 'react';
import { 
  Heart, 
  Sparkles, 
  RotateCcw, 
  BookOpen, 
  Award, 
  Flame, 
  Utensils, 
  Volume2, 
  VolumeX,
  ChefHat
} from 'lucide-react';
import { CookResult } from './types';
import { COOKWARE_CONFIG, HEAT_CONFIG, SPICES_LIST, getCharacterPreference } from './gameData';
import { CharacterItem, ProfileData } from '../../types';
import { playTastingSuccess, playTastingFail } from '../../utils/audio';

interface ServingReactionProps {
  cookResult: CookResult;
  targetChar: CharacterItem | ProfileData;
  isAuthor: boolean;
  onCookAgain: () => void;
  onNewHunt: () => void;
  onOpenRecipeBook: () => void;
  soundEnabled: boolean;
  onToggleSound?: () => void;
}

export const ServingReaction: React.FC<ServingReactionProps> = ({
  cookResult,
  targetChar,
  isAuthor,
  onCookAgain,
  onNewHunt,
  onOpenRecipeBook,
  soundEnabled,
  onToggleSound
}) => {
  const charName = isAuthor ? 'Tác Giả Mộng Tàn' : targetChar.name;
  const avatarUrl = isAuthor 
    ? (targetChar as ProfileData).avatarUrl 
    : (targetChar as CharacterItem).image;

  const charPreference = getCharacterPreference(targetChar, isAuthor);
  const isPerfectDish = cookResult.quality === 'perfect' || cookResult.quality === 'good';
  const isTargetFavorite = isPerfectDish && cookResult.matchedRecipe?.id === charPreference.preferredRecipe.id;

  // Sound play on mount
  useEffect(() => {
    if (isPerfectDish) {
      playTastingSuccess(soundEnabled);
    } else {
      playTastingFail(soundEnabled);
    }
  }, [isPerfectDish, soundEnabled]);

  // Dialogue text calculation
  let characterDialogue = '';
  if (isTargetFavorite) {
    characterDialogue = charPreference.successFeedback;
  } else if (isPerfectDish) {
    characterDialogue = isAuthor
      ? `“Món **${cookResult.dishName}** này ngon lắm bạn ơi! Tuy không phải món tác giả thèm nhất hôm nay nhưng tay nghề nấu ngỗng của bạn đỉnh thật sự! Cảm ơn bạn nha! 💖”`
      : `“Hương vị của **${cookResult.dishName}** rất vừa miệng và chuẩn vị. Cảm ơn tấm lòng của bạn, bữa ăn hôm nay khiến tâm trạng tôi tốt hơn rất nhiều.”`;
  } else {
    characterDialogue = charPreference.failFeedback;
  }

  return (
    <div className="relative w-full rounded-3xl bg-gradient-to-b from-[#1e060b] via-[#110306] to-[#070102] border-2 border-[rgba(204,0,0,0.6)] shadow-[0_0_60px_rgba(204,0,0,0.4)] p-4 sm:p-8 overflow-hidden animate-in zoom-in-95 duration-300">
      
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-3xl ${
          isPerfectDish ? 'bg-amber-500/30' : 'bg-zinc-700/30'
        }`} />
      </div>

      {/* Top Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-red-900/40">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">{isPerfectDish ? '✨' : '💨'}</span>
            <h3 className="font-serif-dream text-xl sm:text-2xl font-bold text-red-100 text-glow">
              Giai Đoạn 3: Dâng Món & Lời Bình Phẩm Của Nhân Vật
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-red-300/80 mt-1">
            Đánh giá chất lượng món ăn và mức độ hài lòng của <strong className="text-amber-300">{charName}</strong>
          </p>
        </div>

        {/* Sound Toggle */}
        {onToggleSound && (
          <button
            onClick={onToggleSound}
            className="p-2.5 rounded-2xl bg-black/60 hover:bg-red-950/80 text-red-300 border border-red-800/50 transition-colors cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-5 h-5 text-amber-400" /> : <VolumeX className="w-5 h-5 text-red-500" />}
          </button>
        )}
      </div>

      {/* Plated Dish Presentation Banner */}
      <div className="relative z-10 my-6 p-6 sm:p-8 rounded-3xl bg-black/60 border-2 border-red-900/60 shadow-2xl flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
        
        {/* Big Dish Platter Icon */}
        <div className="relative shrink-0">
          <div className={`w-28 h-28 sm:w-36 sm:h-36 rounded-3xl flex items-center justify-center text-6xl sm:text-7xl shadow-inner border-2 ${
            isPerfectDish 
              ? 'bg-gradient-to-br from-red-950 via-rose-900 to-amber-950 border-amber-400/80 shadow-[0_0_35px_rgba(245,158,11,0.5)]'
              : 'bg-gradient-to-br from-zinc-900 via-neutral-900 to-stone-950 border-zinc-700 shadow-[0_0_20px_rgba(0,0,0,0.8)]'
          }`}>
            <span>{cookResult.dishIcon}</span>
          </div>

          {/* Badge Quality Stamp */}
          <div className={`absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full text-xs font-bold font-mono border shadow-md ${
            cookResult.quality === 'perfect'
              ? 'bg-amber-500 text-amber-950 border-amber-300'
              : cookResult.quality === 'good'
              ? 'bg-emerald-600 text-white border-emerald-400'
              : 'bg-zinc-800 text-zinc-300 border-zinc-600'
          }`}>
            {cookResult.quality === 'perfect' ? '✦ ĐẠT CHUẨN NGỰ THIỆN' : cookResult.quality === 'good' ? '✦ KHÁ NGON' : '⚠️ THẤT BẠI'}
          </div>
        </div>

        {/* Dish Details */}
        <div className="flex-1 space-y-3">
          <div>
            <h4 className="font-serif-dream text-2xl sm:text-3xl font-bold text-red-100 flex flex-wrap items-center justify-center md:justify-start gap-2">
              <span>{cookResult.dishName}</span>
              {isTargetFavorite && (
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-950 border border-rose-500 text-rose-300 font-mono">
                  Món Ưa Thích Nhất ❤️
                </span>
              )}
            </h4>
            <p className="text-xs sm:text-sm text-red-300/90 italic mt-1 leading-relaxed">
              {cookResult.description}
            </p>
          </div>

          {/* Cookware & Spices Summary */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-1 text-xs">
            <span className="px-2.5 py-1 rounded-lg bg-[#140306] border border-red-900/60 text-red-200 flex items-center gap-1 font-mono">
              <Utensils className="w-3 h-3 text-rose-400" />
              {COOKWARE_CONFIG[cookResult.usedCookware].name}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#140306] border border-red-900/60 text-amber-300 flex items-center gap-1 font-mono">
              <Flame className="w-3 h-3 text-amber-400" />
              {HEAT_CONFIG[cookResult.usedHeat].name}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#140306] border border-red-900/60 text-red-300/90 font-mono">
              Gia vị: {cookResult.usedSpices.length > 0 
                ? cookResult.usedSpices.map(s => SPICES_LIST.find(sp => sp.id === s)?.name).join(', ') 
                : 'Không có'}
            </span>
          </div>
        </div>

      </div>

      {/* Character Dialogue Box */}
      <div className="relative z-10 my-6 p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-[#22070e] via-[#160408] to-[#0c0204] border-2 border-red-700/60 shadow-xl flex flex-col sm:flex-row items-center sm:items-start gap-5">
        
        {/* Character Avatar */}
        <div className="relative shrink-0 text-center">
          <img
            src={avatarUrl || 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=300'}
            alt={charName}
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-red-500/80 shadow-[0_0_20px_rgba(204,0,0,0.5)]"
          />
          <span className="block text-[11px] font-bold text-red-200 mt-2 truncate max-w-[100px]">
            {charName}
          </span>
          {isAuthor ? (
            <span className="text-[9px] text-amber-400 font-mono">Tác Giả</span>
          ) : (
            <span className="text-[9px] text-red-400 font-mono">{(targetChar as CharacterItem).category}</span>
          )}
        </div>

        {/* Dialogue Bubble */}
        <div className="flex-1 text-center sm:text-left space-y-3">
          <div className="flex items-center justify-center sm:justify-between gap-2">
            <span className="text-xs font-bold text-red-400 uppercase tracking-widest flex items-center gap-1.5">
              <span>💬</span> Lời Nhận Xét & Phản Ứng:
            </span>
            {isPerfectDish && (
              <span className="text-xs text-amber-400 flex items-center gap-1 font-mono">
                <Sparkles className="w-3.5 h-3.5" /> +100 Xu Mộng Tàn
              </span>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-black/60 border border-red-800/40 text-sm sm:text-base text-red-100 leading-relaxed font-serif-dream italic shadow-inner">
            {characterDialogue}
          </div>

          {/* Reward Status */}
          {isPerfectDish ? (
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
              <span className="px-3 py-1 rounded-full bg-red-950/80 border border-rose-500/60 text-xs font-bold text-rose-200 flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                Hảo Cảm +50
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-950/80 border border-amber-500/60 text-xs font-bold text-amber-200 flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                Đạt Danh Hiệu: Đầu Bếp Hoa Viên
              </span>
            </div>
          ) : (
            <p className="text-xs text-red-400/80 italic text-center sm:text-left">
              💡 Gợi ý: Hãy mở <strong>Thực Phổ Bí Truyền</strong> để xem chính xác dụng cụ, mức lửa và các gia vị bắt buộc cho món ăn nhé!
            </p>
          )}
        </div>

      </div>

      {/* Action Buttons Footer */}
      <div className="relative z-10 pt-4 border-t border-red-900/40 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onOpenRecipeBook}
          className="px-4 py-2.5 rounded-2xl bg-black/60 hover:bg-red-950/80 text-red-200 text-xs sm:text-sm font-bold border border-red-800/50 flex items-center gap-2 transition-colors cursor-pointer"
        >
          <BookOpen className="w-4 h-4 text-amber-400" />
          <span>Xem Lại Công Thức 📜</span>
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onCookAgain}
            className="px-5 py-2.5 rounded-2xl bg-red-950/90 hover:bg-red-900 text-red-100 text-xs sm:text-sm font-bold border border-red-600/60 flex items-center gap-2 transition-colors cursor-pointer"
          >
            <ChefHat className="w-4 h-4 text-rose-400" />
            <span>Nấu Món Khác</span>
          </button>

          <button
            onClick={onNewHunt}
            className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-[#cc0000] to-rose-700 hover:from-red-600 hover:to-rose-600 text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(204,0,0,0.5)] transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Bắt Mẻ Ngỗng Mới (Chơi Lại) 🪿</span>
          </button>
        </div>
      </div>

    </div>
  );
};
