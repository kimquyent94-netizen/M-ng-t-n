import React, { useState } from 'react';
import { X, ExternalLink, Heart, Copy, Check, Sparkles, MessageCircle, Globe2, BookOpen, Share2, ArrowRight, ChevronUp, ChevronDown, ZoomIn, ZoomOut, Code2, Link2, Bot } from 'lucide-react';
import { CharacterItem, OpenWorldItem } from '../types';
import confetti from 'canvas-confetti';
import { playSparkleChime, playHeartPop } from '../utils/audio';

interface DetailModalProps {
  item: CharacterItem | OpenWorldItem | null;
  type: 'char' | 'ow' | null;
  onClose: () => void;
  onLike: (id: string, type: 'char' | 'ow') => void;
  isLiked: boolean;
  soundEnabled: boolean;
  onOpenPassport?: (charId: string) => void;
  onOpenAIChat?: (character: CharacterItem) => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  item,
  type,
  onClose,
  onLike,
  isLiked,
  soundEnabled,
  onOpenPassport,
  onOpenAIChat,
}) => {

  const [activeTab, setActiveTab] = useState<'lore' | 'greeting' | 'links'>('lore');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedCodeLink, setCopiedCodeLink] = useState(false);
  const [isHeaderCollapsed, setIsHeaderCollapsed] = useState(false);
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg'>('base');

  if (!item || !type) return null;

  const isChar = type === 'char';
  const char = isChar ? (item as CharacterItem) : null;
  const ow = !isChar ? (item as OpenWorldItem) : null;

  const handleLike = () => {
    onLike(item.id, type);
    playHeartPop(soundEnabled);
    confetti({
      particleCount: 25,
      spread: 50,
      origin: { y: 0.6 },
      colors: ['#f43f5e', '#e11d48', '#ffffff'],
    });
  };

  const handleCopyLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyGreeting = () => {
    if (char?.greetingSnippet) {
      navigator.clipboard.writeText(char.greetingSnippet);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    }
  };

  const handleCopyCodeLink = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedCodeLink(true);
    if (soundEnabled) playSparkleChime(true);
    setTimeout(() => setCopiedCodeLink(false), 2000);
  };

  const fontSizeClass = fontSize === 'sm' ? 'text-xs sm:text-sm' : fontSize === 'lg' ? 'text-base sm:text-lg' : 'text-sm sm:text-base';

  return (
    <div 
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-6 overflow-y-auto animate-fadeIn pt-16 pb-8 sm:py-8"
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl bg-[#0a0305] border border-[rgba(204,0,0,0.5)] rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(204,0,0,0.4)] my-auto max-h-[95vh] sm:max-h-[92vh] flex flex-col backdrop-blur-xl relative"
      >
        
        {/* Top Prominent Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 sm:top-4 right-3 sm:right-4 z-40 px-3 py-1.5 rounded-full bg-red-950/90 hover:bg-[#cc0000] text-red-100 hover:text-white border border-red-500/80 shadow-[0_0_15px_rgba(204,0,0,0.6)] flex items-center gap-1.5 text-xs font-bold transition-all cursor-pointer"
          title="Đóng cửa sổ"
        >
          <X className="w-4 h-4" />
          <span>Đóng ✕</span>
        </button>

        {/* Modal Header & Hero Banner */}
        <div className="relative bg-gradient-to-b from-[#180407] to-[#0a0305] p-3 sm:p-6 border-b border-[rgba(204,0,0,0.25)] transition-all">
          
          {/* Collapsible Hero Area */}
          {!isHeaderCollapsed ? (
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
              
              {/* Left Thumbnail/Avatar with border glow */}
              <div className="relative w-20 h-20 sm:w-36 sm:h-36 rounded-2xl overflow-hidden shrink-0 border-2 border-[#cc0000] shadow-[0_0_20px_rgba(204,0,0,0.35)] bg-black self-center sm:self-start">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop';
                  }}
                />
                <div className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded bg-black/80 text-[10px] font-bold text-red-300 border border-[rgba(204,0,0,0.5)]">
                  {isChar ? char?.category : ow?.genre}
                </div>
              </div>

              {/* Right Info Details */}
              <div className="flex-1 text-left space-y-1.5 sm:space-y-2 w-full pr-24 sm:pr-24">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-red-400 uppercase tracking-widest">
                    {isChar ? '✦ ROLEPLAY BOT' : '✦ OPEN WORLD'}
                  </span>
                  <span className="text-red-600">·</span>
                  <span className="text-xs font-chinese text-red-500 font-bold">残梦 · Mộng Tàn</span>
                </div>

                <h2 className="font-serif-dream text-xl sm:text-3xl font-black text-red-300 text-glow">
                  {item.name}
                </h2>

                <p className="text-xs sm:text-sm text-red-200/80 font-serif italic line-clamp-2 sm:line-clamp-none">
                  {isChar ? char?.tagline : ow?.premise}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 pt-0.5">
                  {item.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] px-2 py-0.5 rounded-full bg-[#180407] border border-[rgba(204,0,0,0.3)] text-red-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Actions: Heart + External Links + Collapse toggle */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    onClick={handleLike}
                    className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                      isLiked
                        ? 'bg-[#cc0000] text-white shadow-[0_0_15px_#cc0000]'
                        : 'bg-[#180407] border border-[rgba(204,0,0,0.5)] text-red-200 hover:border-[#cc0000]'
                    }`}
                  >
                    <Heart className={`w-3 h-3 ${isLiked ? 'fill-white' : ''}`} />
                    <span>{item.likes} Thích</span>
                  </button>

                  {isChar && onOpenPassport && (
                    <button
                      onClick={() => {
                        onClose();
                        onOpenPassport(item.id);
                      }}
                      className="px-2.5 py-1 rounded-full bg-gradient-to-r from-red-950 to-[#3b0808] border border-[rgba(204,0,0,0.6)] text-red-200 hover:text-white text-xs font-semibold flex items-center gap-1 cursor-pointer transition-all shadow-md"
                      title="Xem Hộ Chiếu và Dấu Chân Lữ Hành"
                    >
                      <BookOpen className="w-3 h-3 text-[#cc0000]" />
                      <span>📖 Hộ Chiếu</span>
                    </button>
                  )}

                  {isChar && onOpenAIChat && char && (
                    <button
                      onClick={() => {
                        onClose();
                        onOpenAIChat(char);
                      }}
                      className="px-2.5 py-1 rounded-full bg-gradient-to-r from-purple-950 via-purple-900 to-indigo-950 border border-purple-500/60 text-purple-200 hover:text-white text-xs font-semibold flex items-center gap-1 cursor-pointer transition-all shadow-md hover:scale-105"
                      title="Trò chuyện AI, lắng nghe bình phẩm & gieo quẻ vận mệnh cùng nhân vật"
                    >
                      <Bot className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
                      <span>🔮 Chat AI & Gieo Quẻ</span>
                    </button>
                  )}

                  <button
                    onClick={handleCopyLink}
                    className="px-2.5 py-1 rounded-full bg-black/60 border border-[rgba(204,0,0,0.35)] text-red-300 text-xs hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    {copiedLink ? <Check className="w-3 h-3 text-emerald-400" /> : <Share2 className="w-3 h-3" />}
                    <span>{copiedLink ? 'Đã chép' : 'Chia sẻ'}</span>
                  </button>


                  <button
                    onClick={() => setIsHeaderCollapsed(true)}
                    className="px-2.5 py-1 rounded-full bg-red-950/80 hover:bg-red-900 border border-red-700/60 text-red-300 text-xs flex items-center gap-1 transition-colors cursor-pointer"
                    title="Thu gọn khung ảnh để mở rộng không gian đọc"
                  >
                    <ChevronUp className="w-3.5 h-3.5 text-red-400" />
                    <span>Thu gọn khung</span>
                  </button>
                </div>
              </div>

            </div>
          ) : (
            /* Compact Header Mode for Maximum Reading Space */
            <div className="flex items-center justify-between gap-3 pr-24 sm:pr-24">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-9 h-9 rounded-full object-cover border border-[#cc0000] shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="font-serif-dream text-sm sm:text-base font-bold text-red-200 truncate">
                    {item.name}
                  </h3>
                  <span className="text-[10px] text-red-400 font-mono">
                    {isChar ? char?.category : ow?.genre} · {item.likes} thích
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleLike}
                  className={`p-1.5 rounded-full border text-xs cursor-pointer ${
                    isLiked ? 'bg-[#cc0000] text-white border-red-500' : 'bg-black/60 text-red-300 border-red-900'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-white' : ''}`} />
                </button>

                <button
                  onClick={() => setIsHeaderCollapsed(false)}
                  className="px-2.5 py-1 rounded-full bg-[#180407] hover:bg-red-950 border border-red-600/60 text-red-200 text-xs flex items-center gap-1 cursor-pointer"
                >
                  <ChevronDown className="w-3.5 h-3.5 text-red-400" />
                  <span>Mở rộng</span>
                </button>
              </div>
            </div>
          )}

          {/* Navigation Sub-Tabs & Reading Controls */}
          <div className="flex items-center justify-between gap-2 mt-3 pt-2.5 border-t border-[rgba(204,0,0,0.25)] overflow-x-auto scrollbar-none">
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => setActiveTab('lore')}
                className={`px-3 py-1 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'lore'
                    ? 'bg-[#200508] text-red-100 border border-[rgba(204,0,0,0.6)] shadow-sm'
                    : 'text-red-400/70 hover:text-red-200'
                }`}
              >
                <BookOpen className="w-3 h-3 inline mr-1" />
                <span>Bối Cảnh & Lore</span>
              </button>

              {isChar && char?.greetingSnippet && (
                <button
                  onClick={() => setActiveTab('greeting')}
                  className={`px-3 py-1 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === 'greeting'
                      ? 'bg-[#200508] text-red-100 border border-[rgba(204,0,0,0.6)] shadow-sm'
                      : 'text-red-400/70 hover:text-red-200'
                  }`}
                >
                  <MessageCircle className="w-3 h-3 inline mr-1" />
                  <span>Greeting Mở Đầu</span>
                </button>
              )}

              <button
                onClick={() => setActiveTab('links')}
                className={`px-3 py-1 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'links'
                    ? 'bg-[#200508] text-red-100 border border-[rgba(204,0,0,0.6)] shadow-sm'
                    : 'text-red-400/70 hover:text-red-200'
                }`}
              >
                <Globe2 className="w-3 h-3 inline mr-1" />
                <span>Link Bot & Nền Tảng</span>
              </button>
            </div>

            {/* Font Size Adjuster for Easy Reading */}
            <div className="flex items-center gap-1 shrink-0 ml-auto pl-2">
              <button
                onClick={() => setFontSize(fontSize === 'lg' ? 'base' : fontSize === 'base' ? 'sm' : 'sm')}
                className="px-1.5 py-0.5 rounded bg-black/60 border border-[rgba(204,0,0,0.3)] text-red-300 text-[10px] hover:text-white"
                title="Giảm cỡ chữ"
              >
                A-
              </button>
              <button
                onClick={() => setFontSize(fontSize === 'sm' ? 'base' : fontSize === 'base' ? 'lg' : 'lg')}
                className="px-1.5 py-0.5 rounded bg-black/60 border border-[rgba(204,0,0,0.3)] text-red-300 text-[10px] hover:text-white"
                title="Tăng cỡ chữ"
              >
                A+
              </button>
            </div>

          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 text-left space-y-4">
          
          {/* Tab 1: Full Lore Description */}
          {activeTab === 'lore' && (
            <div className="space-y-4">
              <div className="p-4 sm:p-5 rounded-2xl bg-black/60 border border-[rgba(204,0,0,0.25)]">
                <h4 className="font-serif-dream text-sm font-bold text-red-400 mb-2 flex items-center gap-2">
                  <span>✦ Bối Cảnh & Tính Cách Chi Tiết</span>
                </h4>
                <div className={`${fontSizeClass} text-red-100/90 font-serif leading-relaxed whitespace-pre-line space-y-2`}>
                  {isChar ? char?.description : ow?.lore}
                </div>
              </div>

              {!isChar && ow?.factions && (
                <div className="p-4 rounded-2xl bg-black/60 border border-[rgba(204,0,0,0.25)]">
                  <h4 className="font-serif-dream text-sm font-bold text-red-400 mb-2">
                    ✦ Các Phe Phái & Thế Lực Trong Thế Giới
                  </h4>
                  <p className={`${fontSizeClass} text-red-300 font-mono whitespace-pre-line leading-relaxed`}>
                    {ow.factions}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Greeting Snippet */}
          {activeTab === 'greeting' && isChar && (
            <div className="space-y-4">
              <div className="p-4 sm:p-5 rounded-2xl bg-[#120407] border border-[rgba(204,0,0,0.5)] relative">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-serif-dream text-red-400 font-bold uppercase">
                    Lời Chào / Khung Cảnh Khởi Đầu
                  </span>
                  <button
                    onClick={handleCopyGreeting}
                    className="px-2.5 py-1 rounded bg-[#180407] hover:bg-red-950 border border-[rgba(204,0,0,0.4)] text-red-300 text-xs flex items-center gap-1 cursor-pointer"
                  >
                    {copiedPrompt ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedPrompt ? 'Đã chép' : 'Sao chép'}</span>
                  </button>
                </div>
                <p className={`font-serif ${fontSizeClass} italic text-red-100 leading-relaxed bg-black/50 p-4 rounded-xl border border-[rgba(204,0,0,0.25)]`}>
                  {char?.greetingSnippet}
                </p>
              </div>
            </div>
          )}

          {/* Tab 3: Platform Links */}
          {activeTab === 'links' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                
                {/* GGAI / Janitor link */}
                <div className="p-4 rounded-2xl bg-black/60 border border-[rgba(204,0,0,0.35)] flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-mono text-red-400 font-bold flex items-center gap-1">
                      <span>✦ NỀN TẢNG GGAI</span>
                    </span>
                    <p className="text-[11px] text-red-300/80 mt-1">Trải nghiệm tương tác trực tiếp trên Janitor / GGAI / Chub.</p>
                  </div>
                  {(isChar ? char?.linkGgai : ow?.linkGgai) ? (
                    <a
                      href={isChar ? char?.linkGgai : ow?.linkGgai}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 w-full py-2 rounded-xl bg-[#cc0000] hover:bg-red-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                    >
                      <span>Mở Link GGAI</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="mt-4 text-xs text-red-500/60 italic py-1">Chưa gắn link</span>
                  )}
                </div>

                {/* Web Link */}
                <div className="p-4 rounded-2xl bg-black/60 border border-[rgba(204,0,0,0.35)] flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-mono text-red-400 font-bold flex items-center gap-1">
                      <Globe2 className="w-3 h-3 text-red-400" />
                      <span>LINK WEB / BOT</span>
                    </span>
                    <p className="text-[11px] text-red-300/80 mt-1">Đường dẫn web trực tiếp hoặc bot trên Character.ai.</p>
                  </div>
                  {(isChar ? char?.linkWeb : ow?.linkWeb) ? (
                    <a
                      href={isChar ? char?.linkWeb : ow?.linkWeb}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 w-full py-2 rounded-xl bg-[#cc0000] hover:bg-red-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                    >
                      <span>Mở Link Web</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="mt-4 text-xs text-red-500/60 italic py-1">Chưa gắn link</span>
                  )}
                </div>

                {/* Code / Tavern Card / Drive Link */}
                <div className="p-4 rounded-2xl bg-gradient-to-b from-[#180407] to-black/80 border border-[rgba(204,0,0,0.45)] flex flex-col justify-between shadow-[0_0_15px_rgba(204,0,0,0.15)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-amber-300 font-bold flex items-center gap-1">
                        <Code2 className="w-3.5 h-3.5 text-amber-400" />
                        <span>MÃ CODE / TAVERN</span>
                      </span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-950/80 text-amber-300 border border-amber-800">
                        Link Code
                      </span>
                    </div>
                    <p className="text-[11px] text-red-300/80 mt-1">Mã code bot, Tavern Card JSON, Google Drive hoặc Prompt riêng.</p>
                  </div>
                  {(isChar ? char?.linkOther : ow?.linkOther) ? (
                    <div className="mt-4 flex flex-col gap-1.5">
                      <a
                        href={isChar ? char?.linkOther : ow?.linkOther}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-1.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                      >
                        <span>Mở Link Code / Card</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyCodeLink((isChar ? char?.linkOther : ow?.linkOther) || '')}
                        className="w-full py-1 rounded-xl bg-black/60 hover:bg-black text-red-300 text-[11px] border border-[rgba(204,0,0,0.35)] flex items-center justify-center gap-1 cursor-pointer"
                      >
                        {copiedCodeLink ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedCodeLink ? 'Đã sao chép link code!' : 'Chép link code'}</span>
                      </button>
                    </div>
                  ) : (
                    <span className="mt-4 text-xs text-red-500/60 italic py-1">Chưa gắn link code</span>
                  )}
                </div>

              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-3 sm:p-4 bg-[#060103] border-t border-[rgba(204,0,0,0.25)] flex items-center justify-between">
          <span className="text-[10px] sm:text-[11px] font-mono text-red-400/60 truncate max-w-[200px] sm:max-w-none">
            Residues of a Dream © Mộng Tàn
          </span>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-red-950/90 hover:bg-[#cc0000] text-red-200 hover:text-white text-xs font-bold border border-red-600/70 shadow-md flex items-center gap-1.5 cursor-pointer transition-all"
          >
            <X className="w-4 h-4" />
            <span>Đóng Cửa Sổ</span>
          </button>
        </div>

      </div>
    </div>
  );
};
