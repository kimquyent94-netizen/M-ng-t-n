import React, { useState } from 'react';
import { Coffee, QrCode, Copy, Check, ExternalLink, Sparkles, Heart, DollarSign, MessageCircle, Share2, Edit3, Plus, Trash2 } from 'lucide-react';
import { CommissionConfig, CommissionPackage } from '../types';
import confetti from 'canvas-confetti';
import { playSparkleChime } from '../utils/audio';

interface CommissionDonateSectionProps {
  commission: CommissionConfig;
  soundEnabled: boolean;
  isCreatorMode: boolean;
  onEditCommission: () => void;
}

export const CommissionDonateSection: React.FC<CommissionDonateSectionProps> = ({
  commission,
  soundEnabled,
  isCreatorMode,
  onEditCommission,
}) => {
  const [copiedBank, setCopiedBank] = useState(false);
  const [copiedDiscord, setCopiedDiscord] = useState(false);
  const [qrZoom, setQrZoom] = useState(false);

  const handleCopyBank = () => {
    navigator.clipboard.writeText(commission.accountNumber);
    setCopiedBank(true);
    setTimeout(() => setCopiedBank(false), 2000);
  };

  const handleCopyDiscord = () => {
    navigator.clipboard.writeText(commission.socials.discord || 'toikhongsieng');
    setCopiedDiscord(true);
    setTimeout(() => setCopiedDiscord(false), 2000);
  };

  const handleDonateSparkle = () => {
    playSparkleChime(soundEnabled);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#f43f5e', '#fb7185', '#e11d48', '#ffd700'],
    });
  };

  return (
    <section id="section-commission" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 border-b border-[rgba(204,0,0,0.25)] pb-4">
        <div>
          <div className="flex items-center gap-2 text-red-500 font-serif-dream text-xs tracking-widest uppercase">
            <span>✦ SUPPORT CREATOR & CUSTOM COMMISSIONS</span>
            <span>·</span>
            <span>DONATE & COMMISSIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif-dream font-black text-[#cc0000] text-glow mt-1 flex items-center gap-3">
            <span>Khiều Donate & Bảng Giá Commission</span>
            <span className="font-chinese text-2xl text-red-600">「 投喂与约稿 」</span>
          </h2>
          <p className="text-xs sm:text-sm text-red-300/70 mt-1 max-w-xl">
            {commission.introText || 'Khiều một ly matcha latte 🍵 hoặc đặt làm riêng một Character / Open World theo bối cảnh bạn mong muốn để tiếp lửa cho Mộng Tàn!'}
          </p>
        </div>

        {isCreatorMode && (
          <button
            onClick={onEditCommission}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-red-700 to-[#cc0000] hover:from-red-600 hover:to-red-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-[0_0_15px_rgba(204,0,0,0.4)] cursor-pointer transition-all hover:scale-105"
          >
            <Edit3 className="w-4 h-4" />
            <span>Quản Lý & Sửa Nội Dung Commission ✦</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: QR Donate & Bank Info (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="rounded-2xl bg-[#0a0305] border border-[rgba(204,0,0,0.4)] p-6 text-center shadow-[0_0_30px_rgba(204,0,0,0.25)] backdrop-blur-sm relative overflow-hidden">
            
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-serif-dream text-red-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Coffee className="w-4 h-4 text-emerald-400" />
                <span>Mời Cơm & Matcha Latte</span>
              </span>
              <button
                onClick={handleDonateSparkle}
                className="text-amber-300 hover:scale-110 transition-transform cursor-pointer"
                title="Bling bling"
              >
                <Sparkles className="w-4 h-4" />
              </button>
            </div>

            {/* QR Code Frame */}
            <div 
              onClick={() => setQrZoom(true)}
              className="relative w-48 h-48 mx-auto rounded-xl p-2 bg-white border-2 border-[#cc0000] shadow-lg group cursor-pointer hover:scale-105 transition-transform"
              title="Nhấp để phóng to QR"
            >
              <img
                src={commission.qrImage}
                alt="QR Donate Mộng Tàn"
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=MongTan-Donate';
                }}
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded-xl transition-opacity">
                <span className="text-xs text-white font-medium">Nhấp để phóng to 🔍</span>
              </div>
            </div>

            {/* Bank details */}
            <div className="mt-4 space-y-2 text-left bg-black/60 p-3.5 rounded-xl border border-[rgba(204,0,0,0.25)] text-xs">
              <div>
                <span className="text-red-400/70 block text-[10px] uppercase font-mono">Ngân Hàng:</span>
                <p className="font-semibold text-red-200">{commission.bankName}</p>
              </div>

              <div>
                <span className="text-red-400/70 block text-[10px] uppercase font-mono">Chủ Tài Khoản:</span>
                <p className="font-semibold text-red-200">{commission.accountHolder}</p>
              </div>

              <div>
                <span className="text-red-400/70 block text-[10px] uppercase font-mono">Số Tài Khoản:</span>
                <div className="flex items-center justify-between mt-0.5">
                  <code className="font-mono font-bold text-red-300 text-sm">{commission.accountNumber}</code>
                  <button
                    onClick={handleCopyBank}
                    className="p-1.5 rounded bg-[#180407] hover:bg-red-950 border border-[rgba(204,0,0,0.4)] text-red-300 text-xs flex items-center gap-1 cursor-pointer"
                  >
                    {copiedBank ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedBank ? 'Đã sao chép' : 'Sao chép'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* "Link Đặt Cơm" Primary Button (as explicitly requested) */}
            <a
              href={commission.orderUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 w-full py-3 rounded-xl bg-gradient-to-r from-red-700 via-[#cc0000] to-red-700 hover:from-red-600 hover:to-red-500 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(204,0,0,0.4)] transition-all hover:scale-102 cursor-pointer"
            >
              <span>🍚 Mở Link Đặt Cơm / Form Commission</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <p className="text-[11px] text-red-400/60 font-serif italic mt-3">
              ❝ Cảm ơn bạn đã luôn ủng hộ giấc mơ của Mộng Tàn! ❞
            </p>
          </div>

          {/* Social Links Box */}
          <div className="rounded-2xl bg-[#0a0305] border border-[rgba(204,0,0,0.35)] p-5 space-y-3">
            <h3 className="text-xs font-serif-dream text-red-400 font-bold uppercase tracking-wider">
              ✦ Mạng Xã Hội Của Mộng Tàn
            </h3>

            <div className="space-y-2">
              {/* Discord */}
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-black/60 border border-[rgba(204,0,0,0.25)] text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-indigo-400 font-bold">Discord:</span>
                  <span className="font-mono text-red-200">{commission.socials.discord}</span>
                </div>
                <button
                  onClick={handleCopyDiscord}
                  className="text-red-400 hover:text-red-200 cursor-pointer"
                  title="Sao chép Discord"
                >
                  {copiedDiscord ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Facebook */}
              {commission.socials.facebook && (
                <a
                  href={commission.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-lg bg-black/60 border border-[rgba(204,0,0,0.25)] text-xs text-red-300 hover:bg-[#180407] hover:text-white transition-colors"
                >
                  <span>Facebook Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              {/* Facebook Group */}
              {commission.socials.facebookGroup && (
                <a
                  href={commission.socials.facebookGroup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-lg bg-black/60 border border-[rgba(204,0,0,0.25)] text-xs text-red-300 hover:bg-[#180407] hover:text-white transition-colors"
                >
                  <span>Nhóm Giao Lưu & Group</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              {/* Carrd */}
              {commission.socials.carrd && (
                <a
                  href={commission.socials.carrd}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-lg bg-black/60 border border-[rgba(204,0,0,0.25)] text-xs text-red-300 hover:bg-[#180407] hover:text-white transition-colors"
                >
                  <span>Trang Carrd Cá Nhân</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

        </div>

        {/* Right Column: Commission Price Packages (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {commission.packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 backdrop-blur-sm ${
                  pkg.popular
                    ? 'bg-[#120407] border-2 border-[#cc0000] shadow-[0_0_30px_rgba(204,0,0,0.35)]'
                    : 'bg-[#0a0305] border border-[rgba(204,0,0,0.35)] hover:border-[#cc0000]'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#cc0000] text-white text-[10px] font-bold tracking-wider uppercase shadow-md">
                    Được Yêu Thích Nhất ★
                  </div>
                )}

                <div>
                  <span className="text-[10px] font-mono text-red-400 font-semibold uppercase tracking-wider block mb-1">
                    {pkg.tag}
                  </span>

                  <h3 className="font-serif-dream text-base sm:text-lg font-bold text-red-200 text-glow">
                    {pkg.title}
                  </h3>

                  <div className="my-3 py-2 border-y border-[rgba(204,0,0,0.25)]">
                    <span className="font-serif-dream text-xl sm:text-2xl font-black text-red-400">
                      {pkg.price}
                    </span>
                  </div>

                  <p className="text-xs text-red-200/80 font-sans leading-relaxed mb-4">
                    {pkg.description}
                  </p>

                  {/* Features checklist */}
                  <ul className="space-y-2 text-xs text-red-300/90 font-serif">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-col gap-2">
                  <a
                    href={commission.orderUrl || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      pkg.popular
                        ? 'bg-[#cc0000] hover:bg-red-700 text-white shadow-md'
                        : 'bg-[#180407] hover:bg-red-950 text-red-200 border border-[rgba(204,0,0,0.4)]'
                    }`}
                  >
                    <span>Đặt Gói Này ➔</span>
                  </a>

                  {isCreatorMode && (
                    <button
                      type="button"
                      onClick={onEditCommission}
                      className="w-full py-1.5 rounded-lg bg-black/60 hover:bg-[#180407] text-[11px] font-semibold text-red-300 hover:text-white border border-[rgba(204,0,0,0.3)] hover:border-[#cc0000] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>Sửa gói này trong Studio</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Special Commission Note */}
          <div className="p-4 rounded-2xl bg-black/60 border border-[rgba(204,0,0,0.35)] text-xs text-red-200/90 space-y-2 font-serif leading-relaxed">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-red-400 font-bold font-serif-dream">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Quy Trình Nhận Commission & Lưu Ý Của Mộng Tàn</span>
              </div>
              {isCreatorMode && (
                <button
                  onClick={onEditCommission}
                  className="text-[11px] text-red-400 hover:text-red-200 underline cursor-pointer flex items-center gap-1"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>Sửa nội dung</span>
                </button>
              )}
            </div>
            <p className="whitespace-pre-line text-red-200/80 leading-relaxed font-sans sm:font-serif text-xs">
              {commission.workflowNotes || `1. Trao đổi ý tưởng, bối cảnh, tính cách nhân vật hoặc thế giới bạn mong muốn.\n2. Mộng Tàn lên bản nháp kịch bản mở đầu (greeting) và bảng thiết lập (persona).\n3. Tiến hành test phản hồi trên nền tảng AI bạn chỉ định, chỉnh sửa từ ngữ đến khi bạn ưng ý nhất.`}
            </p>
          </div>
        </div>

      </div>

      {/* QR Zoom Modal */}
      {qrZoom && (
        <div 
          onClick={() => setQrZoom(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-fadeIn"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0a0305] border border-[#cc0000] rounded-3xl p-6 max-w-sm w-full text-center shadow-[0_0_50px_rgba(204,0,0,0.5)]"
          >
            <h3 className="font-serif-dream text-lg font-bold text-red-300 mb-2">QR Donate Mộng Tàn</h3>
            <p className="text-xs text-red-400/80 mb-4">{commission.bankName} - {commission.accountHolder}</p>
            
            <div className="p-3 bg-white rounded-2xl mx-auto w-64 h-64 border-2 border-[#cc0000]">
              <img
                src={commission.qrImage}
                alt="QR Donate Full"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-center gap-2">
              <code className="font-mono text-sm font-bold text-red-200">{commission.accountNumber}</code>
              <button
                onClick={handleCopyBank}
                className="px-2.5 py-1 rounded bg-[#cc0000] text-white text-xs hover:bg-red-700 cursor-pointer"
              >
                {copiedBank ? 'Đã chép' : 'Sao chép số TK'}
              </button>
            </div>

            <button
              onClick={() => setQrZoom(false)}
              className="mt-5 w-full py-2 rounded-xl bg-[#180407] border border-[rgba(204,0,0,0.4)] text-red-300 text-xs hover:bg-red-950 cursor-pointer"
            >
              Đóng lại
            </button>
          </div>
        </div>
      )}

    </section>
  );
};
