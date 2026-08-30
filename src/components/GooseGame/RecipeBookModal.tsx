import React from 'react';
import { X, BookOpen, Sparkles, Flame, Utensils, Award } from 'lucide-react';
import { OFFICIAL_RECIPES, COOKWARE_CONFIG, HEAT_CONFIG, SPICES_LIST } from './gameData';
import { DishRecipe } from './types';

interface RecipeBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRecipe?: (recipe: DishRecipe) => void;
}

export const RecipeBookModal: React.FC<RecipeBookModalProps> = ({
  isOpen,
  onClose,
  onSelectRecipe
}) => {
  if (!isOpen) return null;

  return (
    <div 
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center p-2 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200 pt-16 pb-8 sm:py-8"
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-gradient-to-b from-[#1c060a] via-[#100305] to-[#080102] border-2 border-[rgba(204,0,0,0.6)] shadow-[0_0_60px_rgba(204,0,0,0.4)] rounded-3xl overflow-hidden my-auto"
      >
        
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-5 sm:px-8 py-4 border-b border-red-900/40 bg-[#120306]/95 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-red-600 to-rose-950 border border-red-400/60 flex items-center justify-center text-white shadow-lg text-lg">
              📜
            </div>
            <div>
              <h2 className="font-serif-dream text-lg sm:text-xl font-bold text-red-100 flex items-center gap-2">
                <span>Bí Truyền Ngự Thiện Thực Phổ</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-red-950 border border-red-600/50 text-red-300 font-mono">
                  6 Món Tuyệt Kỹ
                </span>
              </h2>
              <p className="text-[11px] sm:text-xs text-red-400/80">
                Sổ tay công thức gia vị & lửa chuẩn cho các món ăn từ ngỗng Mộng Tàn
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="px-3.5 py-1.5 rounded-full bg-red-950/90 hover:bg-[#cc0000] text-red-100 hover:text-white border border-red-500/80 shadow-[0_0_12px_rgba(204,0,0,0.5)] flex items-center gap-1.5 text-xs font-bold transition-all cursor-pointer"
            title="Đóng sách công thức"
          >
            <X className="w-4 h-4" />
            <span>Đóng ✕</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-8 max-h-[72vh] overflow-y-auto space-y-6 scrollbar-thin scrollbar-thumb-red-900">
          
          {/* Quick Guide Banner */}
          <div className="p-4 rounded-2xl bg-red-950/40 border border-red-800/40 flex items-start gap-3 text-xs sm:text-sm text-red-200/90 leading-relaxed">
            <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-amber-300">Quy tắc nêm nếm:</span> Để nấu thành công một món ăn, bạn cần chọn <strong>Đúng Nồi Niêu</strong>, chỉnh <strong>Đúng Mức Lửa</strong> và nêm <strong>Đầy Đủ Gia Vị Cốt Lõi</strong>. Nêm sai gia vị cấm kỵ hoặc để lửa quá đà sẽ tạo ra các món ăn hắc ám dở khóc dở cười!
            </div>
          </div>

          {/* Recipes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {OFFICIAL_RECIPES.map((recipe) => {
              const cookware = COOKWARE_CONFIG[recipe.cookware];
              const heat = HEAT_CONFIG[recipe.heat];

              return (
                <div
                  key={recipe.id}
                  className="group relative p-5 rounded-2xl bg-[#140407]/80 hover:bg-[#1a060a] border border-red-900/50 hover:border-red-500/80 transition-all duration-300 shadow-md flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    {/* Top Row: Icon + Name */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-red-950/80 border border-red-700/60 flex items-center justify-center text-2xl shadow-inner group-hover:scale-105 transition-transform">
                          {recipe.icon}
                        </div>
                        <div>
                          <h3 className="font-serif-dream text-base font-bold text-red-100 group-hover:text-red-200">
                            {recipe.name}
                          </h3>
                          <span className="text-[11px] font-medium text-amber-400/90">
                            ✦ {recipe.flavorTag}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-red-300/80 leading-relaxed italic">
                      {recipe.description}
                    </p>

                    {/* Requirements Box */}
                    <div className="pt-2 border-t border-red-900/40 space-y-2 text-xs">
                      {/* Tool & Heat */}
                      <div className="flex flex-wrap gap-2 items-center">
                        <span className="px-2.5 py-1 rounded-lg bg-black/60 border border-red-900/60 text-red-200 flex items-center gap-1.5 font-mono">
                          <Utensils className="w-3 h-3 text-rose-400" />
                          {cookware.icon} {cookware.name}
                        </span>
                        <span className={`px-2.5 py-1 rounded-lg bg-black/60 border ${heat.color} flex items-center gap-1.5 font-mono`}>
                          <Flame className="w-3 h-3 text-amber-400" />
                          {heat.icon} {heat.name}
                        </span>
                      </div>

                      {/* Required Spices */}
                      <div className="space-y-1">
                        <span className="text-[11px] text-red-400/80 font-semibold block">
                          Gia vị bắt buộc ({recipe.requiredSpices.length}):
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {recipe.requiredSpices.map((spiceId) => {
                            const sp = SPICES_LIST.find(s => s.id === spiceId);
                            if (!sp) return null;
                            return (
                              <span
                                key={spiceId}
                                className="px-2 py-0.5 rounded-md bg-red-950/70 border border-red-700/60 text-[11px] text-red-100 flex items-center gap-1 font-medium"
                              >
                                <span>{sp.icon}</span>
                                <span>{sp.name}</span>
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      {/* Forbidden Note */}
                      {recipe.forbiddenSpices && recipe.forbiddenSpices.length > 0 && (
                        <div className="text-[10px] text-rose-400/80 font-mono">
                          ⚠️ Tránh cho: {recipe.forbiddenSpices.map(id => SPICES_LIST.find(s => s.id === id)?.name).join(', ')}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Bottom Action */}
                  {onSelectRecipe && (
                    <div className="pt-3 mt-3 border-t border-red-900/30 flex justify-end">
                      <button
                        onClick={() => {
                          onSelectRecipe(recipe);
                          onClose();
                        }}
                        className="px-3 py-1.5 rounded-xl bg-red-950/80 hover:bg-red-800 text-red-100 text-xs font-bold flex items-center gap-1.5 border border-red-600/50 transition-colors cursor-pointer"
                      >
                        <Award className="w-3.5 h-3.5 text-amber-400" />
                        <span>Chọn nấu món này ✦</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* All Seasonings Glossary */}
          <div className="p-5 rounded-2xl bg-black/40 border border-red-900/40 space-y-3">
            <h4 className="text-xs font-bold text-red-200 uppercase tracking-wider flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5 text-rose-500" />
              <span>Bảng Phân Loại 12 Loại Gia Vị Thượng Phẩm</span>
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {SPICES_LIST.map((sp) => (
                <div 
                  key={sp.id}
                  className="p-2 rounded-xl bg-[#140306] border border-red-900/40 flex items-center gap-2 text-left"
                >
                  <span className="text-lg">{sp.icon}</span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-red-100 truncate">{sp.name}</p>
                    <p className="text-[10px] text-red-400/70 truncate">{sp.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-[#0a0103] border-t border-red-900/40 flex items-center justify-between text-xs text-red-400/70 font-mono">
          <span>Ngự Thiện Cổ Truyền · Mộng Tàn Quán ✦</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-red-950 hover:bg-[#cc0000] text-white font-bold transition-colors cursor-pointer border border-red-700/60"
          >
            Đã Hiểu ✕
          </button>
        </div>

      </div>
    </div>
  );
};
