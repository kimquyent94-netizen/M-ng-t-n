import React, { useState, useEffect } from 'react';
import { 
  Compass, 
  Sparkles, 
  BookOpen, 
  Plus, 
  MapPin, 
  Heart, 
  Search, 
  Filter, 
  SlidersHorizontal,
  ChevronRight,
  Globe,
  Moon,
  Trash2
} from 'lucide-react';
import { AppData, CharacterItem, CharacterPassport, PassportWaypoint, RealmType } from '../../types';
import { WorldMapCanvas } from './WorldMapCanvas';
import { PassportModal } from './PassportModal';
import { LoveQuoteModal } from './LoveQuoteModal';
import { getRandomLoveQuote } from '../../data/loveQuotes';
import { playHeartPop, playPageFlip, playSparkleChime, playStampThud } from '../../utils/audio';

interface PassportSectionProps {
  appData: AppData;
  onUpdatePassport: (charId: string, updatedPassport: CharacterPassport) => void;
  onAddPassportComment: (characterId: string, userName: string, avatarIcon: string, content: string) => Promise<void>;
  onLikePassportComment: (commentId: string) => void;
  onJumpToCharacter: (charId: string) => void;
  isCreatorMode?: boolean;
  soundEnabled: boolean;
  targetCharId?: string | null;
  shouldOpenBooklet?: boolean;
  onClearTargetChar?: () => void;
  onOpenAIChat?: (character: CharacterItem) => void;
}

