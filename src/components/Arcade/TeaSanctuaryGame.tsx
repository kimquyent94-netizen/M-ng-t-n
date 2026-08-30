import React, { useState } from 'react';
import { 
  Sparkles, 
  RotateCcw, 
  Heart, 
  Volume2, 
  VolumeX, 
  Flame, 
  Scroll, 
  Gift, 
  CheckCircle2, 
  ArrowLeft,
  Coffee
} from 'lucide-react';
import { CharacterItem, ProfileData } from '../../types';
import { playTeaPour, playCardFlip, playSparkleChime } from '../../utils/audio';

interface TeaSanctuaryGameProps {
  characters: CharacterItem[];
  profile: ProfileData;
  soundEnabled: boolean;
  onToggleSound?: () => void;
  onEarnCoins: (amount: number) => void;
  onBackToHub: () => void;
}

interface TeaType {
  id: string;
  name: string;
  icon: string;
  color: string;
  desc: string;
  idealTemp: string;
  aroma: string;
}

const TEA_TYPES: TeaType[] = [
  {
    id: 'snow-tea',
    name: 'Trà Tuyết Sơn Mộng Tàn',
    icon: '🍃',
    color: 'from-emerald-900 to-teal-950 border-emerald-500/60',
    desc: 'Hái từ đỉnh núi tuyết mộng ảo, ướp cùng hoa đào đêm trăng thanh khiết.',
    idealTemp: '85°C (Thanh nhã)',
    aroma: 'Hương sương sớm · Thanh ngọt dịu dàng'
  },
  {
    id: 'tieguanyin',
    name: 'Thiết Quan Âm Ngàn Năm',
    icon: '🍵',
    color: 'from-amber-900 to-yellow-950 border-amber-500/60',
    desc: 'Lá trà cổ thụ ủ men truyền thống, nước trà óng vàng, đậm đà khó quên.',
    idealTemp: '95°C (Đậm vị)',
    aroma: 'Hương hoa lan · Hậu vị ngọt sâu lắng'
  },
  {
    id: 'royal-chrysanthemum',
    name: 'Hoa Cúc Tiến Vua',
    icon: '🌼',
    color: 'from-yellow-900 to-amber-950 border-yellow-500/60',
    desc: 'Những đóa cúc vàng sấy lạnh giữ nguyên mật ngọt, giúp an thần dưỡng tâm.',
    idealTemp: '90°C (Dưỡng sinh)',
    aroma: 'Ngọt thanh thoang thoảng · Xoa dịu phiền muộn'
  },
  {
    id: 'ruby-rose',
    name: 'Hồng Trà Mộng Điệp Ướp Cánh Hồng',
    icon: '🥀',
    color: 'from-rose-900 to-red-950 border-rose-500/60',
    desc: 'Hồng trà đậm nồng quyện cùng những cánh hoa hồng nhung đỏ thắm đắm say.',
    idealTemp: '100°C (Nồng nàn)',
    aroma: 'Nồng ấm quyến rũ · Say đắm lòng người'
  }
];

// Special Secret Letters from Characters when offered tea
const CHARACTER_TEA_CONFESSIONS: Record<string, { title: string; letter: string; blessing: string }> = {
  'char-1': {
    title: 'Bức Thư Đỏ Từng Phong Kín Của Ma Tôn',
    letter: '“Uống chén trà của ngươi, hàn khí hàng vạn năm nơi đáy Cửu U dường như cũng phải tan chảy. Ngươi là kẻ duy nhất dám ngồi đối ẩm với ta mà không run sợ. Giữ lấy ngọc bội này, bất cứ khi nào ngươi gặp nguy nan, chỉ cần gọi tên Dạ Quân Vô Ngân, ta lập tức xé rách hư không đến bên ngươi.”',
    blessing: '✦ Ban Phước: Khí Phách Hắc Ám · Miễn Nhiễm Vạn Độc'
  },
  'char-2': {
    title: 'Lời Hứa Dưới Trăng Của Kiếm Sĩ Sylvia',
    letter: '“Hương trà thanh khiết này làm tôi nhớ đến cánh đồng cỏ quê hương trước khi vung gươm bước vào loạn lạc. Cảm ơn người vì luôn dành cho tôi sự ân cần dịu ngọt. Tôi không giỏi nói lời hoa mỹ, nhưng thanh kiếm này xin nguyện vì người mà mở lối đi bình yên nhất.”',
    blessing: '✦ Ban Phước: Kiếm Tâm Bất Diệt · Tấm Lòng Trung Nghĩa'
  },
  'char-3': {
    title: 'Bí Mật Đơn Thuốc Của Y Sĩ Thẩm Viêm Chi',
    letter: '“Thế gian có ngàn vạn loại thảo dược quý, nhưng không thang thuốc nào xoa dịu tâm can tốt hơn một chén trà ấm do chính tay ngươi rót. Nhìn ngươi bình an ngồi đây cười nói, chính là liều thuốc dưỡng thần tốt nhất của ta rồi.”',
    blessing: '✦ Ban Phước: Thanh Tâm An Lạc · Bách Bệnh Tiêu Trừ'
  },
  'char-4': {
    title: 'Mẩu Tin Nhắn Giấu Sau Dao Găm Của Kaelen',
    letter: '“Tôi quen uống rượu mạnh để quên đi mùi máu tanh, nhưng vị ngọt của chén trà này khiến tôi muốn dừng chân lại. Cậu biết không... ở bên cậu là khoảnh khắc hiếm hoi tôi có thể nhắm mắt ngủ mà không cần ôm chặt vũ khí trong tay.”',
    blessing: '✦ Ban Phước: Ảnh Hành Tuyệt Kỹ · Vận May Mịt Mùng'
  }
};

