import React, { useState } from 'react';
import { Heart, Globe2, Eye, Plus, Edit3, Trash2, Pin, PinOff, Sparkles, Compass } from 'lucide-react';
import { OpenWorldItem } from '../types';
import { playHeartPop } from '../utils/audio';

interface OpenWorldSectionProps {
  openWorlds: OpenWorldItem[];
  onSelectOpenWorld: (ow: OpenWorldItem) => void;
  onLikeOpenWorld: (id: string) => void;
  likedWorldIds: string[];
  soundEnabled: boolean;
  isCreatorMode: boolean;
  onAddNewOpenWorld: () => void;
  onEditOpenWorld: (ow: OpenWorldItem) => void;
  onDeleteOpenWorld: (id: string) => void;
  onToggleParade: (id: string) => void;
}

export const OpenWorldSection: React.FC<OpenWorldSectionProps> = ({
  openWorlds,
  onSelectOpenWorld,
  onLikeOpenWorld,
  likedWorldIds,
  soundEnabled,
  isCreatorMode,
  onAddNewOpenWorld,
  onEditOpenWorld,
  onDeleteOpenWorld,
  onToggleParade,
}) => {
  const handleLike = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    onLikeOpenWorld(id);
    playHeartPop(soundEnabled);
  };

  return (
    <section id="section-openworlds" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 border-b border-[rgba(204,0,0,0.25)] pb-4">
        <div>
          <div className="flex items-center gap-2 text-red-500 font-serif-dream text-xs tracking-widest uppercase">
            <span>✦ UNIVERSE & WORLDBUILDING</span>
            <span>·</span>
            <span>OPEN WORLDS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif-dream font-black text-[#cc0000] text-glow mt-1 flex items-center gap-3">
            <span>Thế Giới Mộng Cảnh</span>
            <span className="font-chinese text-2xl text-red-600">「 开放世界 」</span>
          </h2>
          <p className="text-xs sm:text-sm text-red-300/70 mt-1 max-w-xl">
            Các vũ trụ Open World (OW) rộng lớn với nhiều phe phái, sự kiện phân nhánh và luật lệ mộng cảnh được Mộng Tàn thiết kế cho trải nghiệm roleplay tự do.
          </p>
        </div>

        {/* Action Tools */}
        {isCreatorMode && (
          <button
            onClick={onAddNewOpenWorld}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-red-700 to-[#cc0000] hover:from-red-600 hover:to-red-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-[0_0_15px_rgba(204,0,0,0.4)] cursor-pointer transition-all hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            <span>+ Thêm Thế Giới Mới</span>
          </button>
        )}
      </div>

      {/* Grid of Open Worlds */}
      {openWorlds.length === 0 ? (
        <div className="text-center py-16 bg-[#0a0305] border border-[rgba(204,0,0,0.25)] rounded-2xl p-8">
          <p className="text-red-400/60 font-serif-dream text-lg">Chưa có thế giới Open World nào được tạo lập.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {openWorlds.map((ow, index) => {
            const isLiked = likedWorldIds.includes(ow.id);

            return (
              <div
                key={ow.id}
                onClick={() => onSelectOpenWorld(ow)}
                className="group relative rounded-2xl bg-[#0a0305] border border-[rgba(204,0,0,0.35)] hover:border-[#cc0000] p-3.5 sm:p-5 flex flex-col justify-between transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[0_10px_35px_rgba(204,0,0,0.35)] cursor-pointer overflow-hidden backdrop-blur-sm"
              >
                <div>
                  {/* Top Image Banner */}
                  <div className="relative w-full h-36 sm:h-48 md:h-56 rounded-xl overflow-hidden bg-black/80 border border-[rgba(204,0,0,0.2)] group-hover:border-[rgba(204,0,0,0.6)] transition-colors">
                    <img
                      src={ow.image}
                      alt={ow.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop';
                      }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-85 group-hover:opacity-70 transition-opacity" />

                    {/* Badges */}
                    <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 flex gap-1.5 sm:gap-2">
                      <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-black/80 backdrop-blur-md border border-[rgba(204,0,0,0.5)] text-[11px] sm:text-xs font-bold text-red-200">
                        {ow.genre}
                      </span>
                      {ow.featuredInParade && (
                        <span className="px-2 py-0.5 sm:px-2 sm:py-1 rounded-md bg-[#25050a]/90 border border-[rgba(204,0,0,0.6)] text-[11px] sm:text-xs text-amber-300 font-mono flex items-center gap-1">
                          <span>🦢</span>
                          <span className="hidden xs:inline sm:inline">Đoàn Ngỗng</span>
                        </span>
                      )}
                    </div>

                    {/* Like button */}
                    <button
                      onClick={(e) => handleLike(e, ow.id)}
                      className={`absolute top-2.5 right-2.5 sm:top-3 sm:right-3 p-2 sm:p-2.5 rounded-full backdrop-blur-md border transition-all duration-300 cursor-pointer ${
                        isLiked
                          ? 'bg-[#cc0000] border-red-400 text-white shadow-[0_0_12px_#cc0000] scale-110'
                          : 'bg-black/60 border-[rgba(204,0,0,0.4)] text-red-300 hover:text-white hover:bg-red-950/80 hover:scale-110'
                      }`}
                      title={isLiked ? 'Đã thích' : 'Thả tim thế giới này'}
                    >
                      <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isLiked ? 'fill-white' : ''}`} />
                    </button>

                    {/* World Name over image */}
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-3 text-left">
                      <h3 className="font-serif-dream text-lg sm:text-2xl font-black text-red-300 group-hover:text-red-200 text-glow transition-colors line-clamp-1">
                        {ow.name}
                      </h3>
                    </div>
                  </div>

                  {/* Premise & Factions snippet */}
                  <div className="mt-3 sm:mt-4 text-left space-y-2 sm:space-y-2.5">
                    <p className="text-xs sm:text-sm text-red-100/80 font-serif leading-relaxed line-clamp-2">
                      {ow.premise}
                    </p>

                    {ow.factions && (
                      <div className="p-2 sm:p-2.5 rounded-lg bg-[#070204]/90 border border-[rgba(204,0,0,0.25)] text-xs text-red-300/80">
                        <span className="font-bold text-red-400 block mb-0.5 sm:mb-1 text-[11px] sm:text-xs">Các Phe Phái Tiêu Biểu:</span>
                        <p className="whitespace-pre-line font-mono text-[10px] sm:text-[11px] line-clamp-2 text-red-300/70">
                          {ow.factions}
                        </p>
                      </div>
                    )}

                    {/* Tags & Link Badges */}
                    <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 pt-0.5 sm:pt-1">
                      {ow.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded bg-[#160407] border border-[rgba(204,0,0,0.3)] text-red-300/80"
                        >
                          #{tag}
                        </span>
                      ))}
                      {ow.linkGgai && (
                        <span className="text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded bg-[#180407] border border-[rgba(204,0,0,0.4)] text-red-300">
                          GGAI
                        </span>
                      )}
                      {ow.linkWeb && (
                        <span className="text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded bg-[#180407] border border-[rgba(204,0,0,0.4)] text-red-300">
                          Web
                        </span>
                      )}
                      {ow.linkOther && (
                        <span className="text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded bg-amber-950/70 border border-amber-800/80 text-amber-300 font-mono">
                          Code
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer bar */}
                <div className="mt-4 pt-3 border-t border-[rgba(204,0,0,0.25)] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-red-400 font-medium">
                    <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-[#cc0000] text-[#cc0000]' : 'text-red-500/70'}`} />
                    <span>{ow.likes} người yêu thích</span>
                  </div>

                  <div className="flex items-center gap-2 text-red-400 font-serif-dream group-hover:translate-x-1 transition-transform">
                    <span>Khám phá bản đồ & cốt truyện</span>
                    <Compass className="w-4 h-4 text-red-400" />
                  </div>
                </div>

                {/* Creator Mode Controls */}
                {isCreatorMode && (
                  <div 
                    onClick={(e) => e.stopPropagation()} 
                    className="mt-3 pt-2.5 border-t border-[rgba(204,0,0,0.25)] flex items-center justify-between gap-1 bg-black/60 -mx-5 -mb-5 p-2.5 rounded-b-2xl"
                  >
                    <button
                      onClick={() => onToggleParade(ow.id)}
                      className={`px-2 py-1 rounded text-xs flex items-center gap-1.5 ${
                        ow.featuredInParade
                          ? 'bg-amber-950 border border-amber-600 text-amber-300'
                          : 'bg-[#180407] border border-[rgba(204,0,0,0.4)] text-red-400'
                      }`}
                    >
                      {ow.featuredInParade ? <PinOff className="w-3 h-3" /> : <Pin className="w-3 h-3" />}
                      <span className="text-[11px]">{ow.featuredInParade ? 'Gỡ khỏi ngỗng' : 'Ghim vào ngỗng'}</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => onEditOpenWorld(ow)}
                        className="px-2.5 py-1 rounded bg-[#200508] hover:bg-red-900 border border-[rgba(204,0,0,0.5)] text-red-200 text-xs flex items-center gap-1"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>Sửa</span>
                      </button>

                      <button
                        onClick={() => onDeleteOpenWorld(ow.id)}
                        className="p-1 rounded bg-red-950/80 hover:bg-red-900 border border-red-700 text-red-300 text-xs"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

    </section>
  );
};
