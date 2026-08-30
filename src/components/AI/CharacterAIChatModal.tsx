import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Send, 
  Sparkles, 
  Feather, 
  Heart, 
  Compass, 
  RefreshCw, 
  Copy, 
  Check, 
  MessageSquare, 
  Bot, 
  Volume2, 
  VolumeX, 
  Wand2, 
  Star,
  Quote,
  ShieldCheck,
  Zap,
  Flame
} from 'lucide-react';
import { CharacterItem } from '../../types';
import confetti from 'canvas-confetti';
import { playSparkleChime, playHeartPop, playPageFlip, playStampThud } from '../../utils/audio';

interface Message {
  id: string;
  sender: 'user' | 'char';
  text: string;
  timestamp: string;
  isCommentary?: boolean;
}

interface DivinationResult {
  lotNumber?: number;
  lotName: string;
  lotLevel: string;
  poem: string;
  interpretation: string;
  advice: string;
  tokenName: string;
  tokenIcon: string;
  blessing: string;
}

interface CharacterAIChatModalProps {
  character: CharacterItem;
  isOpen: boolean;
  onClose: () => void;
  soundEnabled?: boolean;
  initialMode?: 'chat' | 'commentary' | 'divination';
}

export const CharacterAIChatModal: React.FC<CharacterAIChatModalProps> = ({
  character,
  isOpen,
  onClose,
  soundEnabled = true,
  initialMode = 'chat',
}) => {
  const [mode, setMode] = useState<'chat' | 'commentary' | 'divination'>(initialMode);
  
  // Chat state
  const [messages, setMessages] = useState<Message[]>(() => {
    return [
      {
        id: 'msg-init',
        sender: 'char',
        text: character.greetingSnippet || `“Ngươi tìm đến ta giữa mộng cảnh này sao? Có tâm sự gì muốn giãi bày cùng ta chăng?”`,
        timestamp: 'Vừa xong',
      },
    ];
  });
  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  // Divination state
  const [divinationTopic, setDivinationTopic] = useState('Tình cảm & Duyên phận');
  const [userWish, setUserWish] = useState('');
  const [isCastingLot, setIsCastingLot] = useState(false);
  const [divinationResult, setDivinationResult] = useState<DivinationResult | null>(null);
  const [copiedDivination, setCopiedDivination] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode, character.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string, customMode?: 'chat' | 'commentary') => {
    const text = (textToSend || inputVal).trim();
    if (!text || isLoading) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsLoading(true);

    if (soundEnabled) playSparkleChime(true);

    try {
      const res = await fetch('/api/ai/character-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          character,
          message: text,
          history: messages,
          mode: customMode || (mode === 'commentary' ? 'commentary' : 'chat'),
        }),
      });

      const data = await res.json();
      if (data && data.reply) {
        const charReply: Message = {
          id: `char-${Date.now()}`,
          sender: 'char',
          text: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isCommentary: customMode === 'commentary' || mode === 'commentary',
        };
        setMessages((prev) => [...prev, charReply]);
        if (soundEnabled) playPageFlip(true);
      }
    } catch (err) {
      console.warn('Lỗi kết nối AI:', err);
      const fallbackReply: Message = {
        id: `char-${Date.now()}`,
        sender: 'char',
        text: `*Khẽ mỉm cười nhìn bạn* “Lời nói của ngươi ta đã thu nhận vào tâm can rồi. Cảm ơn ngươi đã luôn nhớ đến ${character.name}.”`,
        timestamp: 'Vừa xong',
      };
      setMessages((prev) => [...prev, fallbackReply]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRequestCommentary = () => {
    handleSendMessage(`Xin hãy cho tôi một lời bình phẩm, cảm nghĩ sâu sắc và tri ân cảm ơn từ tận đáy lòng của ${character.name} dành cho lữ khách ghé thăm.`, 'commentary');
  };

  const handleCastDivination = async () => {
    if (isCastingLot) return;
    setIsCastingLot(true);
    setDivinationResult(null);

    if (soundEnabled) playStampThud(true);

    try {
      const res = await fetch('/api/ai/character-divination', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          character,
          topic: divinationTopic,
          userWish: userWish.trim(),
        }),
      });

      const data = await res.json();
      if (data && data.divination) {
        setDivinationResult(data.divination);
        if (soundEnabled) {
          playSparkleChime(true);
          confetti({
            particleCount: 40,
            spread: 60,
            origin: { y: 0.6 },
            colors: ['#f43f5e', '#fbbf24', '#ffffff', '#e11d48'],
          });
        }
      }
    } catch (err) {
      console.warn('Lỗi gieo quẻ AI:', err);
      setDivinationResult({
        lotNumber: 88,
        lotName: `Quẻ Số 88 · ${character.name} Hộ Mệnh`,
        lotLevel: 'Thượng Cát ✦',
        poem: 'Mộng cảnh tương phùng duyên bất tuyệt,\nTrần gian vạn dặm ấm tình xưa.\nChỉ cần giữ vững niềm tin ấy,\nSóng gió qua rồi nắng lại thưa.',
        interpretation: `Thời vận của bạn đang rất sáng sủa. Mọi trắc trở sẽ dần được hóa giải nhờ lòng chân thành và quý nhân dẫn lối.`,
        advice: `“Hãy tự tin bước về phía trước, ${character.name} sẽ luôn đồng hành cùng bạn.”`,
        tokenName: 'Bùa Bình An Mộng Tàn',
        tokenIcon: '🔮',
        blessing: '✦ Ban Phước: Vạn Sự Cát Tường · Hạnh Phúc Viên Mãn',
      });
    } finally {
      setIsCastingLot(false);
    }
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(id);
    if (soundEnabled) playSparkleChime(true);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleCopyDivinationText = () => {
    if (!divinationResult) return;
    const text = `🔮 [QUẺ VẬN MỆNH MỘNG TÀN - ${character.name.toUpperCase()}]\n` +
      `📜 ${divinationResult.lotName} (${divinationResult.lotLevel})\n\n` +
      `✦ THI CA:\n${divinationResult.poem}\n\n` +
      `✦ LUẬN GIẢI:\n${divinationResult.interpretation}\n\n` +
      `✦ LỜI DẶN DÒ TỪ ${character.name.toUpperCase()}:\n${divinationResult.advice}\n\n` +
      `✦ PHÁP BẢO BAN TẶNG: ${divinationResult.tokenIcon} ${divinationResult.tokenName}\n` +
      `✦ ${divinationResult.blessing}`;
    
    navigator.clipboard.writeText(text);
    setCopiedDivination(true);
    if (soundEnabled) playSparkleChime(true);
    setTimeout(() => setCopiedDivination(false), 2000);
  };

  const quickPrompts = [
    { label: '🪶 Bình phẩm & Tri ân', action: () => handleRequestCommentary() },
    { label: '🔮 Gieo quẻ vận mệnh', action: () => setMode('divination') },
    { label: '🍵 Kể về bí mật của bạn', action: () => handleSendMessage(`Hãy kể cho tôi nghe một bí mật hoặc ký ức sâu kín nhất mà ${character.name} chưa từng tiết lộ với ai.`) },
    { label: '🥀 Cảm xúc với người chơi', action: () => handleSendMessage(`Đối với ${character.name}, sự hiện diện của tôi trong thế giới này có ý nghĩa như thế nào?`) },
  ];

  return (
    <div 
      onClick={onClose}
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-4 overflow-y-auto animate-in fade-in duration-200"
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl bg-[#0d0407] border-2 border-red-700/60 rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(204,0,0,0.4)] my-auto max-h-[94vh] flex flex-col backdrop-blur-xl relative"
      >
        
        {/* MODAL HEADER */}
        <div className="relative bg-gradient-to-r from-[#220409] via-[#140205] to-[#220409] p-4 sm:p-5 border-b border-red-900/50 flex items-center justify-between gap-3">
          
          {/* Character Identity */}
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-[#cc0000] shadow-[0_0_15px_rgba(204,0,0,0.5)] shrink-0">
              <img
                src={character.image}
                alt={character.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-0 inset-x-0 bg-red-950/90 text-center text-[9px] font-bold text-red-200 py-0.2">
                AI ✦
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif-dream text-base sm:text-lg font-bold text-red-100">
                  {character.name}
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-950/80 border border-red-600/50 text-red-300 font-semibold">
                  {character.category}
                </span>
              </div>
              <p className="text-xs text-red-400/80 line-clamp-1 italic">
                “{character.tagline || 'Tro tàn của vạn kiếp mộng ảo...'}”
              </p>
            </div>
          </div>

          {/* Close & Sound Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-red-950/80 hover:bg-[#cc0000] text-red-200 hover:text-white border border-red-600/50 shadow-md cursor-pointer transition-all"
              title="Đóng cửa sổ"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* MODE TABS BAR */}
        <div className="px-4 py-2.5 bg-[#080204] border-b border-red-900/30 flex items-center gap-2 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setMode('chat')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
              mode === 'chat'
                ? 'bg-[#cc0000] text-white shadow-[0_0_12px_rgba(204,0,0,0.5)]'
                : 'bg-[#180407] text-red-400/80 hover:text-red-200 border border-red-900/40'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Trò Chuyện & Nhập Vai</span>
          </button>

          <button
            onClick={() => {
              setMode('commentary');
              handleRequestCommentary();
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
              mode === 'commentary'
                ? 'bg-amber-600 text-white shadow-[0_0_12px_rgba(245,158,11,0.4)]'
                : 'bg-[#180407] text-amber-400/80 hover:text-amber-200 border border-amber-900/40'
            }`}
          >
            <Feather className="w-3.5 h-3.5 text-amber-300" />
            <span>Bình Phẩm & Cảm Ơn ✦</span>
          </button>

          <button
            onClick={() => setMode('divination')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
              mode === 'divination'
                ? 'bg-purple-700 text-white shadow-[0_0_12px_rgba(168,85,247,0.4)]'
                : 'bg-[#180407] text-purple-400/80 hover:text-purple-200 border border-purple-900/40'
            }`}
          >
            <Wand2 className="w-3.5 h-3.5 text-purple-300" />
            <span>Gieo Quẻ Vận Mệnh 🔮</span>
          </button>
        </div>

        {/* MODAL BODY */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col space-y-4 min-h-[360px] max-h-[55vh]">
          
          {/* TAB 1 & 2: CHAT & COMMENTARY MODE */}
          {(mode === 'chat' || mode === 'commentary') && (
            <>
              {/* Quick Actions Bar */}
              <div className="flex flex-wrap items-center gap-2 pb-2">
                <span className="text-[11px] font-mono text-red-400/70 flex items-center gap-1">
                  <Zap className="w-3 h-3 text-amber-400" />
                  Gợi ý nhanh:
                </span>
                {quickPrompts.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={p.action}
                    disabled={isLoading}
                    className="px-2.5 py-1 rounded-lg bg-[#180407] hover:bg-[#2c070e] text-red-300 hover:text-white border border-red-900/40 text-[11px] transition-colors cursor-pointer"
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              {/* Chat Messages List */}
              <div className="flex-1 space-y-3.5 pr-1">
                {messages.map((msg) => {
                  const isChar = msg.sender === 'char';
                  return (
                    <div
                      key={msg.id}
                      className={`flex gap-3 items-start ${isChar ? 'justify-start' : 'justify-end'}`}
                    >
                      {/* Character Avatar */}
                      {isChar && (
                        <div className="w-8 h-8 rounded-full overflow-hidden border border-red-700 shrink-0 mt-0.5">
                          <img
                            src={character.image}
                            alt={character.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      {/* Message Bubble */}
                      <div className={`max-w-[85%] sm:max-w-[78%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed relative group shadow-md ${
                        isChar
                          ? msg.isCommentary
                            ? 'bg-gradient-to-br from-[#2a0c14] to-[#160408] border-2 border-amber-500/60 text-amber-100 shadow-[0_0_20px_rgba(245,158,11,0.15)]'
                            : 'bg-gradient-to-br from-[#1c0509] to-[#0f0205] border border-red-900/60 text-red-100'
                          : 'bg-[#cc0000] text-white self-end'
                      }`}>
                        
                        {/* Commentary Badge if special */}
                        {isChar && msg.isCommentary && (
                          <div className="flex items-center gap-1 text-[10px] font-bold text-amber-400 mb-1 font-mono uppercase">
                            <Feather className="w-3 h-3" />
                            <span>Tâm tình tri ân & bình phẩm từ {character.name}</span>
                          </div>
                        )}

                        <p className="whitespace-pre-line font-sans">
                          {msg.text}
                        </p>

                        <div className="flex items-center justify-between gap-2 mt-2 pt-1 border-t border-white/10 text-[10px] opacity-70">
                          <span>{msg.timestamp}</span>
                          {isChar && (
                            <button
                              onClick={() => handleCopyText(msg.id, msg.text)}
                              className="opacity-0 group-hover:opacity-100 transition-opacity hover:text-white flex items-center gap-1 cursor-pointer"
                              title="Sao chép lời thoại"
                            >
                              {copiedIndex === msg.id ? (
                                <Check className="w-3 h-3 text-emerald-400" />
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                              <span>{copiedIndex === msg.id ? 'Đã chép' : 'Sao chép'}</span>
                            </button>
                          )}
                        </div>
                      </div>

                      {/* User Avatar */}
                      {!isChar && (
                        <div className="w-8 h-8 rounded-full bg-[#30050b] border border-red-600/70 flex items-center justify-center text-red-200 text-xs font-bold shrink-0 mt-0.5">
                          Bạn
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Loading indicator */}
                {isLoading && (
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full overflow-hidden border border-red-700 shrink-0">
                      <img src={character.image} alt={character.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-3 rounded-2xl bg-[#1c0509] border border-red-900/60 text-red-300 text-xs flex items-center gap-2 animate-pulse">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" />
                      <span>{character.name} đang suy ngẫm lời đối đáp...</span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </>
          )}

          {/* TAB 3: DIVINATION / GIEO QUẺ VẬN MỆNH MODE */}
          {mode === 'divination' && (
            <div className="space-y-4">
              
              {/* Divination Introduction Banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-[#200518] via-[#120210] to-[#200518] border border-purple-900/60 text-center relative overflow-hidden">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-600/60 text-purple-200 text-xs font-bold mb-2">
                  <Wand2 className="w-3.5 h-3.5 text-purple-400" />
                  <span>NGHI THỨC GIEO QUẺ THỜI KHÔNG · {character.name.toUpperCase()}</span>
                </div>
                <p className="text-xs text-purple-300/80 max-w-lg mx-auto leading-relaxed">
                  Nhân vật <strong className="text-purple-200">{character.name}</strong> sẽ dùng linh lực và tu vi của mình để gieo quẻ dự đoán vận mệnh, tình duyên, vận thế và ban tặng pháp bảo hộ mệnh cho bạn.
                </p>
              </div>

              {/* Divination Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-purple-300 mb-1">
                    Chủ Đề Bạn Muốn Gieo Quẻ:
                  </label>
                  <select
                    value={divinationTopic}
                    onChange={(e) => setDivinationTopic(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/80 border border-purple-800/60 text-xs text-purple-200 focus:outline-none focus:border-purple-500"
                  >
                    <option value="Tình cảm & Duyên phận">Tình cảm & Duyên phận tương phùng</option>
                    <option value="Vận trình & Sự nghiệp">Vận trình học tập & Sự nghiệp</option>
                    <option value="Bình an & Hóa giải phiền muộn">Bình an & Hóa giải vận xui</option>
                    <option value="Tâm nguyện bí mật">Tâm nguyện sâu kín trong lòng</option>
                    <option value="Vận mệnh tổng quan">Tổng quan vận mệnh mộng cảnh</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-purple-300 mb-1">
                    Tâm Nguyện / Câu Hỏi Của Bạn (Tùy chọn):
                  </label>
                  <input
                    type="text"
                    value={userWish}
                    onChange={(e) => setUserWish(e.target.value)}
                    placeholder="Ví dụ: Mong thi cử đỗ đạt / Cầu duyên lành..."
                    className="w-full px-3 py-2 rounded-xl bg-black/80 border border-purple-800/60 text-xs text-purple-200 placeholder-purple-800 focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              {/* Cast Lot Button */}
              <div className="text-center pt-1">
                <button
                  onClick={handleCastDivination}
                  disabled={isCastingLot}
                  className={`px-6 py-2.5 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 mx-auto transition-all shadow-xl cursor-pointer ${
                    isCastingLot
                      ? 'bg-purple-950 text-purple-400 border border-purple-800 animate-pulse'
                      : 'bg-gradient-to-r from-purple-700 via-pink-700 to-red-600 hover:scale-105 text-white border border-purple-400/50 shadow-purple-950/60'
                  }`}
                >
                  <Wand2 className={`w-4 h-4 ${isCastingLot ? 'animate-spin' : ''}`} />
                  <span>{isCastingLot ? 'Đang Lắc Ống Xăm & Luận Quẻ...' : 'Bắt Đầu Gieo Quẻ Ngay ✦'}</span>
                </button>
              </div>

              {/* Divination Result Card */}
              {divinationResult && (
                <div className="p-5 rounded-2xl bg-gradient-to-b from-[#200518] via-[#14030f] to-[#0d010a] border-2 border-purple-600/70 shadow-[0_0_30px_rgba(168,85,247,0.3)] animate-in fade-in slide-in-from-bottom-3 duration-300 space-y-4">
                  
                  {/* Lot Title & Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-purple-900/50 pb-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-purple-400">
                        KẾT QUẢ QUẺ BÓI TỪ {character.name.toUpperCase()}
                      </span>
                      <h4 className="font-serif-dream text-base sm:text-lg font-bold text-purple-100 flex items-center gap-2 mt-0.5">
                        <span>{divinationResult.lotName}</span>
                      </h4>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-purple-950 border border-purple-500 text-purple-200 text-xs font-bold shadow-sm">
                      {divinationResult.lotLevel}
                    </span>
                  </div>

                  {/* Poetic Verses */}
                  <div className="p-3.5 rounded-xl bg-purple-950/40 border border-purple-800/40 text-center">
                    <Quote className="w-4 h-4 text-purple-400 mx-auto mb-1 opacity-70" />
                    <p className="font-serif-dream text-xs sm:text-sm text-purple-100 italic whitespace-pre-line leading-relaxed">
                      {divinationResult.poem}
                    </p>
                  </div>

                  {/* Detailed Interpretation */}
                  <div>
                    <h5 className="text-xs font-bold text-purple-300 mb-1 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>Luận Giải Vận Mệnh:</span>
                    </h5>
                    <p className="text-xs text-purple-200/90 leading-relaxed bg-black/40 p-3 rounded-xl border border-purple-900/30">
                      {divinationResult.interpretation}
                    </p>
                  </div>

                  {/* Personal Character Advice */}
                  <div>
                    <h5 className="text-xs font-bold text-amber-300 mb-1 flex items-center gap-1.5">
                      <Feather className="w-3.5 h-3.5 text-amber-400" />
                      <span>Lời Dặn Dò Riêng Của {character.name}:</span>
                    </h5>
                    <p className="text-xs text-amber-100/90 italic bg-amber-950/30 p-3 rounded-xl border border-amber-900/40">
                      {divinationResult.advice}
                    </p>
                  </div>

                  {/* Auspicious Token & Blessing */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-purple-900/40">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl p-1.5 rounded-xl bg-purple-900/50 border border-purple-700">
                        {divinationResult.tokenIcon || '🔮'}
                      </span>
                      <div>
                        <span className="text-[10px] text-purple-400 block font-mono">PHÁP BẢO BAN TẶNG:</span>
                        <span className="text-xs font-bold text-purple-200">{divinationResult.tokenName}</span>
                      </div>
                    </div>

                    <button
                      onClick={handleCopyDivinationText}
                      className="px-3.5 py-1.5 rounded-xl bg-purple-900/70 hover:bg-purple-800 text-purple-100 text-xs font-semibold border border-purple-600 flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {copiedDivination ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedDivination ? 'Đã Chép Quẻ!' : 'Lưu Quẻ Này'}</span>
                    </button>
                  </div>

                  <div className="text-center pt-1">
                    <span className="text-[11px] text-purple-300/80 font-serif-dream italic">
                      {divinationResult.blessing}
                    </span>
                  </div>

                </div>
              )}

            </div>
          )}

        </div>

        {/* CHAT INPUT BAR (ONLY FOR CHAT & COMMENTARY MODES) */}
        {(mode === 'chat' || mode === 'commentary') && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 sm:p-4 bg-[#080204] border-t border-red-900/40 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={`Nhắn gửi tâm sự cùng ${character.name}...`}
              disabled={isLoading}
              className="flex-1 px-4 py-2.5 rounded-2xl bg-black/80 border border-red-900/60 text-xs sm:text-sm text-red-100 placeholder-red-700/70 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
            />

            <button
              type="submit"
              disabled={isLoading || !inputVal.trim()}
              className="px-4 py-2.5 rounded-2xl bg-[#cc0000] hover:bg-red-600 disabled:opacity-50 disabled:hover:bg-[#cc0000] text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all shadow-md cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Gửi</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
