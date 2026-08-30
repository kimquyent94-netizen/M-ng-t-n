import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  ArrowLeft, 
  Gift,
  Heart,
  Eye
} from 'lucide-react';
import { CharacterItem } from '../../types';
import { playCardFlip, playSparkleChime } from '../../utils/audio';

interface DestinyCardGameProps {
  characters?: CharacterItem[];
  soundEnabled: boolean;
  onToggleSound?: () => void;
  onEarnCoins: (amount: number) => void;
  onBackToHub: () => void;
}

interface DestinyCard {
  id: number;
  name: string;
  symbol: string;
  realm: string;
  fortune: string;
  poem: string;
  luckScore: string;
}

const BASE_DESTINY_CARDS: DestinyCard[] = [
  {
    id: 1,
    name: 'Huyết Ngục Ma Tôn',
    symbol: '👑',
    realm: 'Cửu U Hắc Ám',
    fortune: 'Khí thế áp đảo, dẹp tan mọi trở ngại và kẻ tiểu nhân cản đường. Vận thế như rồng bay lên chín tầng trời.',
    poem: 'Ma diễm ngút trời hàn khí tan, Thiên hạ vạn dặm một tay đoạt.',
    luckScore: '✦✦✦✦✦ Đại Cát (Tài Vận & Quyền Uy)'
  },
  {
    id: 2,
    name: 'Kiếm Tâm Bạch Nguyệt',
    symbol: '⚔️',
    realm: 'Thánh Kiếm Sylvia',
    fortune: 'Lòng kiên định vững vàng, quý nhân luôn kề vai sát cánh bảo hộ. Đường tình duyên đơm hoa kết trái.',
    poem: 'Gươm báu sáng soi đêm nguyệt tận, Lời thề son sắt giữ trọn lòng.',
    luckScore: '✦✦✦✦✧ Thượng Cát (Tình Duyên & Bình An)'
  },
  {
    id: 3,
    name: 'Dược Duyên Thanh Tâm',
    symbol: '🌿',
    realm: 'Dưỡng Sinh Thẩm Viêm Chi',
    fortune: 'Mọi ưu phiền bệnh tật tiêu tan, tâm trí an hòa, tinh thần phấn chấn gặp nhiều may mắn bất ngờ.',
    poem: 'Trà thơm một chén sầu vơi bớt, Thân tâm nhẹ tựa áng mây bay.',
    luckScore: '✦✦✦✦✧ Thượng Cát (Sức Khỏe & Bình Yên)'
  },
  {
    id: 4,
    name: 'Mộng Điệp Thời Không',
    symbol: '🦋',
    realm: 'Hoa Viên Mộng Tàn',
    fortune: 'Cơ duyên bất ngờ ập đến, nhận được những phần thưởng bất ngờ từ người phương xa hoặc tác giả.',
    poem: 'Cánh bướm lượn quanh hoa viên mộng, Vạn sự hanh thông rạng nụ cười.',
    luckScore: '✦✦✦✦✦ Tuyệt Cát (Cơ Duyên Kỳ Ngộ)'
  },
  {
    id: 5,
    name: 'Bách Dạ Ảnh Hành',
    symbol: '🗡️',
    realm: 'Bóng Tối Kaelen',
    fortune: 'Táo bạo quyết đoán trong mọi quyết định, nắm bắt thời cơ vàng để bứt phá thành công.',
    poem: 'Bóng đêm lướt nhẹ ngàn sao rụng, Cơ hội trong tay chớ để rơi.',
    luckScore: '✦✦✦✦✧ Thượng Cát (Đột Phá & Chiến Thắng)'
  },
  {
    id: 6,
    name: 'Hồng Đào Chiêu Tài',
    symbol: '🌸',
    realm: 'Xu Hoa Viên',
    fortune: 'Tài lộc dồi dào, ví tiền rủng rỉnh, bắt ngỗng được ngỗng vàng, nấu ăn đạt chuẩn ngự thiện.',
    poem: 'Hoa đào nở rộ xuân vừa tới, Vàng bạc đầy kho lộc ngút ngàn.',
    luckScore: '✦✦✦✦✦ Đại Lộc (Tài Khí Vượng Phát)'
  }
];

