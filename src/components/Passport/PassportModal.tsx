import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Heart, 
  ExternalLink, 
  Plus, 
  Trash2, 
  RotateCw, 
  Maximize2, 
  MessageSquare, 
  Send, 
  ChevronLeft, 
  ChevronRight,
  ShieldCheck,
  Palette,
  MapPin,
  Bookmark,
  Bot,
  Flame,
  Check
} from 'lucide-react';
import { CharacterItem, CharacterPassport, PassportStamp, PassportWaypoint } from '../../types';
import { PassportStampGraphic } from './PassportStampGraphic';
import { LoveQuoteModal } from './LoveQuoteModal';
import { getRandomLoveQuote } from '../../data/loveQuotes';
import { playHeartPop, playPageFlip, playSparkleChime, playStampThud } from '../../utils/audio';

export const PASSPORT_BORDER_THEMES = [
  {
    id: 'crimson-gold',
    name: 'Huyết Ngọc Hoàng Gia',
    color: '#cc0000',
    accentColor: '#f59e0b',
    borderClass: 'border-[#cc0000]',
    glowClass: 'shadow-[0_0_60px_rgba(204,0,0,0.5)]',
    bgGradient: 'from-[#180407] via-[#0d0205] to-[#050102]',
    headerBg: 'bg-[#0e0204]/95',
    textAccent: 'text-[#cc0000]',
    badgeBg: 'bg-red-950 border-red-600/60 text-red-300',
  },
  {
    id: 'twilight-jade',
    name: 'Bích Ngọc Tiên Cảnh',
    color: '#059669',
    accentColor: '#10b981',
    borderClass: 'border-emerald-600',
    glowClass: 'shadow-[0_0_60px_rgba(5,150,105,0.5)]',
    bgGradient: 'from-[#031c14] via-[#02100b] to-[#010604]',
    headerBg: 'bg-[#02140e]/95',
    textAccent: 'text-emerald-400',
    badgeBg: 'bg-emerald-950 border-emerald-600/60 text-emerald-300',
  },
  {
    id: 'obsidian-purple',
    name: 'Thạch Anh Cửu U',
    color: '#9333ea',
    accentColor: '#c084fc',
    borderClass: 'border-purple-600',
    glowClass: 'shadow-[0_0_60px_rgba(147,51,234,0.5)]',
    bgGradient: 'from-[#1a0524] via-[#0e0214] to-[#06010a]',
    headerBg: 'bg-[#100317]/95',
    textAccent: 'text-purple-400',
    badgeBg: 'bg-purple-950 border-purple-600/60 text-purple-300',
  },
  {
    id: 'moonlight-silver',
    name: 'Nguyệt Bạch Dạ Quang',
    color: '#0ea5e9',
    accentColor: '#e0f2fe',
    borderClass: 'border-sky-500',
    glowClass: 'shadow-[0_0_60px_rgba(14,165,233,0.5)]',
    bgGradient: 'from-[#041926] via-[#020e17] to-[#01060a]',
    headerBg: 'bg-[#03131f]/95',
    textAccent: 'text-sky-300',
    badgeBg: 'bg-sky-950 border-sky-600/60 text-sky-200',
  },
  {
    id: 'imperial-amber',
    name: 'Hoàng Kim Cung Đình',
    color: '#d97706',
    accentColor: '#fde047',
    borderClass: 'border-amber-500',
    glowClass: 'shadow-[0_0_60px_rgba(217,119,6,0.5)]',
    bgGradient: 'from-[#211202] via-[#140b01] to-[#080400]',
    headerBg: 'bg-[#170d02]/95',
    textAccent: 'text-amber-400',
    badgeBg: 'bg-amber-950 border-amber-600/60 text-amber-300',
  },
  {
    id: 'rose-quartz',
    name: 'Hồng Đào Duyên Dáng',
    color: '#e11d48',
    accentColor: '#fda4af',
    borderClass: 'border-rose-500',
    glowClass: 'shadow-[0_0_60px_rgba(225,29,72,0.5)]',
    bgGradient: 'from-[#24040e] via-[#140207] to-[#080103]',
    headerBg: 'bg-[#170309]/95',
    textAccent: 'text-rose-400',
    badgeBg: 'bg-rose-950 border-rose-600/60 text-rose-300',
  },
  {
    id: 'midnight-obsidian',
    name: 'Hắc Ám Vô Tận',
    color: '#52525b',
    accentColor: '#a1a1aa',
    borderClass: 'border-zinc-500',
    glowClass: 'shadow-[0_0_60px_rgba(82,82,91,0.5)]',
    bgGradient: 'from-[#141416] via-[#0b0b0c] to-[#040405]',
    headerBg: 'bg-[#0e0e10]/95',
    textAccent: 'text-zinc-300',
    badgeBg: 'bg-zinc-900 border-zinc-600/60 text-zinc-300',
  },
];

