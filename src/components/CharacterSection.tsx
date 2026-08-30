import React, { useState } from 'react';
import { Heart, ExternalLink, Sparkles, Plus, Edit3, Trash2, Eye, Pin, PinOff, Tag, Search, BookOpen, Bot } from 'lucide-react';
import { CharacterItem, CategoryType } from '../types';
import { playHeartPop } from '../utils/audio';

interface CharacterSectionProps {
  characters: CharacterItem[];
  onSelectCharacter: (char: CharacterItem) => void;
  onLikeCharacter: (id: string) => void;
  likedCharacterIds: string[];
  soundEnabled: boolean;
  isCreatorMode: boolean;
  onAddNewCharacter: () => void;
  onEditCharacter: (char: CharacterItem) => void;
  onDeleteCharacter: (id: string) => void;
  onToggleParade: (id: string) => void;
  onOpenPassport?: (charId: string) => void;
  onOpenAIChat?: (character: CharacterItem) => void;
}

export const CharacterSection: React.FC<CharacterSectionProps> = ({
  characters,
  onSelectCharacter,
  onLikeCharacter,
  likedCharacterIds,
  soundEnabled,
  isCreatorMode,
  onAddNewCharacter,
  onEditCharacter,
  onDeleteCharacter,
  onToggleParade,
  onOpenPassport,
  onOpenAIChat,
}) => {

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['ALL', 'BL', 'GL', 'BG', 'OW', 'Khác'];

  const filteredCharacters = characters.filter((char) => {
    const matchCategory = selectedCategory === 'ALL' || char.category === selectedCategory;
    const matchSearch =
      char.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      char.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      char.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCategory && matchSearch;
  });

  const handleLike = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    onLikeCharacter(id);
    playHeartPop(soundEnabled);
  };

  return (
    <section id="section-characters" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Section Header with Gothic Aesthetics */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 border-b border-[rgba(204,0,0,0.25)] pb-4">
        <div>
          <div className="flex items-center gap-2 text-red-500 font-serif-dream text-xs tracking-widest uppercase">
            <span>✦ RESIDUES OF A DREAM</span>
            <span>·</span>
            <span>ROLEPLAY BOTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif-dream font-black text-[#cc0000] text-glow mt-1 flex items-center gap-3">
            <span>Danh Sách Nhân Vật</span>
            <span className="font-chinese text-2xl text-red-600">「 角色 」</span>
          </h2>
          <p className="text-xs sm:text-sm text-red-300/70 mt-1 max-w-xl">
            Lướt qua những tạo vật trong giấc mơ của Mộng Tàn. Nhấp vào để đọc toàn bộ Lore, cốt truyện, kịch bản mở đầu và lấy link GGAI / Web bot.
          </p>
        </div>

        {/* Action Tools */}
        <div className="flex flex-wrap items-center gap-2">
          {isCreatorMode && (
            <button
              onClick={onAddNewCharacter}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-red-700 to-[#cc0000] hover:from-red-600 hover:to-red-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-[0_0_15px_rgba(204,0,0,0.4)] cursor-pointer transition-all hover:scale-105"
            >
              <Plus className="w-4 h-4" />
              <span>+ Thêm Nhân Vật Mới</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
        
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#cc0000] text-white shadow-[0_0_15px_rgba(204,0,0,0.5)] border border-red-400'
                  : 'bg-[#140407] text-red-300/80 hover:text-red-100 hover:bg-red-950/60 border border-[rgba(204,0,0,0.3)]'
              }`}
            >
              {cat === 'ALL' ? 'Tất cả' : cat}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-red-500" />
          <input
            type="text"
            placeholder="Tìm theo tên, thể loại..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-full bg-[#080204] border border-[rgba(204,0,0,0.35)] text-red-100 placeholder-red-700/80 focus:outline-none focus:border-[#cc0000]"
          />
        </div>
      </div>

      {/* Characters Cards Grid - With bouncy hover & blur transition */}
      {filteredCharacters.length === 0 ? (
        <div className="text-center py-16 bg-[#0a0305] border border-[rgba(204,0,0,0.25)] rounded-2xl p-8">
          <p className="text-red-400/60 font-serif-dream text-lg">Không tìm thấy nhân vật phù hợp trong mộng cảnh.</p>
          {isCreatorMode && (
            <button
              onClick={onAddNewCharacter}
              className="mt-4 px-4 py-2 rounded-xl bg-[#200508] border border-[rgba(204,0,0,0.5)] text-red-200 text-xs font-medium hover:bg-red-900"
            >
              + Tạo nhân vật đầu tiên ngay
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {filteredCharacters.map((char, index) => {
            const isLiked = likedCharacterIds.includes(char.id);

            return (
              <div
                key={char.id}
                onClick={() => onSelectCharacter(char)}
                style={{ animationDelay: `${index * 80}ms` }}
                className="group relative rounded-xl sm:rounded-2xl bg-[#0a0305] border border-[rgba(204,0,0,0.35)] hover:border-[#cc0000] p-2.5 sm:p-3.5 flex flex-col justify-between transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[0_10px_30px_rgba(204,0,0,0.35)] cursor-pointer overflow-hidden backdrop-blur-sm"
              >
                {/* Image Showcase with bouncing zoom effect */}
                <div>
                  <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-black/80 border border-[rgba(204,0,0,0.2)] group-hover:border-[rgba(204,0,0,0.6)] transition-colors">
                    <img
                      src={char.image}
                      alt={char.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108 filter contrast-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop';
                      }}
                    />

                    {/* Gradient Overlay for bottom text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                    {/* Top Badges */}
                    <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
                      <span className="px-2 py-0.5 rounded-md bg-black/85 backdrop-blur-md border border-[rgba(204,0,0,0.5)] text-[10px] font-bold text-red-300">
                        {char.category}
                      </span>
                      {char.featuredInParade && (
                        <span className="px-1.5 py-0.5 rounded-md bg-[#25050a]/90 border border-[rgba(204,0,0,0.6)] text-[10px] text-amber-300 font-mono flex items-center gap-1">
                          <span>🦢</span>
                          <span className="hidden group-hover:inline">Đoàn Ngỗng</span>
                        </span>
                      )}
                    </div>

                    {/* Heart Button */}
                    <button
                      onClick={(e) => handleLike(e, char.id)}
                      className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-md border transition-all duration-300 cursor-pointer ${
                        isLiked
                          ? 'bg-[#cc0000] border-red-400 text-white shadow-[0_0_12px_#cc0000] scale-110'
                          : 'bg-black/60 border-[rgba(204,0,0,0.4)] text-red-300 hover:text-white hover:bg-red-950/80 hover:scale-110'
                      }`}
                      title={isLiked ? 'Đã thích' : 'Thả tim'}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-white' : ''}`} />
                    </button>

                    {/* Bottom image snippet on hover */}
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 text-left transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-[11px] font-serif italic text-red-200/90 line-clamp-2 drop-shadow-md">
                        {char.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Character Name & Tags */}
                  <div className="mt-3 text-left">
                    <h3 className="font-serif-dream text-base font-bold text-red-300 group-hover:text-red-200 text-glow transition-colors line-clamp-1">
                      {char.name}
                    </h3>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {char.tags.slice(0, 3).map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[9px] px-1.5 py-0.5 rounded bg-[#160407] border border-[rgba(204,0,0,0.3)] text-red-300/80"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer: Likes + Passport + Links indicator */}
                <div className="mt-3 pt-2.5 border-t border-[rgba(204,0,0,0.25)] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-red-400 font-medium">
                    <div className="flex items-center gap-1">
                      <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-[#cc0000] text-[#cc0000]' : 'text-red-500/70'}`} />
                      <span>{char.likes}</span>
                    </div>

                    {onOpenPassport && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenPassport(char.id);
                        }}
                        className="px-1.5 py-0.5 rounded bg-red-950/70 hover:bg-[#cc0000] border border-red-900/60 hover:border-transparent text-[10px] text-red-300 hover:text-white transition-all flex items-center gap-1 cursor-pointer"
                        title="Xem Hộ Chiếu"
                      >
                        <BookOpen className="w-2.5 h-2.5" />
                        <span>Passport</span>
                      </button>
                    )}

                    {onOpenAIChat && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenAIChat(char);
                        }}
                        className="px-1.5 py-0.5 rounded bg-purple-950/80 hover:bg-purple-700 border border-purple-800/80 hover:border-transparent text-[10px] text-purple-300 hover:text-white transition-all flex items-center gap-1 cursor-pointer shadow-sm"
                        title="Trò chuyện AI & Gieo quẻ vận mệnh cùng nhân vật"
                      >
                        <Bot className="w-2.5 h-2.5 text-purple-300" />
                        <span>Chat AI</span>
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">

                    {char.linkGgai && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#180407] border border-[rgba(204,0,0,0.4)] text-red-300">
                        GGAI
                      </span>
                    )}
                    {char.linkWeb && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#180407] border border-[rgba(204,0,0,0.4)] text-red-300">
                        Web
                      </span>
                    )}
                    {char.linkOther && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-950/70 border border-amber-800/80 text-amber-300 font-mono">
                        Code
                      </span>
                    )}
                    <span className="text-xs text-red-400/80 group-hover:translate-x-0.5 transition-transform flex items-center">
                      <Eye className="w-3.5 h-3.5 ml-1 text-red-400" />
                    </span>
                  </div>
                </div>

                {/* Creator Control Floating Bar */}
                {isCreatorMode && (
                  <div 
                    onClick={(e) => e.stopPropagation()} 
                    className="mt-2 pt-2 border-t border-[rgba(204,0,0,0.25)] flex items-center justify-between gap-1 bg-black/60 -mx-3.5 -mb-3.5 p-2 rounded-b-2xl"
                  >
                    <button
                      onClick={() => onToggleParade(char.id)}
                      className={`p-1.5 rounded text-xs flex items-center gap-1 ${
                        char.featuredInParade
                          ? 'bg-amber-950 border border-amber-600 text-amber-300'
                          : 'bg-[#180407] border border-[rgba(204,0,0,0.4)] text-red-400'
                      }`}
                      title={char.featuredInParade ? 'Gỡ khỏi đàn ngỗng' : 'Ghim vào đoàn ngỗng kéo'}
                    >
                      {char.featuredInParade ? <PinOff className="w-3 h-3" /> : <Pin className="w-3 h-3" />}
                    </button>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => onEditCharacter(char)}
                        className="p-1.5 rounded bg-[#200508] hover:bg-red-900 border border-[rgba(204,0,0,0.5)] text-red-200 text-xs flex items-center gap-1"
                        title="Chỉnh sửa thông tin"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span className="text-[10px]">Sửa</span>
                      </button>

                      <button
                        onClick={() => onDeleteCharacter(char.id)}
                        className="p-1.5 rounded bg-red-950/80 hover:bg-red-900 border border-red-700 text-red-300 text-xs"
                        title="Xóa nhân vật này"
                      >
                        <Trash2 className="w-3 h-3" />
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
