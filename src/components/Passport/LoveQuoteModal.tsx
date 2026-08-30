import React, { useState } from 'react';
import { Heart, Sparkles, X, Copy, Check, RefreshCw } from 'lucide-react';
import { getRandomLoveQuote } from '../../data/loveQuotes';
import { playHeartPop, playSparkleChime } from '../../utils/audio';

interface LoveQuoteModalProps {
  locationName: string;
  initialQuote?: string;
  onClose: () => void;
  soundEnabled: boolean;
}

export const LoveQuoteModal: React.FC<LoveQuoteModalProps> = ({
  locationName,
  initialQuote,
  onClose,
  soundEnabled,
}) => {
  const [currentQuote, setCurrentQuote] = useState<string>(
    initialQuote || getRandomLoveQuote()
  );
  const [copied, setCopied] = useState(false);

  const handleNextQuote = () => {
    setCurrentQuote(getRandomLoveQuote());
    playHeartPop(soundEnabled);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(`"${currentQuote}" — [Dấu chân tại: ${locationName}]`);
    setCopied(true);
    playSparkleChime(soundEnabled);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 pt-16 pb-8 sm:py-8 overflow-y-auto">
      <div 
        className="relative w-full max-w-lg p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-[#180509] via-[#0d0204] to-[#050102] border-2 border-[rgba(204,0,0,0.6)] shadow-[0_0_50px_rgba(204,0,0,0.4)] text-center animate-in zoom-in-95 duration-200 my-auto"
      >
        {/* Close Button */}
        <button
          id="btn-close-love-quote"
          onClick={onClose}
          className="absolute top-3 sm:top-4 right-3 sm:right-4 px-3 py-1.5 rounded-full bg-red-950/90 hover:bg-[#cc0000] text-red-100 hover:text-white border border-red-500/80 shadow-[0_0_12px_rgba(204,0,0,0.5)] flex items-center gap-1 text-xs font-bold transition-all cursor-pointer"
          title="Đóng"
        >
          <X className="w-3.5 h-3.5" />
          <span>Đóng ✕</span>
        </button>

        {/* Vintage Top Seal Emblem */}
        <div className="flex justify-center mb-4">
          <div className="relative w-14 h-14 rounded-full bg-[#2a060a] border border-[#cc0000] flex items-center justify-center shadow-[0_0_20px_rgba(204,0,0,0.5)]">
            <Heart className="w-7 h-7 fill-[#cc0000] text-[#cc0000] animate-pulse" />
            <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '10s' }} />
          </div>
        </div>

        {/* Location & Title */}
        <div className="text-[11px] font-mono tracking-widest text-red-400/80 uppercase mb-1">
          ✦ Dấu Ấn Kỷ Niệm ✦
        </div>
        <h3 className="font-serif-dream text-xl sm:text-2xl font-bold text-red-100 mb-6 text-glow">
          {locationName}
        </h3>

        {/* Romantic Love Quote Display */}
        <div className="relative px-6 py-6 rounded-xl bg-[#090203]/90 border border-red-900/40 mb-6 shadow-inner">
          <span className="absolute top-2 left-3 font-serif text-3xl text-red-700/40 select-none">“</span>
          <p className="font-serif text-base sm:text-lg text-red-100 leading-relaxed italic px-2">
            {currentQuote}
          </p>
          <span className="absolute bottom-1 right-3 font-serif text-3xl text-red-700/40 select-none">”</span>
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {/* Random Another Quote */}
          <button
            id="btn-random-quote"
            onClick={handleNextQuote}
            className="px-4 py-2 rounded-full bg-red-950/80 border border-red-800/60 hover:border-red-500 text-red-200 hover:text-white text-xs font-medium flex items-center gap-2 transition-all cursor-pointer shadow-md"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Đổi Lời Tình Si Khác ✦</span>
          </button>

          {/* Copy Quote */}
          <button
            id="btn-copy-quote"
            onClick={handleCopy}
            className="px-4 py-2 rounded-full bg-[#180407] border border-red-900/50 hover:border-red-500 text-red-300 hover:text-white text-xs font-medium flex items-center gap-2 transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-300">Đã Sao Chép</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Sao Chép Câu Nói</span>
              </>
            )}
          </button>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-gradient-to-r from-[#cc0000] to-[#800000] text-white text-xs font-bold shadow-lg shadow-red-950 hover:scale-105 transition-all cursor-pointer"
          >
            Khép Lại ✦
          </button>
        </div>
      </div>
    </div>
  );
};