interface PassportModalProps {
  character: CharacterItem;
  passport: CharacterPassport;
  onClose: () => void;
  onJumpToCharacter: (charId: string) => void;
  onSavePassport: (updatedPassport: CharacterPassport) => void;
  onAddPassportComment: (characterId: string, userName: string, avatarIcon: string, content: string) => Promise<void>;
  onLikePassportComment: (commentId: string) => void;
  isCreatorMode?: boolean;
  soundEnabled: boolean;
  onOpenAIChat?: (character: CharacterItem) => void;
}

export const PassportModal: React.FC<PassportModalProps> = ({
  character,
  passport,
  onClose,
  onJumpToCharacter,
  onSavePassport,
  onAddPassportComment,
  onLikePassportComment,
  isCreatorMode = false,
  soundEnabled,
  onOpenAIChat,
}) => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [quoteModal, setQuoteModal] = useState<{ isOpen: boolean; location: string; quote?: string }>({
    isOpen: false,
    location: '',
    quote: '',
  });

  // Stamping visual animation tracker
  const [newlyStampedId, setNewlyStampedId] = useState<string | null>(null);
  const [showThemePicker, setShowThemePicker] = useState(false);

  // Active border theme
  const currentBorderThemeId = passport.borderTheme || 'crimson-gold';
  const activeTheme = PASSPORT_BORDER_THEMES.find(t => t.id === currentBorderThemeId) || PASSPORT_BORDER_THEMES[0];

  // Creator Stamp Editor State
  const [isAddingStamp, setIsAddingStamp] = useState(false);
  const [editingStampId, setEditingStampId] = useState<string | null>(null);
  const [stampForm, setStampForm] = useState<Partial<PassportStamp>>({
    title: 'MỘNG TÀN · VISA',
    locationName: 'Kyoto · Nhật Bản',
    loveQuote: getRandomLoveQuote(),
    icon: 'cherry',
    x: 50,
    y: 50,
    scale: 1.0,
    rotation: 0,
    color: activeTheme.color,
    page: 1,
    date: '2026.04.13',
  });

  // Comment Input State
  const [commentName, setCommentName] = useState('');
  const [commentAvatar, setCommentAvatar] = useState('🌸');
  const [commentText, setCommentText] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  const stamps = passport.stamps || [];
  const waypoints = passport.waypoints || [];
  const comments = passport.comments || [];

  // Filter stamps by current page
  const pageStamps = stamps.filter((s) => (s.page || 1) === currentPage);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= 3) {
      setCurrentPage(newPage);
      playPageFlip(soundEnabled);
    }
  };

  const handleOpenStampQuote = (stamp: PassportStamp) => {
    setNewlyStampedId(stamp.id);
    playStampThud(soundEnabled);
    setTimeout(() => {
      setQuoteModal({
        isOpen: true,
        location: stamp.locationName,
        quote: stamp.loveQuote || getRandomLoveQuote(),
      });
    }, 250);
  };

  const handleSelectBorderTheme = (themeId: string) => {
    const selected = PASSPORT_BORDER_THEMES.find(t => t.id === themeId);
    if (!selected) return;
    onSavePassport({
      ...passport,
      borderTheme: selected.id,
      borderColor: selected.color,
    });
    if (soundEnabled) playSparkleChime(true);
  };

  // Stamp Creation / Updating
  const handleSaveStamp = () => {
    if (!stampForm.locationName?.trim()) return;

    let updatedStamps: PassportStamp[];
    const stampIdToAnimate = editingStampId || `stamp-${Date.now()}`;

    if (editingStampId) {
      updatedStamps = stamps.map((s) =>
        s.id === editingStampId ? ({ ...s, ...stampForm } as PassportStamp) : s
      );
    } else {
      const newStamp: PassportStamp = {
        id: stampIdToAnimate,
        title: stampForm.title || 'MỘNG TÀN · VISA',
        locationName: stampForm.locationName.trim(),
        loveQuote: stampForm.loveQuote || getRandomLoveQuote(),
        icon: stampForm.icon || 'cherry',
        x: stampForm.x ?? 50,
        y: stampForm.y ?? 50,
        scale: stampForm.scale ?? 1.0,
        rotation: stampForm.rotation ?? 0,
        color: stampForm.color || activeTheme.color,
        page: currentPage,
        date: stampForm.date || new Date().toISOString().split('T')[0],
      };
      updatedStamps = [...stamps, newStamp];
    }

    onSavePassport({
      ...passport,
      stamps: updatedStamps,
    });

    setNewlyStampedId(stampIdToAnimate);
    setIsAddingStamp(false);
    setEditingStampId(null);
    playStampThud(soundEnabled);
  };

  const handleDeleteStamp = (stampId: string) => {
    const updatedStamps = stamps.filter((s) => s.id !== stampId);
    onSavePassport({
      ...passport,
      stamps: updatedStamps,
    });
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !commentName.trim() || isSubmittingComment) return;

    setIsSubmittingComment(true);
    try {
      await onAddPassportComment(character.id, commentName.trim(), commentAvatar, commentText.trim());
      setCommentText('');
      playHeartPop(soundEnabled);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const stampIcons = [
    { id: 'cherry', label: 'Anh Đào', icon: '🌸' },
    { id: 'moon', label: 'Trăng Tàn', icon: '🌙' },
    { id: 'heart', label: 'Trái Tim', icon: '❤️' },
    { id: 'flame', label: 'Ngọn Lửa', icon: '🔥' },
    { id: 'feather', label: 'Lông Vũ', icon: '🪶' },
    { id: 'compass', label: 'La Bàn', icon: '🧭' },
    { id: 'star', label: 'Tinh Tú', icon: '✦' },
    { id: 'sword', label: 'Kiếm Hồn', icon: '🗡️' },
    { id: 'hourglass', label: 'Thời Gian', icon: '⏳' },
    { id: 'royal', label: 'Vương Miện', icon: '👑' },
    { id: 'lotus', label: 'Hoa Sen', icon: '🪷' },
    { id: 'skull', label: 'Đầu Lâu', icon: '💀' },
  ];

  const colorOptions = [
    { id: activeTheme.color, label: activeTheme.name },
    { id: '#991b1b', label: 'Đỏ Thẫm' },
    { id: '#b91c1c', label: 'Huyết Hồng' },
    { id: '#047857', label: 'Ngọc Lục' },
    { id: '#6d28d9', label: 'Tím Huyền Ảo' },
    { id: '#0369a1', label: 'Xanh Lam' },
    { id: '#b45309', label: 'Vàng Cổ' },
    { id: '#374151', label: 'Mực Hắc' },
  ];

  const avatarOptions = ['🌸', '🦊', '🌙', '🗡️', '🍷', '🪶', '🍵', '🦢', '✨', '🥀', '🔮', '🧸'];

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-2 sm:p-6 bg-black/90 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200 pt-16 pb-8 sm:py-8">
      
      {/* Container wrapper */}
      <div 
        className={`relative w-full max-w-5xl my-auto rounded-3xl bg-gradient-to-b ${activeTheme.bgGradient} border-2 ${activeTheme.borderClass} ${activeTheme.glowClass} overflow-hidden transition-all duration-300`}
      >
        
        {/* Header Bar */}
        <div className={`sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-white/10 ${activeTheme.headerBg} backdrop-blur-md shadow-md`}>
          <div className="flex items-center gap-3">
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center font-bold border"
              style={{ backgroundColor: `${activeTheme.color}25`, borderColor: activeTheme.color, color: activeTheme.accentColor }}
            >
              ✦
            </div>
            <div>
              <h2 className="font-serif-dream text-base sm:text-xl font-bold text-white flex items-center gap-2">
                <span>HỘ CHIẾU THỜI KHÔNG</span>
                <span className={`text-xs px-2 py-0.5 rounded-full border ${activeTheme.badgeBg}`}>
                  {character.category}
                </span>
              </h2>
              <p className="text-[11px] text-gray-300 font-mono">
                Số hộ chiếu: {passport.passportNumber || `MT-PASS-${character.id.toUpperCase()}`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Border Theme Picker Toggle */}
            <button
              onClick={() => setShowThemePicker(!showThemePicker)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 border border-white/20 text-xs text-gray-200 hover:text-white hover:border-amber-400 transition-all cursor-pointer shadow-sm"
              title="Đổi màu sắc & phong cách viền Hộ Chiếu cho nhân vật"
            >
              <Palette className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Màu Viền: {activeTheme.name.split(' ')[0]}</span>
              <span className="sm:hidden">Màu</span>
            </button>

            {/* Direct AI Chat & Fortune Divination */}
            {onOpenAIChat && (
              <button
                onClick={() => {
                  onClose();
                  onOpenAIChat(character);
                }}
                className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-purple-950 to-indigo-900 border border-purple-500/60 text-purple-200 hover:text-white text-xs font-semibold shadow-md hover:scale-105 transition-all cursor-pointer"
                title="Trò chuyện AI, lắng nghe bình phẩm & gieo quẻ vận mệnh cùng nhân vật"
              >
                <Bot className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
                <span>Chat & Gieo Quẻ ✦</span>
              </button>
            )}

            {/* Direct Jump to Character Full Details */}
            <button
              id="btn-jump-to-character"
              onClick={() => {
                onClose();
                onJumpToCharacter(character.id);
              }}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 border border-white/20 text-gray-200 hover:text-white text-xs font-semibold shadow-md transition-all cursor-pointer"
              title="Chuyển đến trang chi tiết của nhân vật"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Xem Chi Tiết Bot ✦</span>
            </button>

            {/* Close Modal Button */}
            <button
              id="btn-close-passport"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-full bg-black/80 hover:bg-red-700 border border-red-500/80 text-red-100 hover:text-white text-xs font-bold flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
              title="Đóng cửa sổ Hộ Chiếu"
            >
              <X className="w-4 h-4" />
              <span>Đóng ✕</span>
            </button>
          </div>
        </div>

        {/* Custom Passport Border Theme Selector Dropdown / Bar */}
        {showThemePicker && (
          <div className="px-4 sm:px-6 py-3 bg-[#0a0407]/98 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 animate-in fade-in slide-in-from-top-1">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-serif-dream font-bold text-gray-200">
                Chọn Màu Sắc Viền & Phong Cách Hộ Chiếu:
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {PASSPORT_BORDER_THEMES.map((th) => {
                const isSelected = activeTheme.id === th.id;
                return (
                  <button
                    key={th.id}
                    onClick={() => handleSelectBorderTheme(th.id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-white/20 text-white ring-2 ring-white shadow-lg scale-105'
                        : 'bg-black/40 text-gray-400 hover:text-gray-200 hover:bg-black/60 border border-white/10'
                    }`}
                  >
                    <span 
                      className="w-3 h-3 rounded-full border border-white/40 shadow-inner inline-block" 
                      style={{ backgroundColor: th.color }}
                    />
                    <span>{th.name}</span>
                    {isSelected && <Check className="w-3 h-3 text-emerald-400" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Passport Booklet Main Body */}
        <div className="p-4 sm:p-6 lg:p-8">
          
          {/* Real Physical Passport Book Frame with Dynamic Border Theme */}
          <div 
            className="relative rounded-2xl bg-[#0a0204]/90 p-3 sm:p-6 border shadow-2xl transition-all duration-300"
            style={{ borderColor: `${activeTheme.color}60` }}
          >
            
            {/* Grid Layout: Left Identity Page | Right Visa Stamps Page */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              
              {/* PAGE 1: Identity & Official Passport Data (lg:col-span-5) */}
              <div 
                className="lg:col-span-5 relative rounded-xl p-5 sm:p-6 border shadow-inner flex flex-col justify-between overflow-hidden"
                style={{ 
                  backgroundColor: '#0c0407',
                  borderColor: `${activeTheme.color}45`
                }}
              >
                
                {/* Vintage Watermark Guilloche Background */}
                <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center">
                  <div 
                    className="w-64 h-64 rounded-full border-8 border-dashed animate-spin" 
                    style={{ borderColor: activeTheme.color, animationDuration: '80s' }} 
                  />
                </div>

                {/* Top Emblems */}
                <div className="relative z-10 flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="font-chinese text-xl font-black" style={{ color: activeTheme.color }}>残</span>
                    <div>
                      <div className="font-serif-dream text-xs font-bold text-gray-100 tracking-wider">MỘNG TÀN EMPIRE</div>
                      <div className="text-[9px] text-gray-400 uppercase tracking-widest">Passport of Dreams</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-mono text-gray-400">REPUBLIC OF DREAMS</div>
                    <div className="text-[9px] font-mono font-bold" style={{ color: activeTheme.accentColor }}>TYPE: OFFICIAL</div>
                  </div>
                </div>

                {/* Character Photo & Meta Info */}
                <div className="relative z-10 py-5 flex flex-col sm:flex-row items-center sm:items-start gap-4">
                  {/* Photo with metallic photo corners */}
                  <div 
                    className="relative w-28 h-36 sm:w-32 sm:h-40 rounded-lg overflow-hidden border-2 shadow-xl flex-shrink-0 bg-black"
                    style={{ borderColor: activeTheme.color }}
                  >
                    <img
                      src={character.image}
                      alt={character.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center filter contrast-105"
                    />
                    {/* Metal photo corner tabs */}
                    <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-amber-400 pointer-events-none" />
                    <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-amber-400 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-amber-400 pointer-events-none" />
                    <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-amber-400 pointer-events-none" />
                    
                    {/* Ghost seal watermark on photo */}
                    <div className="absolute bottom-1 right-1 opacity-80 text-[8px] font-mono text-amber-300 font-bold">
                      AUTHENTIC ✦
                    </div>
                  </div>

                  {/* Identity Key-Value Fields */}
                  <div className="flex-1 space-y-2 text-left w-full text-xs">
                    <div>
                      <div className="text-[10px] text-gray-400 uppercase font-mono">Họ và Tên / Full Name:</div>
                      <div className="font-serif-dream text-sm font-bold text-gray-100 tracking-wide">
                        {character.name}
                      </div>
                    </div>

                    <div>
                      <div className="text-[10px] text-gray-400 uppercase font-mono">Xuất Thân / Realm:</div>
                      <div className="text-gray-200 font-medium">
                        {passport.issueRealm || (character.category === 'OW' ? 'Dị Giới Khởi Nguyên' : 'Trái Đất / Dị Giới')}
                      </div>
                    </div>

                    <div>
                      <div className="text-[10px] text-gray-400 uppercase font-mono">Chủng Tộc / Species:</div>
                      <div className="text-gray-200 font-medium">
                        {passport.species || (character.tags.includes('Ma Tôn') ? 'Ma Tộc' : 'Nhân Loại / Thần Tộc')}
                      </div>
                    </div>

                    <div>
                      <div className="text-[10px] text-gray-400 uppercase font-mono">Danh Hiệu / Title:</div>
                      <div className="text-amber-300/90 font-serif italic line-clamp-1">
                        {passport.customTitle || character.tagline}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Passport MRZ Machine Readable Lines */}
                <div className="relative z-10 pt-3 border-t border-white/10 font-mono text-[9px] text-gray-400 tracking-widest leading-relaxed break-all select-none">
                  P&lt;VNM&lt;MONG&lt;TAN&lt;&lt;{character.id.toUpperCase()}&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;<br />
                  {passport.passportNumber || 'MT-PASS-2026'}&lt;0VNM04130M2608298&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;06
                </div>

                {/* Mobile Button: Jump to Bot / Chat */}
                <div className="sm:hidden mt-3 grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      onClose();
                      onJumpToCharacter(character.id);
                    }}
                    className="w-full py-2 rounded-lg bg-black/60 border border-white/20 text-gray-200 text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Xem Bot</span>
                  </button>

                  {onOpenAIChat && (
                    <button
                      onClick={() => {
                        onClose();
                        onOpenAIChat(character);
                      }}
                      className="w-full py-2 rounded-lg bg-gradient-to-r from-purple-900 to-indigo-900 border border-purple-500 text-purple-200 text-xs font-bold flex items-center justify-center gap-1.5"
                    >
                      <Bot className="w-3.5 h-3.5" />
                      <span>Chat AI</span>
                    </button>
                  )}
                </div>
              </div>

              {/* PAGE 2 & 3: Visa Stamps & Footprints Area (lg:col-span-7) */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                
                {/* Stamp Page Container (Textured Antique Visa Paper) */}
                <div 
                  className="relative w-full h-[400px] sm:h-[440px] rounded-xl p-4 sm:p-6 border-2 border-dashed shadow-inner overflow-hidden"
                  style={{
                    backgroundColor: '#100609',
                    borderColor: `${activeTheme.color}50`
                  }}
                >
                  
                  {/* Page Top Header */}
                  <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs">
                    <div className="font-serif-dream text-gray-200 font-bold flex items-center gap-1.5">
                      <Bookmark className="w-3.5 h-3.5" style={{ color: activeTheme.color }} />
                      <span>THỊ THỰC & MỘC DẤU LỮ HÀNH (TRANG 0{currentPage})</span>
                    </div>
                    <div className="text-[11px] font-mono text-gray-400">
                      {pageStamps.length} Con Dấu
                    </div>
                  </div>

                  {/* Stamp placement surface */}
                  <div className="relative w-full h-[320px] sm:h-[360px] overflow-hidden">
                    {pageStamps.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 p-6">
                        <div 
                          className="w-12 h-12 rounded-full flex items-center justify-center mb-2 border"
                          style={{ backgroundColor: `${activeTheme.color}20`, borderColor: activeTheme.color }}
                        >
                          <Sparkles className="w-6 h-6" style={{ color: activeTheme.accentColor }} />
                        </div>
                        <p className="text-sm text-gray-200 font-serif-dream font-bold">Chưa có mộc đóng dấu trên trang này</p>
                        <p className="text-xs text-gray-400 mt-1 max-w-xs">
                          {isCreatorMode
                            ? 'Bấm nút "+ Thêm Mộc Dấu" bên dưới để đóng dấu kỷ niệm cho nhân vật!'
                            : 'Nhân vật chưa lưu vết chân ở trang này.'}
                        </p>
                      </div>
                    ) : (
                      pageStamps.map((stamp) => (
                        <PassportStampGraphic
                          key={stamp.id}
                          stamp={stamp}
                          onClick={() => handleOpenStampQuote(stamp)}
                          isEditing={editingStampId === stamp.id}
                          isNew={newlyStampedId === stamp.id}
                        />
                      ))
                    )}
                  </div>

                  {/* Page Footer */}
                  <div className="absolute bottom-2 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-gray-500 pointer-events-none">
                    <span>MỘNG TÀN · ENTRY PERMITS</span>
                    <span>PAGE {currentPage} OF 3</span>
                  </div>
                </div>

                {/* Page Controls & Creator Actions */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  
                  {/* Pagination Switcher */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage <= 1}
                      className="p-2 rounded-lg bg-[#140306] border border-white/10 text-gray-300 hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                      title="Trang trước"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-1">
                      {[1, 2, 3].map((p) => (
                        <button
                          key={p}
                          onClick={() => handlePageChange(p)}
                          className={`w-7 h-7 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                            currentPage === p
                              ? 'text-white shadow-md scale-105'
                              : 'bg-black/60 text-gray-400 hover:text-gray-200 border border-white/10'
                          }`}
                          style={currentPage === p ? { backgroundColor: activeTheme.color } : {}}
                        >
                          {p}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage >= 3}
                      className="p-2 rounded-lg bg-[#140306] border border-white/10 text-gray-300 hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                      title="Trang tiếp theo"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Creator Mode: Add Stamp Button */}
                  {isCreatorMode && (
                    <div className="flex items-center gap-2">
                      <button
                        id="btn-add-stamp-open"
                        onClick={() => {
                          setIsAddingStamp(!isAddingStamp);
                          setEditingStampId(null);
                          setStampForm({
                            title: 'MỘNG TÀN · VISA',
                            locationName: waypoints[0]?.name || 'Địa danh mới',
                            loveQuote: getRandomLoveQuote(),
                            icon: 'cherry',
                            x: 40 + Math.floor(Math.random() * 20),
                            y: 40 + Math.floor(Math.random() * 20),
                            scale: 1.0,
                            rotation: Math.floor(Math.random() * 30) - 15,
                            color: activeTheme.color,
                            page: currentPage,
                            date: new Date().toISOString().split('T')[0],
                          });
                        }}
                        className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-red-900 to-[#3b0808] border border-red-500 text-red-100 text-xs font-medium flex items-center gap-1.5 shadow-md hover:scale-105 transition-all cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{isAddingStamp ? 'Đóng Bảng Tạo Mộc' : '+ Thêm Mộc Đóng Dấu'}</span>
                      </button>
                    </div>
                  )}

                </div>
              </div>

            </div>

            {/* Creator Stamp Customizer Panel */}
            {isCreatorMode && isAddingStamp && (
              <div className="mt-6 p-4 sm:p-5 rounded-xl bg-[#140306] border border-red-600/50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-red-900/40">
                  <h4 className="font-serif-dream text-sm font-bold text-red-100 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span>TÙY CHỈNH MỘC ĐÓNG DẤU HỘ CHIẾU</span>
                  </h4>
                  <button
                    onClick={() => setIsAddingStamp(false)}
                    className="text-red-400 hover:text-white text-xs cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
                  {/* Location Name */}
                  <div>
                    <label className="block text-red-300 font-medium mb-1">Tên Địa Điểm / Vùng Đất:</label>
                    <input
                      type="text"
                      value={stampForm.locationName || ''}
                      onChange={(e) => setStampForm({ ...stampForm, locationName: e.target.value })}
                      placeholder="e.g. Kyoto, Paris, Vực Thẳm Cửu U"
                      className="w-full px-3 py-2 rounded-lg bg-[#080204] border border-red-900/60 text-red-100 focus:border-red-500 focus:outline-none"
                    />
                  </div>

                  {/* Stamp Title */}
                  <div>
                    <label className="block text-red-300 font-medium mb-1">Tiêu Đề Con Dấu:</label>
                    <input
                      type="text"
                      value={stampForm.title || ''}
                      onChange={(e) => setStampForm({ ...stampForm, title: e.target.value })}
                      placeholder="e.g. MỘNG TÀN · VISA / ROYAL CREST"
                      className="w-full px-3 py-2 rounded-lg bg-[#080204] border border-red-900/60 text-red-100 focus:border-red-500 focus:outline-none"
                    />
                  </div>

                  {/* Date Stamp */}
                  <div>
                    <label className="block text-red-300 font-medium mb-1">Niên Đại / Ngày Tháng:</label>
                    <input
                      type="text"
                      value={stampForm.date || ''}
                      onChange={(e) => setStampForm({ ...stampForm, date: e.target.value })}
                      placeholder="e.g. 2026.04.13 / Kỷ Nguyên I"
                      className="w-full px-3 py-2 rounded-lg bg-[#080204] border border-red-900/60 text-red-100 focus:border-red-500 focus:outline-none"
                    />
                  </div>

                  {/* Icon Selector */}
                  <div className="sm:col-span-2">
                    <label className="block text-red-300 font-medium mb-1">Biểu Tượng Mộc Dấu:</label>
                    <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto p-1 bg-[#080204] rounded-lg border border-red-900/40">
                      {stampIcons.map((ico) => (
                        <button
                          key={ico.id}
                          type="button"
                          onClick={() => setStampForm({ ...stampForm, icon: ico.id })}
                          className={`px-2.5 py-1 rounded text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                            stampForm.icon === ico.id
                              ? 'bg-red-950 text-red-100 border border-red-500 scale-105'
                              : 'bg-black/50 text-gray-300 hover:text-white border border-transparent'
                          }`}
                        >
                          <span>{ico.icon}</span>
                          <span>{ico.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Color Selector */}
                  <div>
                    <label className="block text-red-300 font-medium mb-1">Màu Mực In:</label>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {colorOptions.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setStampForm({ ...stampForm, color: c.id })}
                          style={{ backgroundColor: c.id }}
                          className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                            stampForm.color === c.id ? 'border-white scale-125' : 'border-transparent opacity-70 hover:opacity-100'
                          }`}
                          title={c.label}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Scale & Rotation Sliders */}
                  <div>
                    <label className="block text-red-300 font-medium mb-1">
                      Kích Thước Mộc: {stampForm.scale}x
                    </label>
                    <input
                      type="range"
                      min="0.6"
                      max="1.8"
                      step="0.05"
                      value={stampForm.scale ?? 1.0}
                      onChange={(e) => setStampForm({ ...stampForm, scale: parseFloat(e.target.value) })}
                      className="w-full accent-red-600"
                    />
                  </div>

                  <div>
                    <label className="block text-red-300 font-medium mb-1">
                      Góc Xoay Mộc: {stampForm.rotation}°
                    </label>
                    <input
                      type="range"
                      min="-35"
                      max="35"
                      step="1"
                      value={stampForm.rotation ?? 0}
                      onChange={(e) => setStampForm({ ...stampForm, rotation: parseInt(e.target.value) })}
                      className="w-full accent-red-600"
                    />
                  </div>

                  {/* Position Sliders */}
                  <div>
                    <label className="block text-red-300 font-medium mb-1">
                      Vị trí X ({stampForm.x}%) & Y ({stampForm.y}%):
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="range"
                        min="10"
                        max="85"
                        value={stampForm.x ?? 50}
                        onChange={(e) => setStampForm({ ...stampForm, x: parseInt(e.target.value) })}
                        className="w-1/2 accent-red-600"
                        title="Vị trí ngang X"
                      />
                      <input
                        type="range"
                        min="15"
                        max="85"
                        value={stampForm.y ?? 50}
                        onChange={(e) => setStampForm({ ...stampForm, y: parseInt(e.target.value) })}
                        className="w-1/2 accent-red-600"
                        title="Vị trí dọc Y"
                      />
                    </div>
                  </div>

                  {/* Love Quote Input */}
                  <div className="sm:col-span-3">
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-red-300 font-medium">Câu Nói Tình Yêu (Love Quote):</label>
                      <button
                        type="button"
                        onClick={() => setStampForm({ ...stampForm, loveQuote: getRandomLoveQuote() })}
                        className="text-[11px] text-amber-400 hover:underline cursor-pointer"
                      >
                        ✦ Random câu khác từ kho 100 câu
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={stampForm.loveQuote || ''}
                      onChange={(e) => setStampForm({ ...stampForm, loveQuote: e.target.value })}
                      placeholder="Nhập câu danh ngôn tình si..."
                      className="w-full px-3 py-2 rounded-lg bg-[#080204] border border-red-900/60 text-red-100 focus:border-red-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-end gap-2">
                  <button
                    onClick={() => setIsAddingStamp(false)}
                    className="px-4 py-1.5 rounded-lg bg-[#0a0204] text-gray-300 hover:text-white text-xs cursor-pointer"
                  >
                    Hủy
                  </button>
                  <button
                    id="btn-confirm-save-stamp"
                    onClick={handleSaveStamp}
                    className="px-5 py-1.5 rounded-lg bg-[#cc0000] hover:bg-red-600 text-white font-bold text-xs shadow-md cursor-pointer flex items-center gap-1.5"
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>Đóng Mộc Dấu Ngay ✦</span>
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* DEDICATED PASSPORT COMMENTS / GUESTBOOK SECTION */}
          <div className="mt-8 pt-6 border-t border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" style={{ color: activeTheme.color }} />
                <h3 className="font-serif-dream text-base font-bold text-gray-100">
                  LỜI NHẮN & DẤU CHÂN ĐỘC GIẢ TRÊN HỘ CHIẾU
                </h3>
                <span className="text-xs px-2 py-0.5 rounded-full bg-black/60 border border-white/10 text-gray-300">
                  {comments.length}
                </span>
              </div>
            </div>

            {/* Comment Form */}
            <form onSubmit={handleCommentSubmit} className="mb-6 p-4 rounded-xl bg-[#0e0204] border border-white/10 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                {/* Username */}
                <div className="flex-1 min-w-[180px]">
                  <input
                    type="text"
                    value={commentName}
                    onChange={(e) => setCommentName(e.target.value)}
                    placeholder="Tên của bạn hoặc xưng hô..."
                    required
                    className="w-full px-3 py-2 rounded-lg bg-[#060102] border border-white/15 text-xs text-gray-100 focus:border-red-500 focus:outline-none"
                  />
                </div>

                {/* Avatar Emoji Selector */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-gray-400">Icon:</span>
                  <div className="flex items-center gap-1 overflow-x-auto max-w-[200px] p-1 bg-[#060102] rounded-lg border border-white/10">
                    {avatarOptions.map((emo) => (
                      <button
                        key={emo}
                        type="button"
                        onClick={() => setCommentAvatar(emo)}
                        className={`w-6 h-6 rounded flex items-center justify-center text-xs transition-transform cursor-pointer ${
                          commentAvatar === emo ? 'bg-red-950 scale-125 border border-red-500' : 'opacity-60 hover:opacity-100'
                        }`}
                      >
                        {emo}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Comment Content */}
              <div className="flex gap-2">
                <textarea
                  rows={2}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder={`Để lại lời nhắn hoặc cảm nghĩ về hành trình của ${character.name}...`}
                  required
                  className="flex-1 px-3 py-2 rounded-lg bg-[#060102] border border-white/15 text-xs text-gray-100 focus:border-red-500 focus:outline-none leading-relaxed"
                />
                <button
                  type="submit"
                  disabled={isSubmittingComment}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#cc0000] to-[#800000] hover:scale-105 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md self-end cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmittingComment ? 'Gửi...' : 'Gửi'}</span>
                </button>
              </div>
            </form>

            {/* Comments List */}
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {comments.length === 0 ? (
                <div className="text-center py-6 text-gray-400 text-xs italic">
                  Chưa có lời nhắn nào trên hộ chiếu này. Hãy là người đầu tiên để lại dấu ấn tình yêu! ✦
                </div>
              ) : (
                comments.map((cm) => (
                  <div
                    key={cm.id}
                    className="p-3 rounded-lg bg-[#0e0204] border border-white/10 flex items-start justify-between gap-3 text-xs"
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-black/80 border border-white/20 flex items-center justify-center text-sm flex-shrink-0">
                        {cm.avatarIcon || '🌸'}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-gray-200">{cm.userName}</span>
                          <span className="text-[10px] text-gray-400 font-mono">{cm.createdAt}</span>
                        </div>
                        <p className="text-gray-300 mt-1 leading-relaxed">{cm.content}</p>
                      </div>
                    </div>

                    {/* Like comment button */}
                    <button
                      onClick={() => {
                        onLikePassportComment(cm.id);
                        playHeartPop(soundEnabled);
                      }}
                      className="flex items-center gap-1 px-2 py-1 rounded-full bg-black/60 hover:bg-black/80 border border-white/10 text-gray-300 hover:text-white text-[11px] transition-colors cursor-pointer"
                      title="Thả tim bình luận"
                    >
                      <Heart className="w-3 h-3 text-red-400" />
                      <span>{cm.likes || 1}</span>
                    </button>
                  </div>
                ))
              )}
            </div>

          </div>

        </div>

        {/* Bottom Footer Bar */}
        <div className="px-4 sm:px-6 py-3.5 bg-[#0a0203] border-t border-white/10 flex items-center justify-between">
          <span className="text-[11px] text-gray-400 font-mono">
            Hộ Chiếu & Vết Tích Thời Không · Mộng Tàn ©
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-black/80 hover:bg-red-700 text-gray-200 hover:text-white border border-red-700/60 font-semibold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
          >
            <X className="w-4 h-4" />
            <span>Đóng Hộ Chiếu</span>
          </button>
        </div>

      </div>

      {/* Love Quote Popup Modal */}
      {quoteModal.isOpen && (
        <LoveQuoteModal
          locationName={quoteModal.location}
          initialQuote={quoteModal.quote}
          onClose={() => setQuoteModal({ isOpen: false, location: '' })}
          soundEnabled={soundEnabled}
        />
      )}

    </div>
  );
};
