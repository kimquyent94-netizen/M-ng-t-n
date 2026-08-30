import React, { useState } from 'react';
import { 
  Flame, 
  Utensils, 
  Sparkles, 
  BookOpen, 
  RotateCcw, 
  Check, 
  AlertCircle, 
  ChefHat, 
  Volume2, 
  VolumeX,
  ArrowLeft
} from 'lucide-react';
import { CookwareType, HeatLevel, SpiceId, ActiveGoose, CookResult } from './types';
import { 
  COOKWARE_CONFIG, 
  HEAT_CONFIG, 
  SPICES_LIST, 
  evaluateCooking, 
  getCharacterPreference 
} from './gameData';
import { CharacterItem, ProfileData } from '../../types';
import { playSpiceSprinkle, playSizzleCooking, playPageFlip } from '../../utils/audio';
import { RecipeBookModal } from './RecipeBookModal';

interface KitchenCookProps {
  caughtGeese: ActiveGoose[];
  characters: CharacterItem[];
  profile: ProfileData;
  onFinishCooking: (result: CookResult, targetChar: CharacterItem | ProfileData, isAuthor: boolean) => void;
  onBackToHunt: () => void;
  soundEnabled: boolean;
  onToggleSound?: () => void;
}

export const KitchenCook: React.FC<KitchenCookProps> = ({
  caughtGeese,
  characters,
  profile,
  onFinishCooking,
  onBackToHunt,
  soundEnabled,
  onToggleSound
}) => {
  // Target character state (Defaults to first character or author)
  const [selectedTargetId, setSelectedTargetId] = useState<string>(
    characters.length > 0 ? characters[0].id : 'author-profile'
  );

  // Cooking station state
  const [selectedCookware, setSelectedCookware] = useState<CookwareType>('oven');
  const [selectedHeat, setSelectedHeat] = useState<HeatLevel>('high');
  const [selectedSpices, setSelectedSpices] = useState<SpiceId[]>([]);
  const [isCooking, setIsCooking] = useState(false);
  const [recipeBookOpen, setRecipeBookOpen] = useState(false);

  // Determine current target object
  const isAuthor = selectedTargetId === 'author-profile';
  const currentTarget = isAuthor 
    ? profile 
    : (characters.find(c => c.id === selectedTargetId) || characters[0] || profile);

  const charPreference = getCharacterPreference(currentTarget, isAuthor);

  // Add / Remove Spice
  const handleToggleSpice = (spiceId: SpiceId) => {
    playSpiceSprinkle(soundEnabled);
    if (selectedSpices.includes(spiceId)) {
      setSelectedSpices(prev => prev.filter(id => id !== spiceId));
    } else {
      setSelectedSpices(prev => [...prev, spiceId]);
    }
  };

  // Reset Pot
  const handleClearPot = () => {
    setSelectedSpices([]);
  };

  // Execute Cooking
  const handleStartCooking = () => {
    setIsCooking(true);
    playSizzleCooking(soundEnabled);

    setTimeout(() => {
      setIsCooking(false);
      const evalResult = evaluateCooking(selectedCookware, selectedHeat, selectedSpices);
      
      const finalResult: CookResult = {
        isSuccess: evalResult.matchedRecipe !== null && evalResult.quality === 'perfect',
        dishId: evalResult.matchedRecipe?.id || 'mystery-dish',
        dishName: evalResult.dishName,
        dishIcon: evalResult.dishIcon,
        description: evalResult.description,
        quality: evalResult.quality,
        matchedRecipe: evalResult.matchedRecipe || undefined,
        usedCookware: selectedCookware,
        usedHeat: selectedHeat,
        usedSpices: selectedSpices
      };

      onFinishCooking(finalResult, currentTarget, isAuthor);
    }, 2200);
  };

  return (
    <div className="relative w-full rounded-3xl bg-gradient-to-b from-[#1c060a] via-[#100305] to-[#070102] border-2 border-[rgba(204,0,0,0.6)] shadow-[0_0_50px_rgba(204,0,0,0.4)] p-4 sm:p-8 overflow-hidden">
      
      {/* Top Header & Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-red-900/40">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToHunt}
            className="p-2.5 rounded-2xl bg-black/60 hover:bg-red-950/80 text-red-300 border border-red-800/50 transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-bold"
            title="Quay lại bắt ngỗng"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Vườn Ngỗng</span>
          </button>
          <div>
            <div className="flex items-center gap-2">
              <ChefHat className="w-6 h-6 text-rose-500" />
              <h3 className="font-serif-dream text-xl sm:text-2xl font-bold text-red-100 text-glow">
                Giai Đoạn 2: Ngự Trù Nấu Nướng & Nêm Nếm
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-red-300/80 mt-0.5">
              Sử dụng <strong className="text-amber-300">10 Thịt Ngỗng Tươi</strong> đã bắt để phục vụ món ăn cho nhân vật!
            </p>
          </div>
        </div>

        {/* Right Tools */}
        <div className="flex items-center gap-3">
          {/* Recipe Book Button */}
          <button
            onClick={() => {
              playPageFlip(soundEnabled);
              setRecipeBookOpen(true);
            }}
            className="px-4 py-2 rounded-2xl bg-gradient-to-r from-red-950 to-rose-900 hover:from-red-900 hover:to-rose-800 border border-red-500/70 text-red-100 text-xs sm:text-sm font-bold flex items-center gap-2 shadow-[0_0_15px_rgba(225,29,72,0.4)] transition-all cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>Mở Thực Phổ Bí Truyền 📜</span>
          </button>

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
      </div>

      {/* Target Character Selection Bar */}
      <div className="my-6 p-4 rounded-2xl bg-black/50 border border-red-900/50 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-red-300 uppercase tracking-wider flex items-center gap-1.5">
            <span>🥀</span> Chọn Nhân Vật Nhận Món:
          </span>
          <span className="text-[11px] text-amber-400/80 font-mono">
            {characters.length + 1} Nhân vật có sẵn
          </span>
        </div>

        {/* Character Tabs Carousel */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-red-900">
          {/* Option: Tác Giả Mộng Tàn */}
          <button
            onClick={() => setSelectedTargetId('author-profile')}
            className={`px-3.5 py-2 rounded-2xl border flex items-center gap-2.5 transition-all shrink-0 cursor-pointer ${
              selectedTargetId === 'author-profile'
                ? 'bg-red-950/90 border-red-500 text-red-100 shadow-[0_0_15px_rgba(204,0,0,0.5)] scale-105'
                : 'bg-black/40 border-red-900/50 text-red-400 hover:bg-red-950/40'
            }`}
          >
            <img
              src={profile.avatarUrl || 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=200'}
              alt="Mộng Tàn"
              className="w-7 h-7 rounded-full object-cover border border-red-400"
            />
            <div className="text-left">
              <p className="text-xs font-bold">Mộng Tàn (Tác Giả)</p>
              <p className="text-[9px] text-amber-400 font-mono">🍗 Thích Thịt & Matcha</p>
            </div>
          </button>

          {/* Real Characters from App Data */}
          {characters.map((char) => {
            const isSelected = selectedTargetId === char.id;
            return (
              <button
                key={char.id}
                onClick={() => setSelectedTargetId(char.id)}
                className={`px-3.5 py-2 rounded-2xl border flex items-center gap-2.5 transition-all shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-red-950/90 border-red-500 text-red-100 shadow-[0_0_15px_rgba(204,0,0,0.5)] scale-105'
                    : 'bg-black/40 border-red-900/50 text-red-400 hover:bg-red-950/40'
                }`}
              >
                <img
                  src={char.image}
                  alt={char.name}
                  className="w-7 h-7 rounded-full object-cover border border-red-500/60"
                />
                <div className="text-left">
                  <p className="text-xs font-bold truncate max-w-[130px]">{char.name}</p>
                  <p className="text-[9px] text-red-400 font-mono">{char.category}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Character Order Dialog Bubble */}
        <div className="p-3.5 rounded-xl bg-gradient-to-r from-[#20060b] to-[#120306] border border-red-700/50 flex items-start gap-3 animate-in fade-in">
          <span className="text-xl">💬</span>
          <div className="text-xs sm:text-sm text-red-200/95 leading-relaxed">
            <span className="font-bold text-amber-300 block mb-0.5">
              Khẩu vị & Yêu cầu của {isAuthor ? 'Tác Giả Mộng Tàn' : currentTarget.name}:
            </span>
            <p className="italic text-red-100/90">
              {charPreference.requestText}
            </p>
          </div>
        </div>
      </div>

      {/* Main Cooking Workstation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-6">
        
        {/* Left Column: Cookware & Fire Control (4 cols) */}
        <div className="lg:col-span-4 space-y-5">
          
          {/* Cookware Section */}
          <div className="p-4 sm:p-5 rounded-2xl bg-black/40 border border-red-900/40 space-y-3">
            <h4 className="text-xs font-bold text-red-200 uppercase tracking-wider flex items-center gap-2">
              <Utensils className="w-4 h-4 text-rose-500" />
              <span>1. Chọn Dụng Cụ Nồi Niêu</span>
            </h4>
            <div className="grid grid-cols-2 gap-2.5">
              {(Object.keys(COOKWARE_CONFIG) as CookwareType[]).map((cwKey) => {
                const cw = COOKWARE_CONFIG[cwKey];
                const isSelected = selectedCookware === cwKey;
                return (
                  <button
                    key={cwKey}
                    onClick={() => setSelectedCookware(cwKey)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-red-950/90 border-red-500 text-white shadow-[0_0_12px_rgba(204,0,0,0.5)] ring-1 ring-red-400'
                        : 'bg-[#120306] border-red-900/40 text-red-300/80 hover:bg-red-950/30'
                    }`}
                  >
                    <span className="text-2xl block mb-1">{cw.icon}</span>
                    <p className="text-xs font-bold">{cw.name}</p>
                    <p className="text-[10px] text-red-400/70 mt-0.5 truncate">{cw.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Heat Control Section */}
          <div className="p-4 sm:p-5 rounded-2xl bg-black/40 border border-red-900/40 space-y-3">
            <h4 className="text-xs font-bold text-red-200 uppercase tracking-wider flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-500" />
              <span>2. Điều Chỉnh Độ Lửa</span>
            </h4>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(HEAT_CONFIG) as HeatLevel[]).map((hKey) => {
                const heat = HEAT_CONFIG[hKey];
                const isSelected = selectedHeat === hKey;
                return (
                  <button
                    key={hKey}
                    onClick={() => setSelectedHeat(hKey)}
                    className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                      isSelected
                        ? `bg-black/90 ${heat.color} shadow-[0_0_14px_rgba(245,158,11,0.4)] scale-105 font-bold`
                        : 'bg-[#120306] border-red-900/40 text-red-400/70 hover:bg-red-950/30'
                    }`}
                  >
                    <span className="text-base block mb-0.5">{heat.icon}</span>
                    <p className="text-xs font-bold">{heat.name.split(' ')[0]}</p>
                    <p className="text-[9px] opacity-70 mt-0.5">{hKey === 'low' ? 'Nhỏ' : hKey === 'med' ? 'Vừa' : 'Lớn'}</p>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column: Spice Rack & Active Cooking Pot (8 cols) */}
        <div className="lg:col-span-8 space-y-5">
          
          {/* Active Pot Preview Area */}
          <div className="relative p-6 rounded-3xl bg-gradient-to-b from-[#140407] to-[#0a0203] border-2 border-red-900/60 shadow-inner flex flex-col items-center justify-center text-center overflow-hidden min-h-[200px]">
            
            {/* Animated Flame Aura beneath Pot */}
            <div 
              className={`absolute bottom-0 w-64 h-24 rounded-full blur-2xl transition-all ${
                selectedHeat === 'high'
                  ? 'bg-red-600/40 scale-125'
                  : selectedHeat === 'med'
                  ? 'bg-amber-600/30 scale-100'
                  : 'bg-yellow-600/20 scale-75'
              }`} 
            />

            {/* Cookware Icon Display */}
            <div className={`relative z-10 text-6xl sm:text-7xl mb-2 select-none transition-transform ${isCooking ? 'animate-bounce' : 'hover:scale-105'}`}>
              {COOKWARE_CONFIG[selectedCookware].icon}
              {isCooking && (
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-2xl animate-ping">
                  ♨️
                </div>
              )}
            </div>

            <p className="relative z-10 font-serif-dream text-lg font-bold text-red-100">
              {COOKWARE_CONFIG[selectedCookware].name} · {HEAT_CONFIG[selectedHeat].name}
            </p>

            {/* In-Pot Spices List */}
            <div className="relative z-10 flex flex-wrap items-center justify-center gap-1.5 mt-3 max-w-md min-h-[32px]">
              {selectedSpices.length === 0 ? (
                <span className="text-xs text-red-400/60 italic">
                  Chưa nêm gia vị nào vào nồi (Chọn bên dưới)
                </span>
              ) : (
                selectedSpices.map((spiceId) => {
                  const sp = SPICES_LIST.find(s => s.id === spiceId);
                  if (!sp) return null;
                  return (
                    <span
                      key={spiceId}
                      onClick={() => handleToggleSpice(spiceId)}
                      className="px-2.5 py-1 rounded-lg bg-red-950/80 border border-red-600/60 text-xs text-red-100 flex items-center gap-1 font-medium shadow-md cursor-pointer hover:bg-red-800 transition-colors"
                      title="Bấm để lấy bớt gia vị ra"
                    >
                      <span>{sp.icon}</span>
                      <span>{sp.name}</span>
                      <span className="text-[10px] text-red-400 ml-1">✕</span>
                    </span>
                  );
                })
              )}
            </div>

            {/* Clear Pot Button if spices added */}
            {selectedSpices.length > 0 && (
              <button
                onClick={handleClearPot}
                className="relative z-10 mt-3 text-[11px] text-red-400 hover:text-red-200 flex items-center gap-1 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Rửa sạch nồi nêm lại từ đầu</span>
              </button>
            )}
          </div>

          {/* Spice Rack (12 Seasonings) */}
          <div className="p-4 sm:p-5 rounded-2xl bg-black/40 border border-red-900/40 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-red-200 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>3. Kệ Gia Vị & Thảo Mộc (Chọn để nêm vào nồi)</span>
              </h4>
              <span className="text-[11px] text-red-400/80 font-mono">
                Đã nêm: {selectedSpices.length} loại
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
              {SPICES_LIST.map((spice) => {
                const isSelected = selectedSpices.includes(spice.id);
                return (
                  <button
                    key={spice.id}
                    onClick={() => handleToggleSpice(spice.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all relative group cursor-pointer ${
                      isSelected
                        ? 'bg-red-950/90 border-red-400 text-white shadow-[0_0_12px_rgba(225,29,72,0.4)] scale-102 ring-1 ring-red-400'
                        : 'bg-[#120306] border-red-900/40 text-red-300/80 hover:bg-red-950/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xl">{spice.icon}</span>
                      {isSelected && (
                        <span className="w-4 h-4 rounded-full bg-red-600 text-white flex items-center justify-center text-[10px] font-bold">
                          ✓
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-bold mt-1 text-red-100 group-hover:text-white">
                      {spice.name}
                    </p>
                    <p className="text-[9px] text-red-400/70 truncate mt-0.5">
                      {spice.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Action Footer: Big Cook Button */}
      <div className="pt-4 border-t border-red-900/40 flex flex-wrap items-center justify-between gap-4">
        <div className="text-xs text-red-300/80 font-mono">
          ✦ Đang nấu phục vụ: <strong className="text-amber-300">{isAuthor ? 'Tác Giả Mộng Tàn' : currentTarget.name}</strong>
        </div>

        <button
          onClick={handleStartCooking}
          disabled={isCooking}
          className={`px-8 py-4 rounded-2xl font-serif-dream text-base font-bold flex items-center gap-3 shadow-[0_0_30px_rgba(204,0,0,0.6)] transition-all cursor-pointer ${
            isCooking
              ? 'bg-red-950 text-red-400 cursor-not-allowed animate-pulse'
              : 'bg-gradient-to-r from-[#cc0000] via-rose-600 to-amber-600 hover:from-red-600 hover:to-amber-500 text-white hover:scale-105'
          }`}
        >
          {isCooking ? (
            <>
              <span className="animate-spin text-xl">♨️</span>
              <span>ĐANG NỔI LỬA NẤU MÓN & NÊM NẾM...</span>
            </>
          ) : (
            <>
              <ChefHat className="w-5 h-5 text-white" />
              <span>NỔI LỬA NẤU MÓN CHO NHÂN VẬT NGAY! ✦</span>
            </>
          )}
        </button>
      </div>

      {/* Recipe Book Modal */}
      <RecipeBookModal
        isOpen={recipeBookOpen}
        onClose={() => setRecipeBookOpen(false)}
        onSelectRecipe={(recipe) => {
          setSelectedCookware(recipe.cookware);
          setSelectedHeat(recipe.heat);
          setSelectedSpices(recipe.requiredSpices);
        }}
      />

    </div>
  );
};