export const PassportSection: React.FC<PassportSectionProps> = ({
  appData,
  onUpdatePassport,
  onAddPassportComment,
  onLikePassportComment,
  onJumpToCharacter,
  isCreatorMode = false,
  soundEnabled,
  targetCharId,
  shouldOpenBooklet = false,
  onClearTargetChar,
  onOpenAIChat,
}) => {
  const characters = appData.characters || [];
  const passports = appData.passports || {};

  const [selectedCharId, setSelectedCharId] = useState<string>(
    characters[0]?.id || 'char-1'
  );
  const [realm, setRealm] = useState<RealmType>('earth');
  const [activeWaypoint, setActiveWaypoint] = useState<PassportWaypoint | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Passport Modal State
  const [openedPassportCharId, setOpenedPassportCharId] = useState<string | null>(null);

  // Sync external targeted character
  useEffect(() => {
    if (targetCharId) {
      setSelectedCharId(targetCharId);
      setActiveWaypoint(null);
      if (shouldOpenBooklet) {
        setOpenedPassportCharId(targetCharId);
      }
      if (onClearTargetChar) {
        onClearTargetChar();
      }
    }
  }, [targetCharId, shouldOpenBooklet]);

  // Love Quote Popup
  const [quoteModal, setQuoteModal] = useState<{ isOpen: boolean; location: string; quote?: string }>({
    isOpen: false,
    location: '',
    quote: '',
  });

  // Creator Add Waypoint Form State
  const [isAddingWaypoint, setIsAddingWaypoint] = useState(false);
  const [wpForm, setWpForm] = useState<Partial<PassportWaypoint>>({
    name: 'Kyoto · Rừng Trúc',
    realm: 'earth',
    x: 82,
    y: 39,
    dateOrEra: 'Thời kỳ Mộng Tàn',
    description: 'Nơi lưu lại dấu chân dịu dàng giữa ngàn khói sương.',
    loveQuote: getRandomLoveQuote(),
  });

  // Selected Character Object & its Passport data
  const selectedChar = characters.find((c) => c.id === selectedCharId) || characters[0] || null;
  const currentPassport: CharacterPassport = (selectedChar && passports[selectedChar.id]) || {
    characterId: selectedChar?.id || '',
    passportNumber: `MT-PASS-${(selectedChar?.id || '2026').toUpperCase()}`,
    issueRealm: selectedChar?.category === 'OW' ? 'Dị Giới Khởi Nguyên' : 'Trần Gian / Dị Giới',
    waypoints: [],
    stamps: [],
    comments: [],
  };

  // Filtered Characters for bottom bar
  const filteredChars = characters.filter((c) => {
    const matchesCategory = categoryFilter === 'ALL' || c.category === categoryFilter;
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSelectCharacter = (char: CharacterItem) => {
    setSelectedCharId(char.id);
    setActiveWaypoint(null);
    playSparkleChime(soundEnabled);
  };

  const handleMapClickForCoord = (x: number, y: number) => {
    setWpForm((prev) => ({
      ...prev,
      x,
      y,
      realm,
    }));
    setIsAddingWaypoint(true);
  };

  const handleSaveWaypoint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedChar || !wpForm.name?.trim()) return;

    const newWaypoint: PassportWaypoint = {
      id: `wp-${Date.now()}`,
      name: wpForm.name.trim(),
      realm: wpForm.realm || realm,
      x: Number(wpForm.x) || 50,
      y: Number(wpForm.y) || 50,
      dateOrEra: wpForm.dateOrEra || 'Kỷ Nguyên Mộng Tàn',
      description: wpForm.description || 'Dấu chân lưu lại trong giấc mộng.',
      loveQuote: wpForm.loveQuote || getRandomLoveQuote(),
    };

    const updatedWaypoints = [...(currentPassport.waypoints || []), newWaypoint];
    onUpdatePassport(selectedChar.id, {
      ...currentPassport,
      waypoints: updatedWaypoints,
    });

    setIsAddingWaypoint(false);
    playStampThud(soundEnabled);
  };

  const handleDeleteWaypoint = (wpId: string) => {
    if (!selectedChar) return;
    const updatedWaypoints = (currentPassport.waypoints || []).filter((w) => w.id !== wpId);
    onUpdatePassport(selectedChar.id, {
      ...currentPassport,
      waypoints: updatedWaypoints,
    });
    if (activeWaypoint?.id === wpId) {
      setActiveWaypoint(null);
    }
  };

  return (
    <section id="section-passport" data-section="passport" className="relative w-full py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      
      {/* SECTION HEADER */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1c0508] border border-[rgba(204,0,0,0.5)] shadow-md shadow-red-950/50 mb-4">
          <Compass className="w-4 h-4 text-[#cc0000] animate-spin" style={{ animationDuration: '30s' }} />
          <span className="font-serif-dream text-xs font-bold tracking-widest text-red-200 uppercase">
            HỘ CHIẾU & DẤU CHÂN THỜI KHÔNG
          </span>
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
        </div>

        <h2 className="font-serif-dream text-2xl sm:text-3xl lg:text-4xl font-bold text-red-100 mb-3 tracking-wide">
          Vết Tích Lữ Hành Của Các Nhân Vật
        </h2>
        <p className="text-sm text-gray-300 leading-relaxed">
          Khám phá những vùng đất nhân vật từng đi qua trên <strong className="text-red-200">Trần Gian</strong> và <strong className="text-purple-300">Dị Giới</strong>. Nhấp vào từng điểm để lắng nghe lời tâm tình si dại và mở cuốn Hộ Chiếu độc bản.
        </p>
      </div>

      {/* FULL MAP CANVAS CONTAINER */}
      <div className="relative mb-6">
        <WorldMapCanvas
          realm={realm}
          setRealm={setRealm}
          selectedChar={selectedChar}
          waypoints={currentPassport.waypoints || []}
          activeWaypoint={activeWaypoint}
          setActiveWaypoint={setActiveWaypoint}
          onOpenPassport={(charId) => setOpenedPassportCharId(charId)}
          onOpenQuoteModal={(loc, q) => setQuoteModal({ isOpen: true, location: loc, quote: q })}
          isCreatorMode={isCreatorMode}
          onMapClickForCoord={handleMapClickForCoord}
          soundEnabled={soundEnabled}
        />
      </div>

      {/* ACTIVE CHARACTER SUMMARY & QUICK ACTIONS BAR */}
      {selectedChar && (
        <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-[#180407] via-[#0e0204] to-[#180407] border border-[rgba(204,0,0,0.4)] shadow-xl flex flex-wrap items-center justify-between gap-4">
          
          {/* Character Avatar & Name */}
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#cc0000] shadow-md shadow-black/80 flex-shrink-0">
              <img
                src={selectedChar.image}
                alt={selectedChar.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif-dream text-base sm:text-lg font-bold text-red-100">
                  {selectedChar.name}
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-950 border border-red-600/60 text-red-300 font-bold">
                  {selectedChar.category}
                </span>
              </div>
              <p className="text-xs text-red-400/80 line-clamp-1 italic">
                “{currentPassport.customQuote || selectedChar.tagline}”
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            
            {/* Open Passport Button */}
            <button
              id="btn-open-physical-passport"
              onClick={() => {
                setOpenedPassportCharId(selectedChar.id);
                playPageFlip(soundEnabled);
              }}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#cc0000] to-[#8a0606] hover:scale-105 text-white text-xs font-bold flex items-center gap-2 transition-all shadow-lg shadow-red-950 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Mở Hộ Chiếu Đóng Dấu ✦</span>
            </button>

            {/* Jump to Character full view */}
            <button
              id="btn-jump-char-from-bar"
              onClick={() => onJumpToCharacter(selectedChar.id)}
              className="px-3.5 py-2 rounded-xl bg-[#140306] border border-red-900/60 hover:border-red-500 text-red-300 hover:text-white text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Xem Bot</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            {/* Creator: Add Waypoint Button */}
            {isCreatorMode && (
              <button
                id="btn-toggle-add-waypoint"
                onClick={() => setIsAddingWaypoint(!isAddingWaypoint)}
                className="px-3 py-2 rounded-xl bg-amber-950/80 border border-amber-500/60 text-amber-200 text-xs font-semibold flex items-center gap-1.5 hover:bg-amber-900/80 transition-all"
              >
                <Plus className="w-3.5 h-3.5 text-amber-300" />
                <span>{isAddingWaypoint ? 'Đóng Tạo Điểm' : '+ Thêm Điểm Đến'}</span>
              </button>
            )}

          </div>

        </div>
      )}

      {/* CREATOR ADD WAYPOINT PANEL */}
      {isCreatorMode && isAddingWaypoint && selectedChar && (
        <form
          onSubmit={handleSaveWaypoint}
          className="mb-8 p-5 rounded-2xl bg-[#140306] border-2 border-red-700/60 shadow-2xl animate-in fade-in slide-in-from-top-3 duration-200"
        >
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-red-900/40">
            <h4 className="font-serif-dream text-sm font-bold text-red-100 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#cc0000]" />
              <span>THÊM ĐỊA ĐIỂM HÀNH TRÌNH CHO: {selectedChar.name}</span>
            </h4>
            <span className="text-xs text-amber-400 font-mono">
              (Bạn có thể click trực tiếp lên bản đồ phía trên để lấy tọa độ)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            
            {/* Location Name */}
            <div>
              <label className="block text-red-300 font-medium mb-1">Tên Địa Điểm / Thành Phố:</label>
              <input
                type="text"
                value={wpForm.name || ''}
                onChange={(e) => setWpForm({ ...wpForm, name: e.target.value })}
                placeholder="e.g. Paris, Kyoto, Vực Thẳm Cửu U"
                required
                className="w-full px-3 py-2 rounded-lg bg-[#080204] border border-red-900/60 text-red-100 focus:border-red-500 focus:outline-none"
              />
            </div>

            {/* Realm */}
            <div>
              <label className="block text-red-300 font-medium mb-1">Thuộc Thế Giới:</label>
              <select
                value={wpForm.realm || realm}
                onChange={(e) => setWpForm({ ...wpForm, realm: e.target.value as RealmType })}
                className="w-full px-3 py-2 rounded-lg bg-[#080204] border border-red-900/60 text-red-100 focus:border-red-500 focus:outline-none"
              >
                <option value="earth">Trái Đất (Trần Gian)</option>
                <option value="otherworld">Dị Giới & Tinh Vân</option>
              </select>
            </div>

            {/* Coordinates X, Y */}
            <div>
              <label className="block text-red-300 font-medium mb-1">
                Tọa độ X ({wpForm.x}%) - Y ({wpForm.y}%):
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="5"
                  max="95"
                  value={wpForm.x || 50}
                  onChange={(e) => setWpForm({ ...wpForm, x: Number(e.target.value) })}
                  className="w-1/2 px-2 py-2 rounded-lg bg-[#080204] border border-red-900/60 text-red-100"
                  title="Tọa độ ngang X"
                />
                <input
                  type="number"
                  min="5"
                  max="95"
                  value={wpForm.y || 50}
                  onChange={(e) => setWpForm({ ...wpForm, y: Number(e.target.value) })}
                  className="w-1/2 px-2 py-2 rounded-lg bg-[#080204] border border-red-900/60 text-red-100"
                  title="Tọa độ dọc Y"
                />
              </div>
            </div>

            {/* Date / Era */}
            <div>
              <label className="block text-red-300 font-medium mb-1">Niên Đại / Thời Điểm:</label>
              <input
                type="text"
                value={wpForm.dateOrEra || ''}
                onChange={(e) => setWpForm({ ...wpForm, dateOrEra: e.target.value })}
                placeholder="e.g. Mùa đông 1895, Kỷ Nguyên I"
                className="w-full px-3 py-2 rounded-lg bg-[#080204] border border-red-900/60 text-red-100 focus:border-red-500 focus:outline-none"
              />
            </div>

            {/* Description */}
            <div className="sm:col-span-2">
              <label className="block text-red-300 font-medium mb-1">Ký Ức / Ghi Chú Hành Trình:</label>
              <input
                type="text"
                value={wpForm.description || ''}
                onChange={(e) => setWpForm({ ...wpForm, description: e.target.value })}
                placeholder="Mô tả sự kiện hoặc cảm xúc nhân vật tại nơi này..."
                className="w-full px-3 py-2 rounded-lg bg-[#080204] border border-red-900/60 text-red-100 focus:border-red-500 focus:outline-none"
              />
            </div>

            {/* Love Quote */}
            <div className="sm:col-span-2">
              <div className="flex items-center justify-between mb-1">
                <label className="text-red-300 font-medium">Lời Tình Si (Love Quote):</label>
                <button
                  type="button"
                  onClick={() => setWpForm({ ...wpForm, loveQuote: getRandomLoveQuote() })}
                  className="text-[11px] text-amber-400 hover:underline"
                >
                  ✦ Đổi câu ngẫu nhiên
                </button>
              </div>
              <input
                type="text"
                value={wpForm.loveQuote || ''}
                onChange={(e) => setWpForm({ ...wpForm, loveQuote: e.target.value })}
                placeholder="Lời yêu thương vĩnh cửu..."
                className="w-full px-3 py-2 rounded-lg bg-[#080204] border border-red-900/60 text-red-100 focus:border-red-500 focus:outline-none"
              />
            </div>

          </div>

          <div className="mt-4 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsAddingWaypoint(false)}
              className="px-4 py-2 rounded-lg bg-[#0a0204] text-gray-400 hover:text-white text-xs"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-[#cc0000] hover:bg-red-600 text-white font-bold text-xs shadow-md cursor-pointer"
            >
              Lưu Điểm Hành Trình ✦
            </button>
          </div>
        </form>
      )}

      {/* BOTTOM CHARACTER SELECTION CAROUSEL & SEARCH (AS REQUESTED BY USER) */}
      <div className="p-4 sm:p-6 rounded-2xl bg-[#0e0204]/90 border border-red-900/40 shadow-xl">
        
        {/* Carousel Header & Category Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <h3 className="font-serif-dream text-sm font-bold text-red-100">
              DANH SÁCH LỮ KHÁCH MỘNG TÀN ({filteredChars.length})
            </h3>
          </div>

          {/* Category Filter Pills & Search */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm nhân vật..."
                className="w-32 sm:w-44 pl-7 pr-2.5 py-1 rounded-full bg-[#060102] border border-red-900/50 text-xs text-red-200 placeholder-gray-500 focus:border-red-500 focus:outline-none"
              />
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-red-400/60" />
            </div>

            {/* Category tabs */}
            {['ALL', 'BL', 'GL', 'BG', 'OW'].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  categoryFilter === cat
                    ? 'bg-[#cc0000] text-white shadow-md'
                    : 'bg-[#180407] text-red-400/70 hover:text-red-200 border border-red-900/30'
                }`}
              >
                {cat === 'ALL' ? 'Tất Cả' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Horizontal Character Cards List */}
        <div className="flex items-stretch gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-red-900 scrollbar-track-transparent">
          {filteredChars.map((char) => {
            const isSelected = selectedChar?.id === char.id;
            const charPass = passports[char.id];
            const wpCount = (charPass?.waypoints || []).length;
            const stampCount = (charPass?.stamps || []).length;

            return (
              <div
                key={char.id}
                id={`char-passport-card-${char.id}`}
                onClick={() => handleSelectCharacter(char)}
                className={`flex-shrink-0 w-44 sm:w-48 p-3 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between group ${
                  isSelected
                    ? 'bg-gradient-to-b from-[#250509] to-[#120204] border-[#cc0000] shadow-[0_0_20px_rgba(204,0,0,0.4)] scale-102'
                    : 'bg-[#090204] border-red-950/80 hover:border-red-700/60 hover:bg-[#120306]'
                }`}
              >
                <div>
                  {/* Photo & Category Badge */}
                  <div className="relative w-full h-24 rounded-lg overflow-hidden mb-2.5 bg-black">
                    <img
                      src={char.image}
                      alt={char.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/80 backdrop-blur-sm border border-white/10 text-[10px] font-bold text-red-300">
                      {char.category}
                    </span>
                    {isSelected && (
                      <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-[#cc0000] text-[9px] font-bold text-white shadow-sm">
                        Đang chọn ✦
                      </span>
                    )}
                  </div>

                  {/* Character Name */}
                  <h4 className="font-serif-dream text-xs font-bold text-red-100 line-clamp-1 group-hover:text-red-200">
                    {char.name}
                  </h4>
                  <p className="text-[10px] text-red-400/70 font-mono mt-0.5">
                    {wpCount} địa danh • {stampCount} mộc dấu
                  </p>
                </div>

                {/* Quick Passport button inside card */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCharId(char.id);
                    setOpenedPassportCharId(char.id);
                    playPageFlip(soundEnabled);
                  }}
                  className="mt-2.5 w-full py-1 rounded bg-[#180407] hover:bg-[#cc0000] border border-red-900/50 hover:border-transparent text-red-300 hover:text-white text-[11px] font-medium flex items-center justify-center gap-1 transition-all"
                >
                  <BookOpen className="w-3 h-3" />
                  <span>Xem Passport</span>
                </button>
              </div>
            );
          })}
        </div>

      </div>

      {/* PHYSICAL PASSPORT MODAL */}
      {openedPassportCharId && (
        (() => {
          const char = characters.find((c) => c.id === openedPassportCharId);
          if (!char) return null;
          const pass = passports[char.id] || {
            characterId: char.id,
            passportNumber: `MT-PASS-${char.id.toUpperCase()}`,
            issueRealm: char.category === 'OW' ? 'Dị Giới Khởi Nguyên' : 'Trần Gian / Dị Giới',
            waypoints: [],
            stamps: [],
            comments: [],
          };

          return (
            <PassportModal
              character={char}
              passport={pass}
              onClose={() => setOpenedPassportCharId(null)}
              onJumpToCharacter={(cId) => {
                setOpenedPassportCharId(null);
                onJumpToCharacter(cId);
              }}
              onSavePassport={(updated) => onUpdatePassport(char.id, updated)}
              onAddPassportComment={onAddPassportComment}
              onLikePassportComment={onLikePassportComment}
              isCreatorMode={isCreatorMode}
              soundEnabled={soundEnabled}
              onOpenAIChat={onOpenAIChat}
            />
          );
        })()
      )}

      {/* LOVE QUOTE MODAL */}
      {quoteModal.isOpen && (
        <LoveQuoteModal
          locationName={quoteModal.location}
          initialQuote={quoteModal.quote}
          onClose={() => setQuoteModal({ isOpen: false, location: '' })}
          soundEnabled={soundEnabled}
        />
      )}

    </section>
  );
};