export const TeaSanctuaryGame: React.FC<TeaSanctuaryGameProps> = ({
  characters,
  profile,
  soundEnabled,
  onToggleSound,
  onEarnCoins,
  onBackToHub
}) => {
  const [step, setStep] = useState<'choose' | 'brew' | 'serve' | 'confession'>('choose');
  const [selectedTea, setSelectedTea] = useState<TeaType>(TEA_TYPES[0]);
  const [selectedTargetId, setSelectedTargetId] = useState<string>(
    characters.length > 0 ? characters[0].id : 'author-profile'
  );
  const [isBrewing, setIsBrewing] = useState<boolean>(false);
  const [hasServed, setHasServed] = useState<boolean>(false);

  const isAuthor = selectedTargetId === 'author-profile';
  const currentTarget = isAuthor 
    ? profile 
    : (characters.find(c => c.id === selectedTargetId) || characters[0] || profile);

  const charName = isAuthor ? 'Tác Giả (Mộng Tàn)' : currentTarget.name;

  // Handle Brewing Tea
  const handleStartBrew = () => {
    setStep('brew');
    setIsBrewing(true);
    playTeaPour(soundEnabled);

    setTimeout(() => {
      setIsBrewing(false);
      setStep('serve');
    }, 2400);
  };

  // Handle Serving & Revealing Secret Letter
  const handleServeTea = () => {
    playCardFlip(soundEnabled);
    setHasServed(true);
    setStep('confession');
    playSparkleChime(soundEnabled);
    // Award lucky coins
    onEarnCoins(35);
  };

  // Reset
  const handleReset = () => {
    setStep('choose');
    setHasServed(false);
  };

  // Get Confession
  const getConfession = () => {
    if (isAuthor) {
      return {
        title: 'Lời Nhắn Gửi Yêu Thương Từ Tác Giả Mộng Tàn',
        letter: '“Cảm ơn bạn đã ghé thăm hoa viên và pha cho Mộng Tàn một chén trà thơm lừng! Nhìn các bạn yêu thích các nhân vật và trải nghiệm thế giới này là niềm hạnh phúc lớn nhất của tui. Chúc bạn luôn tìm thấy những khoảnh khắc ngọt ngào và ấm áp nhất tại đây nhé! 🍵💖”',
        blessing: '✦ Ban Phước: Tác Giả Sủng Ái · Gacha May Mắn x2'
      };
    }
    const char = currentTarget as CharacterItem;
    const charId = char.id || '';
    const charName = char.name || 'Nhân vật';
    const charTags = Array.isArray(char.tags) ? char.tags.join(' ') : '';
    const gameProfile = char.gameProfile;

    // 1. Explicit AI / Creator generated Game Profile
    if (gameProfile && gameProfile.teaLetter) {
      return {
        title: gameProfile.teaLetterTitle || `Phong Thư Kín Của ${charName}`,
        letter: gameProfile.teaLetter,
        blessing: gameProfile.teaBlessing || '✦ Ban Phước: Tình Tri Kỷ · Hảo Cảm +50'
      };
    }

    // 2. Predefined classic characters
    if (CHARACTER_TEA_CONFESSIONS[charId]) {
      return CHARACTER_TEA_CONFESSIONS[charId];
    }

    // 3. Dynamic Archetype-Based Letters for Any Custom Character
    const isDark = charTags.includes('Ma') || charTags.includes('Hắc') || charTags.includes('Lãnh') || charTags.includes('Ác');
    const isHealer = charTags.includes('Y') || charTags.includes('Dưỡng') || charTags.includes('Dịu');
    const isSpirit = charTags.includes('Hồ') || charTags.includes('Tiên') || charTags.includes('Linh');

    if (isDark) {
      return {
        title: `Lời Nhắn Sau Màn Đêm Của ${charName}`,
        letter: `“Trà rất thanh, làm dịu đi sát khí ngút trời trong lòng ta. Thế gian vạn kẻ kính sợ ta, chỉ có ngươi dám đến gần dâng trà. Ngươi đã được ta che chở, không ai dám động tới một sợi tóc của ngươi.”`,
        blessing: '✦ Ban Phước: Hắc Ám Bảo Hộ · Sát Khí Tiêu Trừ'
      };
    }

    if (isHealer) {
      return {
        title: `Mảnh Giấy Thảo Mộc Của ${charName}`,
        letter: `“Nước trà ấm áp điều hòa khí huyết rất tốt. Thấy ngươi an nhiên ngồi đối ẩm, ta cảm thấy bao công sức tu tập và bào chế dược liệu đều vô cùng xứng đáng. Chúc ngươi luôn an vui mạnh khỏe.”`,
        blessing: '✦ Ban Phước: Bách Thảo Dưỡng Thần · Thân Tâm An Lạc'
      };
    }

    if (isSpirit) {
      return {
        title: `Cánh Thư Huyền Bí Của ${charName}`,
        letter: `“Hương trà quyện cùng trăng thanh khiến mộng cảnh như ngưng đọng. Uống cạn chén trà này, ta nguyện lưu lại một sợi chân linh bên ngươi, cùng ngươi dạo bước khắp nhân gian mộng ảo.”`,
        blessing: '✦ Ban Phước: Linh Khí Tương Tùy · Vạn Duyên Hanh Thông'
      };
    }

    return {
      title: `Phong Thư Tâm Tình Của ${charName}`,
      letter: `“Chén trà ấm của bạn làm tan đi bao mệt mỏi trong tôi. Giữa thế giới rộng lớn này, được cùng bạn chia sẻ một chén trà tĩnh lặng dưới trăng là điều quý giá vô ngần. Cảm ơn bạn rất nhiều.”`,
      blessing: '✦ Ban Phước: Hữu Duyên Tương Ngộ · Hảo Cảm Thâm Sâu'
    };
  };

  const confession = getConfession();

  return (
    <div className="relative w-full rounded-3xl bg-gradient-to-b from-[#081a14] via-[#040f0c] to-[#010605] border-2 border-emerald-600/50 shadow-[0_0_50px_rgba(16,185,129,0.3)] p-4 sm:p-8 overflow-hidden animate-in fade-in duration-300">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-emerald-900/40">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToHub}
            className="p-2.5 rounded-2xl bg-black/60 hover:bg-emerald-950/80 text-emerald-300 border border-emerald-800/50 transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Khu Vui Chơi</span>
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🍵</span>
              <h3 className="font-serif-dream text-xl sm:text-2xl font-bold text-emerald-100 text-glow">
                Trà Đạo Hoa Viên & Gieo Quẻ Tâm Sự
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-emerald-300/80 mt-0.5">
              Pha danh trà hảo hạng ✦ Dâng trà nhận bí mật tâm tình & tích lũy thêm Xu Hoa Viên (+35 Xu)
            </p>
          </div>
        </div>

        {/* Tools */}
        <div className="flex items-center gap-3">
          {onToggleSound && (
            <button
              onClick={onToggleSound}
              className="p-2.5 rounded-2xl bg-black/60 hover:bg-emerald-950/80 text-emerald-300 border border-emerald-800/50 transition-colors cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-5 h-5 text-amber-400" /> : <VolumeX className="w-5 h-5 text-red-500" />}
            </button>
          )}
        </div>
      </div>

      {/* Target Character Selector */}
      <div className="relative z-10 my-6 p-4 rounded-2xl bg-black/40 border border-emerald-900/50 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
            <span>🥀</span> Chọn Người Nhận Trà:
          </span>
          <span className="text-[11px] text-emerald-400/70 font-mono">
            Nhân vật đối ẩm dưới trăng
          </span>
        </div>

        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-emerald-900">
          {/* Option: Tác Giả */}
          <button
            onClick={() => setSelectedTargetId('author-profile')}
            className={`px-3.5 py-2 rounded-2xl border flex items-center gap-2.5 transition-all shrink-0 cursor-pointer ${
              selectedTargetId === 'author-profile'
                ? 'bg-emerald-950/90 border-emerald-400 text-emerald-100 shadow-[0_0_15px_rgba(16,185,129,0.5)] scale-105'
                : 'bg-black/40 border-emerald-900/50 text-emerald-400 hover:bg-emerald-950/40'
            }`}
          >
            <img
              src={profile.avatarUrl || 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=200'}
              alt="Mộng Tàn"
              className="w-7 h-7 rounded-full object-cover border border-emerald-400"
            />
            <div className="text-left">
              <p className="text-xs font-bold">Tác Giả (Mộng Tàn)</p>
              <p className="text-[9px] text-emerald-400 font-mono">🍵 Trà & Tâm Sự</p>
            </div>
          </button>

          {/* Real Characters */}
          {characters.map((char) => {
            const isSelected = selectedTargetId === char.id;
            return (
              <button
                key={char.id}
                onClick={() => setSelectedTargetId(char.id)}
                className={`px-3.5 py-2 rounded-2xl border flex items-center gap-2.5 transition-all shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-950/90 border-emerald-400 text-emerald-100 shadow-[0_0_15px_rgba(16,185,129,0.5)] scale-105'
                    : 'bg-black/40 border-emerald-900/50 text-emerald-400 hover:bg-emerald-950/40'
                }`}
              >
                <img
                  src={char.image}
                  alt={char.name}
                  className="w-7 h-7 rounded-full object-cover border border-emerald-500/60"
                />
                <div className="text-left">
                  <p className="text-xs font-bold truncate max-w-[130px]">{char.name}</p>
                  <p className="text-[9px] text-emerald-400 font-mono">{char.category}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* STEP 1: Choose Tea Leaves */}
      {step === 'choose' && (
        <div className="relative z-10 space-y-6">
          <div className="text-center max-w-xl mx-auto">
            <span className="px-3 py-1 rounded-full bg-emerald-950 border border-emerald-600/60 text-xs font-mono text-emerald-300">
              BƯỚC 1: LỰA CHỌN DANH TRÀ THƯỢNG HẠNG
            </span>
            <h4 className="font-serif-dream text-xl sm:text-2xl font-bold text-emerald-100 mt-2">
              Hôm nay bạn muốn pha loại trà nào cho {charName}?
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TEA_TYPES.map((tea) => {
              const isSelected = selectedTea.id === tea.id;
              return (
                <div
                  key={tea.id}
                  onClick={() => setSelectedTea(tea)}
                  className={`p-5 rounded-3xl border-2 transition-all cursor-pointer bg-gradient-to-br ${tea.color} ${
                    isSelected
                      ? 'ring-2 ring-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.5)] scale-[1.02]'
                      : 'opacity-80 hover:opacity-100 hover:scale-[1.01]'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-3xl p-2 rounded-2xl bg-black/40 border border-emerald-500/30">
                      {tea.icon}
                    </span>
                    <div>
                      <h5 className="font-serif-dream text-lg font-bold text-white flex items-center gap-1.5">
                        <span>{tea.name}</span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-emerald-400 inline" />}
                      </h5>
                      <span className="text-xs text-emerald-300/80 font-mono">{tea.aroma}</span>
                    </div>
                  </div>
                  <p className="text-xs text-emerald-100/80 leading-relaxed mb-3">
                    {tea.desc}
                  </p>
                  <div className="flex items-center justify-between text-[11px] font-mono text-emerald-300/90 pt-2 border-t border-emerald-500/20">
                    <span>Nhiệt độ ủ: {tea.idealTemp}</span>
                    <span className="text-amber-300">Ấm Tử Sa Cổ Truyền</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center pt-4">
            <button
              onClick={handleStartBrew}
              className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-500 text-white font-serif-dream text-base font-bold shadow-[0_0_30px_rgba(16,185,129,0.6)] flex items-center gap-2.5 mx-auto transition-all cursor-pointer"
            >
              <Coffee className="w-5 h-5" />
              <span>Tiến Hành Hãm Trà & Ủ Hương 🍵</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Brewing Animation */}
      {step === 'brew' && (
        <div className="relative z-10 py-12 text-center space-y-6">
          <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-emerald-500/20 animate-ping" />
            <div className="relative z-10 w-28 h-28 rounded-full bg-gradient-to-br from-emerald-900 to-teal-950 border-2 border-emerald-400 flex items-center justify-center text-5xl shadow-[0_0_30px_rgba(16,185,129,0.6)] animate-pulse">
              <span>{selectedTea.icon}</span>
            </div>
            {/* Steam animation */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-2xl animate-bounce">
              ♨️
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-serif-dream text-2xl font-bold text-emerald-200 text-glow">
              Đang Hãm {selectedTea.name}...
            </h4>
            <p className="text-xs sm:text-sm text-emerald-300/80 font-mono animate-pulse">
              ✦ Chắt lọc tinh hoa trà lá · Giữ trọn hương hoa nhã nhặn ✦
            </p>
          </div>
        </div>
      )}

      {/* STEP 3: Serve Tea */}
      {step === 'serve' && (
        <div className="relative z-10 space-y-6 text-center max-w-xl mx-auto">
          <div className="p-6 rounded-3xl bg-black/60 border-2 border-emerald-500/60 shadow-xl space-y-4">
            <div className="text-6xl">🍵✨</div>
            <h4 className="font-serif-dream text-2xl font-bold text-emerald-100">
              Trà {selectedTea.name} Đã Sẵn Sàng!
            </h4>
            <p className="text-xs sm:text-sm text-emerald-200/90 leading-relaxed italic">
              Nước trà trong vắt, bốc khói nghi ngút thơm lừng. Hãy dâng chén trà này lên cho <strong className="text-amber-300">{charName}</strong> để lắng nghe tiếng lòng của họ.
            </p>
          </div>

          <button
            onClick={handleServeTea}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-serif-dream text-base font-bold shadow-[0_0_30px_rgba(16,185,129,0.6)] flex items-center gap-2.5 mx-auto transition-all cursor-pointer"
          >
            <Sparkles className="w-5 h-5" />
            <span>Dâng Trà & Mở Khóa Bí Mật Tâm Sự 📜</span>
          </button>
        </div>
      )}

      {/* STEP 4: Confession & Secret Letter Revealed */}
      {step === 'confession' && (
        <div className="relative z-10 space-y-6 max-w-2xl mx-auto animate-in zoom-in-95 duration-300">
          {/* Scroll Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#1c2c24] via-[#0d1c16] to-[#06100c] border-2 border-emerald-400/80 shadow-[0_0_40px_rgba(16,185,129,0.5)] space-y-5">
            
            {/* Top Badge */}
            <div className="flex items-center justify-between border-b border-emerald-700/50 pb-4">
              <div className="flex items-center gap-2">
                <Scroll className="w-5 h-5 text-amber-400" />
                <span className="font-serif-dream text-base sm:text-lg font-bold text-emerald-100">
                  {confession.title}
                </span>
              </div>
              <span className="text-xs font-mono text-amber-300 bg-amber-950/80 border border-amber-500/60 px-3 py-1 rounded-full flex items-center gap-1">
                <Gift className="w-3.5 h-3.5" /> +35 Xu Hoa Viên
              </span>
            </div>

            {/* Avatar & Persona */}
            <div className="flex items-center gap-4">
              <img
                src={isAuthor 
                  ? (profile.avatarUrl || 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=200')
                  : (currentTarget as CharacterItem).image}
                alt={charName}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-400 shadow-md shrink-0"
              />
              <div>
                <h5 className="font-serif-dream text-lg font-bold text-emerald-100">{charName}</h5>
                <p className="text-xs text-emerald-300/80 font-mono">
                  {isAuthor ? 'Tác Giả Mộng Tàn' : (currentTarget as CharacterItem).category}
                </p>
                <div className="flex items-center gap-1 text-xs text-rose-400 font-bold mt-1">
                  <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                  <span>Hảo Cảm +40 ✦ Tâm Trạng Vui Vẻ</span>
                </div>
              </div>
            </div>

            {/* Letter Content */}
            <div className="p-5 rounded-2xl bg-black/60 border border-emerald-600/40 text-emerald-100/95 font-serif-dream text-sm sm:text-base leading-relaxed italic shadow-inner">
              {confession.letter}
            </div>

            {/* Blessing footer */}
            <div className="p-3 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-xs text-amber-300 font-mono text-center">
              {confession.blessing}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={handleReset}
              className="px-6 py-2.5 rounded-2xl bg-emerald-950/90 hover:bg-emerald-900 text-emerald-100 text-xs sm:text-sm font-bold border border-emerald-600/60 flex items-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Pha Bình Trà Mới 🍵</span>
            </button>

            <button
              onClick={onBackToHub}
              className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs sm:text-sm font-bold shadow-[0_0_20px_rgba(16,185,129,0.5)] transition-all cursor-pointer"
            >
              <span>Về Khu Vui Chơi (Arcade Hub) 🏰</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
