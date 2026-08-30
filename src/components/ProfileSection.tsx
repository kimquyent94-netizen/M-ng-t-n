import React from 'react';
import { Feather, Sparkles, Moon, Heart, Coffee, Utensils, MessageSquare, Shield, Share2, Copy, Check } from 'lucide-react';
import { ProfileData, CommissionConfig } from '../types';
import confetti from 'canvas-confetti';
import { playSparkleChime, playHeartPop } from '../utils/audio';

interface ProfileSectionProps {
  profile: ProfileData;
  commission: CommissionConfig;
  soundEnabled: boolean;
  onEditProfile?: () => void;
  isCreatorMode?: boolean;
  onLikeAuthor: () => void;
  hasLikedAuthor: boolean;
}

export const ProfileSection: React.FC<ProfileSectionProps> = ({
  profile,
  commission,
  soundEnabled,
  onEditProfile,
  isCreatorMode,
  onLikeAuthor,
  hasLikedAuthor,
}) => {
  const [copiedDiscord, setCopiedDiscord] = React.useState(false);

  const triggerBlingConfetti = () => {
    playSparkleChime(soundEnabled);
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#e11d48', '#f43f5e', '#fb7185', '#ffd700', '#ffffff'],
    });
  };

  const handleHeartAuthor = () => {
    onLikeAuthor();
    playHeartPop(soundEnabled);
    triggerBlingConfetti();
  };

  const copyDiscordTag = () => {
    navigator.clipboard.writeText(profile.discordTag || 'toikhongsieng');
    setCopiedDiscord(true);
    setTimeout(() => setCopiedDiscord(false), 2000);
  };

  return (
    <section id="section-home" className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Background Decorative Posters & Symbols */}
      <div className="absolute top-10 right-8 text-red-950/20 font-chinese text-9xl font-black select-none pointer-events-none -z-10">
        残梦
      </div>

      {/* Main Gothic Profile Card with Artistic Flair bg-dark-card */}
      <div className="relative rounded-3xl bg-[#0a0406]/95 border border-[rgba(204,0,0,0.4)] p-6 sm:p-10 shadow-[0_0_45px_rgba(204,0,0,0.25)] backdrop-blur-xl overflow-hidden">
        
        {/* Top Header Badge & Cross */}
        <div className="flex items-center justify-between border-b border-[rgba(204,0,0,0.25)] pb-4 mb-6">
          <div className="flex items-center gap-2 text-xs font-mono text-red-400/80 tracking-widest uppercase">
            <span>CUSTOM TYPE WORK</span>
            <span className="text-[#cc0000]">■</span>
            <span>BLEACHFX & DREAM [2026]</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[#cc0000] text-lg">†</span>
            <span className="font-serif-dream text-xs text-red-400 tracking-wider">TYPOGRAPHY DESIGN</span>
            <span className="text-[#cc0000] text-lg">†</span>
          </div>

          <div className="flex items-center gap-2">
            {isCreatorMode && onEditProfile && (
              <button
                onClick={onEditProfile}
                className="px-2.5 py-1 rounded bg-[#200508] hover:bg-red-900 border border-[rgba(204,0,0,0.6)] text-xs text-red-200 cursor-pointer"
              >
                Sửa Profile ✎
              </button>
            )}
            <button
              onClick={triggerBlingConfetti}
              className="p-1.5 rounded-full bg-[#180407] border border-[rgba(204,0,0,0.4)] text-amber-300 hover:text-amber-200 transition-transform hover:scale-110 cursor-pointer shadow-sm"
              title="Thả hiệu ứng Bling Bling"
            >
              <Sparkles className="w-4 h-4 animate-spin-slow" />
            </button>
          </div>
        </div>

        {/* Central Display: Stylized "残梦" Typography */}
        <div className="text-center my-6 relative">
          <div className="inline-block relative">
            <span className="text-xs text-red-400/80 font-serif-dream tracking-[0.3em] uppercase block mb-1">
              𓂃 ࣪˖ ִֶָ☾ WELCOME TO RESIDUES OF A DREAM
            </span>
            <span className="text-xs text-red-300/60 font-serif italic block mb-3">
              𝕱𝖗𝖊𝖓𝖈𝖍: {profile.frenchQuote || "bienvenue dans les restes d'un rêve."}
            </span>

            {/* Giant Styled Crimson Typography */}
            <h1 className="font-chinese text-6xl sm:text-8xl font-black text-[#cc0000] tracking-wider text-glow hover:text-red-500 transition-colors my-2 select-none">
              残梦
            </h1>

            <div className="flex items-center justify-center gap-3 text-red-400 my-2">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#cc0000]"></span>
              <span className="font-serif-dream text-xl sm:text-2xl font-bold tracking-widest text-red-300 text-glow">
                MỘNG TÀN · 𝕿𝖎𝖓𝖍 𝕿𝖎𝖓𝖍
              </span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#cc0000]"></span>
            </div>

            <p className="text-sm font-serif-dream italic text-red-300/80 max-w-lg mx-auto mt-2 leading-relaxed">
              ❝ Muôn kẻ bước ra từ tro tàn của những giấc mơ. ❞
            </p>
          </div>
        </div>

        {/* The Atmospheric Poetry & Intro Box */}
        <div className="my-6 p-4 sm:p-6 rounded-2xl bg-[#070204]/90 border border-[rgba(204,0,0,0.35)] relative font-serif text-sm leading-relaxed text-red-100/90 space-y-3 shadow-inner">
          
          <div className="text-center font-mono text-xs text-red-400/80 tracking-widest">
            ╭─────── 𓆩☾𓆪 ───────╮
          </div>

          <div className="text-center space-y-1 py-1">
            <p className="font-serif-dream text-base sm:text-lg font-bold text-[#cc0000] text-glow">
              ✦ 𝕸ộ𝖓𝖌 𝕿à𝖓 · 残梦
            </p>
            <p className="text-xs text-red-300/80 font-mono">
              ﹒also known as <strong>𝕸ộ𝖓𝖌</strong> / <strong>𝕿𝖎𝖓𝖍 𝕿𝖎𝖓𝖍</strong>.
            </p>
            <p className="text-xs text-red-300/80 font-mono">
              ﹒writer / chatbot AI creator.
            </p>
            <p className="text-xs text-red-300/80 font-mono">
              ﹒specialized in <strong>BL · GL · BG · OW</strong>.
            </p>
            <p className="text-xs text-red-300/80 font-mono">
              ﹒character creation · worldbuilding · roleplay.
            </p>
            <p className="text-xs text-red-300/80 font-mono">
              ﹒{profile.pronouns || 'he / him'}. ✦
            </p>
          </div>

          <div className="h-px bg-[rgba(204,0,0,0.2)] my-3"></div>

          <div className="space-y-3 text-sm sm:text-base font-serif text-red-100/90 leading-relaxed px-2 sm:px-6">
            <p>
              Mộng Tàn là nơi mình tạo nên những con người vốn chỉ tồn tại trong trí tưởng tượng.
            </p>
            <p>
              Từ một cái tên, một tính cách, một câu chuyện chưa hoàn thiện ✦ 
              Tạo nên một thế giới riêng để mộng ảnh tồn tại và một câu chuyện để được viết tiếp bởi chính bạn — người tham gia vào mộng ảnh.
            </p>
            <p className="italic text-red-300/80">
              Mình khá thoải mái trong việc tương tác và luôn tôn trọng cách mỗi người trải nghiệm nhân vật.
            </p>

            <div className="p-3 rounded-lg bg-[#1a0407]/70 border border-[rgba(204,0,0,0.4)] text-xs text-red-200 space-y-1">
              <span className="font-bold text-red-300">Chỉ có một điều nhỏ:</span>
              <p>
                nếu bạn yêu thích một nhân vật và muốn giới thiệu họ đến nơi khác ✦ hãy giữ lại nguồn gốc của câu chuyện và dẫn về nơi họ được tạo ra.
              </p>
            </div>
          </div>

          <div className="text-center font-mono text-xs text-red-400/80 tracking-widest pt-2">
            ╰─────── 𓆩☽𓆪 ───────╯
          </div>
        </div>

        {/* Profile Attributes & Key Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 my-6">
          
          {/* Birthday */}
          <div className="p-3.5 rounded-xl bg-[#140407]/70 border border-[rgba(204,0,0,0.3)] hover:border-[rgba(204,0,0,0.6)] transition-colors">
            <div className="flex items-center gap-2 text-red-400 text-xs font-serif mb-1">
              <Moon className="w-3.5 h-3.5 text-[#cc0000]" />
              <span>Ngày / Tháng Sinh</span>
            </div>
            <p className="text-base font-bold text-red-200 font-serif-dream">{profile.birthday || "13/04"}</p>
            <span className="text-[10px] text-red-400/60">Cung Bạch Dương ♈</span>
          </div>

          {/* Debut Date */}
          <div className="p-3.5 rounded-xl bg-[#140407]/70 border border-[rgba(204,0,0,0.3)] hover:border-[rgba(204,0,0,0.6)] transition-colors">
            <div className="flex items-center gap-2 text-red-400 text-xs font-serif mb-1">
              <Feather className="w-3.5 h-3.5 text-[#cc0000]" />
              <span>Ngày Debut</span>
            </div>
            <p className="text-base font-bold text-red-200 font-serif-dream">{profile.debutDate || "27/08/2026"}</p>
            <span className="text-[10px] text-red-400/60">Khởi sinh Mộng Cảnh</span>
          </div>

          {/* Hobbies */}
          <div className="p-3.5 rounded-xl bg-[#140407]/70 border border-[rgba(204,0,0,0.3)] hover:border-[rgba(204,0,0,0.6)] transition-colors">
            <div className="flex items-center gap-2 text-red-400 text-xs font-serif mb-1">
              <Utensils className="w-3.5 h-3.5 text-amber-500" />
              <span>Sở Thích</span>
            </div>
            <p className="text-sm font-bold text-red-200 font-serif-dream">Thịt gà 🍗, Matcha latte 🍵</p>
            <span className="text-[10px] text-red-400/60">Thức đêm sáng tác</span>
          </div>

          {/* Reason for Debut */}
          <div className="p-3.5 rounded-xl bg-[#140407]/70 border border-[rgba(204,0,0,0.3)] hover:border-[rgba(204,0,0,0.6)] transition-colors">
            <div className="flex items-center gap-2 text-red-400 text-xs font-serif mb-1">
              <Coffee className="w-3.5 h-3.5 text-emerald-500" />
              <span>Lý Do Debut</span>
            </div>
            <p className="text-xs font-semibold text-red-200 line-clamp-2">
              {profile.debutReason || "Muốn con cưng ra xã hội làm việc và khiều donate. 💸"}
            </p>
          </div>

        </div>

        {/* Social Badges & Quotes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-4 border-t border-[rgba(204,0,0,0.25)] text-xs">
          
          {/* Web Quote Box */}
          <div className="p-3.5 rounded-xl bg-[#080204]/80 border border-[rgba(204,0,0,0.3)] space-y-1">
            <div className="flex items-center gap-1.5 text-red-400 font-bold font-serif-dream">
              <span>✦ 𝖂𝖊𝖇 & 𝕮𝖆𝖗𝖗𝖉</span>
            </div>
            <p className="italic text-red-300/80 font-serif">
              ﹒「Every person universally wants love and connection.」
            </p>
            {commission?.carrd ? (
              <a
                href={commission.carrd}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1c0508] hover:bg-red-950 border border-[rgba(204,0,0,0.4)] text-red-200 text-xs font-semibold transition-colors"
              >
                <span>Ghé thăm Carrd ↗</span>
              </a>
            ) : (
              <span className="text-[11px] text-red-500/80 block">﹒[Tàn Mộng Portfolio chính thức]</span>
            )}
          </div>

          {/* Facebook & Group Box */}
          <div className="p-3.5 rounded-xl bg-[#080204]/80 border border-[rgba(204,0,0,0.3)] space-y-2 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-bold text-red-400 font-serif-dream">✦ 𝕱𝖆𝖈𝖊𝖇𝖔𝖔𝖐 & 𝕲𝖗𝖔𝖚𝖕</span>
                <span className="text-[10px] text-red-500">Mộng Tàn</span>
              </div>
              <p className="text-[11px] text-red-300/80 mt-1">
                Theo dõi trang cá nhân và tham gia giao lưu tại nhóm độc giả:
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {commission?.facebook && (
                <a
                  href={commission.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-1.5 px-2 rounded-lg bg-blue-950/80 hover:bg-blue-900 border border-blue-600/60 text-blue-200 text-center text-xs font-medium transition-colors"
                >
                  Facebook ↗
                </a>
              )}
              {commission?.facebookGroup && (
                <a
                  href={commission.facebookGroup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-1.5 px-2 rounded-lg bg-indigo-950/80 hover:bg-indigo-900 border border-indigo-600/60 text-indigo-200 text-center text-xs font-medium transition-colors"
                >
                  Group FB ↗
                </a>
              )}
            </div>
          </div>

          {/* Discord Tag Box */}
          <div className="p-3.5 rounded-xl bg-[#080204]/80 border border-[rgba(204,0,0,0.3)] space-y-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-bold text-red-400 font-serif-dream">✦ 𝕯𝖎𝖘𝖈𝖔𝖗𝖉</span>
                <span className="text-[10px] text-red-500">can you find your way?</span>
              </div>
              <p className="font-mono text-red-200 mt-1">
                ﹒<code className="px-1.5 py-0.5 rounded bg-[#200407] border border-[rgba(204,0,0,0.5)] text-red-300 font-bold">{profile.discordTag || "toikhongsieng"}</code> ← 𝕿𝖎𝖓𝖍
              </p>
            </div>

            <button
              onClick={copyDiscordTag}
              className="mt-2 w-full py-1.5 rounded-lg bg-[#1c0508] hover:bg-red-950 border border-[rgba(204,0,0,0.4)] text-red-300 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              {copiedDiscord ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedDiscord ? 'Đã sao chép Discord!' : 'Sao chép Discord ID'}</span>
            </button>
          </div>

        </div>

        {/* Footer Message of Profile */}
        <div className="mt-8 pt-4 border-t border-[rgba(204,0,0,0.25)] text-center space-y-2">
          <p className="text-xs text-red-400/80 tracking-widest font-mono">
            ⋆ ˚｡⋆୨୧˚ 𝘵𝘩𝘢𝘯𝘬 𝘺𝘰𝘶 𝘧𝘰𝘳 𝘷𝘪𝘴𝘪𝘵𝘪𝘯𝘨. 𝘴𝘵𝘢𝘺 𝘢 𝘸𝘩𝘪𝘭𝘦. 𝘵𝘩𝘦 𝘥𝘳𝘦𝘢𝘮 𝘪𝘴 𝘯𝘰𝘵 𝘰𝘷𝘦𝘳 𝘺𝘦𝘵. ˚୨୧⋆｡˚ ⋆
          </p>

          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              id="btn-heart-author"
              onClick={handleHeartAuthor}
              className={`px-4 py-2 rounded-full border text-xs font-medium flex items-center gap-2 transition-all cursor-pointer ${
                hasLikedAuthor
                  ? 'bg-red-950/90 border-[#cc0000] text-red-100 shadow-[0_0_15px_rgba(204,0,0,0.5)] scale-105'
                  : 'bg-[#180407] border-[rgba(204,0,0,0.4)] text-red-300 hover:border-[#cc0000] hover:scale-105'
              }`}
              title={hasLikedAuthor ? 'Đã gửi tim cho Mộng Tàn' : 'Gửi một đóa hoa tim cho Mộng Tàn'}
            >
              <Heart className={`w-4 h-4 ${hasLikedAuthor ? 'fill-[#cc0000] text-[#cc0000] animate-bounce' : 'text-red-400'}`} />
              <span>Gửi tim cho Mộng Tàn ({profile.authorLikes ?? 520})</span>
            </button>
          </div>
        </div>

      </div>

    </section>
  );
};