export const DestinyCardGame: React.FC<DestinyCardGameProps> = ({
  characters = [],
  soundEnabled,
  onToggleSound,
  onEarnCoins,
  onBackToHub
}) => {
  const destinyCards: DestinyCard[] = useMemo(() => {
    const customCards: DestinyCard[] = [];

    characters.forEach((char, idx) => {
      if (char.id !== 'char-1' && char.id !== 'char-2' && char.id !== 'char-3' && char.id !== 'char-4') {
        const gameProfile = char.gameProfile;
        customCards.push({
          id: 50 + idx,
          name: char.name,
          symbol: '✨',
          realm: `${char.category} · Mộng Cảnh`,
          fortune: gameProfile?.destinyFortune || `Khí vận hanh thông, bước vào thế giới của ${char.name} mở ra nhiều cơ duyên kỳ ngộ bất ngờ.`,
          poem: gameProfile?.destinyPoem || `Duyên nợ ngàn năm trong mộng ảo, Tương phùng tao ngộ vạn sự thành.`,
          luckScore: '✦✦✦✦✦ Đại Cát (Cơ Duyên Tân Giới)'
        });
      }
    });

    return [...BASE_DESTINY_CARDS, ...customCards];
  }, [characters]);

  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [revealed, setRevealed] = useState<boolean>(false);
  const [activeCard, setActiveCard] = useState<DestinyCard | null>(null);

  const handlePickCard = (cardIdx: number) => {
    if (revealed) return;
    playCardFlip(soundEnabled);
    
    // Pick random card from pool
    const randomCard = destinyCards[cardIdx % destinyCards.length];
    setActiveCard(randomCard);
    setRevealed(true);
    playSparkleChime(soundEnabled);
    onEarnCoins(50);
  };

  const handleReset = () => {
    setSelectedCards([]);
    setRevealed(false);
    setActiveCard(null);
  };

  return (
    <div className="relative w-full rounded-3xl bg-gradient-to-b from-[#21051c] via-[#10020d] to-[#050004] border-2 border-pink-600/50 shadow-[0_0_50px_rgba(236,72,153,0.3)] p-4 sm:p-8 overflow-hidden animate-in fade-in duration-300">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-pink-900/40">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToHub}
            className="p-2.5 rounded-2xl bg-black/60 hover:bg-pink-950/80 text-pink-300 border border-pink-800/50 transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Khu Vui Chơi</span>
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎴</span>
              <h3 className="font-serif-dream text-xl sm:text-2xl font-bold text-pink-100 text-glow">
                Thẻ Bài Vận Mệnh & Quẻ Duyên Hoa Viên
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-pink-300/80 mt-0.5">
              Rút một lá bài số mệnh ✦ Giải mã quẻ duyên, tài lộc & nhận lộc +50 Xu Hoa Viên!
            </p>
          </div>
        </div>

        {/* Tools */}
        <div className="flex items-center gap-3">
          {onToggleSound && (
            <button
              onClick={onToggleSound}
              className="p-2.5 rounded-2xl bg-black/60 hover:bg-pink-950/80 text-pink-300 border border-pink-800/50 transition-colors cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-5 h-5 text-amber-400" /> : <VolumeX className="w-5 h-5 text-red-500" />}
            </button>
          )}
        </div>
      </div>

      {/* PICKING STATE */}
      {!revealed ? (
        <div className="relative z-10 my-8 max-w-2xl mx-auto text-center space-y-6">
          <div className="space-y-2">
            <span className="px-3.5 py-1 rounded-full bg-pink-950/80 border border-pink-500/60 text-xs font-mono text-pink-300">
              ✦ TẬP TRUNG TƯ TƯỞNG & CHỌN MỘT LÁ BÀI BẠN CẢM THẤY RUNG ĐỘNG ✦
            </span>
            <h4 className="font-serif-dream text-2xl font-bold text-pink-100">
              Lá Bài Nào Đang Vẫy Gọi Bạn Hôm Nay?
            </h4>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4 pt-4">
            {[0, 1, 2, 3, 4, 5].map((idx) => (
              <button
                key={idx}
                onClick={() => handlePickCard(idx)}
                className="group relative aspect-[2/3] rounded-2xl bg-gradient-to-b from-[#340728] via-[#1a0314] to-[#0d010a] border-2 border-pink-500/60 shadow-lg hover:border-pink-300 hover:shadow-[0_0_20px_rgba(236,72,153,0.6)] hover:-translate-y-2 transition-all cursor-pointer flex flex-col items-center justify-center p-2"
              >
                <div className="w-full h-full rounded-xl border border-pink-500/30 flex flex-col items-center justify-center space-y-2 group-hover:scale-105 transition-transform">
                  <span className="text-2xl group-hover:rotate-12 transition-transform">🎴</span>
                  <span className="text-[10px] font-mono text-pink-300/80">Số #{idx + 1}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* REVEALED CARD SCREEN */
        <div className="relative z-10 py-6 max-w-xl mx-auto text-center space-y-6 animate-in zoom-in-95 duration-300">
          {activeCard && (
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#34082c] via-[#1c0417] to-[#0a0108] border-2 border-pink-400 shadow-[0_0_50px_rgba(236,72,153,0.5)] space-y-5">
              
              <div className="flex items-center justify-between border-b border-pink-800/50 pb-3">
                <span className="text-xs font-mono text-pink-300 bg-pink-950 px-3 py-1 rounded-full border border-pink-500/50">
                  {activeCard.realm}
                </span>
                <span className="text-xs font-mono text-amber-300 bg-amber-950 px-3 py-1 rounded-full border border-amber-500/50 flex items-center gap-1">
                  <Gift className="w-3.5 h-3.5" /> +50 Xu Hoa Viên
                </span>
              </div>

              {/* Card Plaque */}
              <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-pink-900 to-purple-950 border-2 border-pink-300 flex items-center justify-center text-5xl shadow-[0_0_30px_rgba(236,72,153,0.6)]">
                <span>{activeCard.symbol}</span>
              </div>

              <div>
                <h4 className="font-serif-dream text-2xl sm:text-3xl font-bold text-pink-100">
                  {activeCard.name}
                </h4>
                <p className="text-xs font-mono text-amber-300 mt-1">
                  {activeCard.luckScore}
                </p>
              </div>

              {/* Poem */}
              <div className="p-3.5 rounded-2xl bg-black/60 border border-pink-500/40 text-pink-200 font-serif-dream italic text-sm sm:text-base">
                “{activeCard.poem}”
              </div>

              {/* Fortune Detail */}
              <p className="text-xs sm:text-sm text-pink-100/90 leading-relaxed font-light">
                {activeCard.fortune}
              </p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={handleReset}
              className="px-6 py-2.5 rounded-2xl bg-pink-950/90 hover:bg-pink-900 text-pink-100 text-xs sm:text-sm font-bold border border-pink-600/60 flex items-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Rút Quẻ Bài Khác 🎴</span>
            </button>

            <button
              onClick={onBackToHub}
              className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white text-xs sm:text-sm font-bold shadow-[0_0_20px_rgba(236,72,153,0.5)] transition-all cursor-pointer"
            >
              <span>Về Khu Vui Chơi 🏰</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
