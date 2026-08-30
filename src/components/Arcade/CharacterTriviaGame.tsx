import React, { useState, useMemo } from 'react';
import { 
  Trophy, 
  Sparkles, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  ArrowLeft, 
  HelpCircle,
  CheckCircle2,
  XCircle,
  Award,
  BookOpen
} from 'lucide-react';
import { CharacterItem } from '../../types';
import { playSparkleChime, playTastingSuccess, playTastingFail } from '../../utils/audio';

interface CharacterTriviaGameProps {
  characters?: CharacterItem[];
  soundEnabled: boolean;
  onToggleSound?: () => void;
  onEarnCoins: (amount: number) => void;
  onBackToHub: () => void;
}

interface TriviaQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const BASE_TRIVIA_QUESTIONS: TriviaQuestion[] = [
  {
    id: 1,
    question: 'Ma Tôn Dạ Quân Vô Ngân thống trị cảnh giới nào trong truyền thuyết?',
    options: [
      'Bồng Lai Tiên Đảo',
      'Cửu U Huyết Ngục & Ma Vực Vô Tận',
      'Thần Điện Ánh Sáng',
      'Vân Mộng Trạch'
    ],
    correctIndex: 1,
    explanation: 'Dạ Quân Vô Ngân là Ma Tôn đứng đầu Cửu U Huyết Ngục, mang khí chất bá đạo và hàn khí lạnh giá.'
  },
  {
    id: 2,
    question: 'Kiếm sĩ Sylvia luôn mang theo lời hứa bảo vệ điều gì?',
    options: [
      'Kho báu hoàng gia',
      'Chỉ bảo vệ bản thân mình',
      'Bảo vệ người đồng hành trước mọi phong ba bão táp',
      'Ngai vàng phương Bắc'
    ],
    correctIndex: 2,
    explanation: 'Sylvia là nữ kiếm sĩ trung nghĩa, coi trọng lời thề bảo hộ người đồng hành bằng cả sinh mệnh.'
  },
  {
    id: 3,
    question: 'Y Sĩ Thẩm Viêm Chi thường khuyên bạn điều gì sau khi săn ngỗng mệt nhọc?',
    options: [
      'Đi chạy bộ 10 vòng quanh hoa viên',
      'Uống trà thanh tâm, hầm ngỗng tứ quý để điều hòa khí huyết',
      'Thức trắng đêm luyện công',
      'Nhịn ăn 3 ngày'
    ],
    correctIndex: 1,
    explanation: 'Thẩm Viêm Chi nổi tiếng với tài y thuật dưỡng sinh, luôn quan tâm đến kinh mạch và sức khỏe của bạn.'
  },
  {
    id: 4,
    question: 'Món ăn yêu thích của Tác Giả Mộng Tàn khi thức đêm viết kịch bản là gì?',
    options: [
      'Rau luộc chấm muối ớt',
      'Bánh mì khô',
      'Ngỗng quay giòn rụm & một ly matcha latte mát lạnh',
      'Mì tôm không gia vị'
    ],
    correctIndex: 2,
    explanation: 'Tác giả Mộng Tàn cực kỳ mê thịt đậm vị giòn rụm kèm ly matcha latte thơm béo nạp năng lượng viết truyện!'
  },
  {
    id: 5,
    question: 'Trong Mộng Tàn Ngỗng Quán, gia vị nào bị cấm khi nấu Lẩu Ngỗng Tiêu Đen?',
    options: [
      'Tiêu đen',
      'Ớt cay',
      'Lá sen tươi (vì làm mất độ nồng ấm của lẩu)',
      'Tỏi phi'
    ],
    correctIndex: 2,
    explanation: 'Lá sen tươi mang tính thanh đạm mát dịu, kỵ với độ cay nồng rực lửa của Lẩu Ngỗng Tiêu Đen.'
  }
];

export const CharacterTriviaGame: React.FC<CharacterTriviaGameProps> = ({
  characters = [],
  soundEnabled,
  onToggleSound,
  onEarnCoins,
  onBackToHub
}) => {
  // Dynamically assemble question pool from default questions + all available characters
  const questions: TriviaQuestion[] = useMemo(() => {
    const customQuestions: TriviaQuestion[] = [];
    
    characters.forEach((char, idx) => {
      if (char.gameProfile?.triviaQuestion && char.gameProfile?.triviaOptions && char.gameProfile.triviaOptions.length >= 2) {
        customQuestions.push({
          id: 100 + idx,
          question: char.gameProfile.triviaQuestion,
          options: char.gameProfile.triviaOptions,
          correctIndex: char.gameProfile.triviaCorrectIndex ?? 0,
          explanation: char.gameProfile.triviaExplanation || `Đáp án chính xác liên quan mật thiết đến lore của ${char.name}.`
        });
      } else if (char.id !== 'char-1' && char.id !== 'char-2' && char.id !== 'char-3' && char.id !== 'char-4') {
        // Custom character synthesized question
        customQuestions.push({
          id: 200 + idx,
          question: `Nhân vật “${char.name}” thuộc thể loại nào trong danh sách nhân vật Mộng Tàn?`,
          options: [
            `Thể loại ${char.category} (Khẩu hiệu: ${char.tagline.slice(0, 30)}...)`,
            'Nhân vật truyền thuyết ngoài lề',
            'Boss ngỗng ẩn trong vườn',
            'NPC bán trà dạo'
          ],
          correctIndex: 0,
          explanation: `${char.name} là nhân vật thuộc phân loại ${char.category} được tạo riêng trong hoa viên Mộng Tàn!`
        });
      }
    });

    return [...BASE_TRIVIA_QUESTIONS, ...customQuestions];
  }, [characters]);

  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const currentQ = questions[currentIdx] || questions[0];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOpt(index);
    setIsAnswered(true);

    if (index === currentQ.correctIndex) {
      setScore(prev => prev + 1);
      playTastingSuccess(soundEnabled);
    } else {
      playTastingFail(soundEnabled);
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
      // Give rewards
      const earned = (score + 1) * 35;
      onEarnCoins(earned);
      playSparkleChime(soundEnabled);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <div className="relative w-full rounded-3xl bg-gradient-to-b from-[#19062b] via-[#0d0317] to-[#040108] border-2 border-purple-600/50 shadow-[0_0_50px_rgba(168,85,247,0.3)] p-4 sm:p-8 overflow-hidden animate-in fade-in duration-300">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-purple-900/40">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToHub}
            className="p-2.5 rounded-2xl bg-black/60 hover:bg-purple-950/80 text-purple-300 border border-purple-800/50 transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Khu Vui Chơi</span>
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">📜</span>
              <h3 className="font-serif-dream text-xl sm:text-2xl font-bold text-purple-100 text-glow">
                Khảo Thí Thời Không & Đố Vui Hoa Viên
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-purple-300/80 mt-0.5">
              5 Câu hỏi thử thách tri thức về các nhân vật ✦ Thưởng lớn Xu Hoa Viên (+180 Xu)
            </p>
          </div>
        </div>

        {/* Tools */}
        <div className="flex items-center gap-3">
          {onToggleSound && (
            <button
              onClick={onToggleSound}
              className="p-2.5 rounded-2xl bg-black/60 hover:bg-purple-950/80 text-purple-300 border border-purple-800/50 transition-colors cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-5 h-5 text-amber-400" /> : <VolumeX className="w-5 h-5 text-red-500" />}
            </button>
          )}
        </div>
      </div>

      {/* QUESTION IN PROGRESS */}
      {!isFinished ? (
        <div className="relative z-10 my-6 max-w-2xl mx-auto space-y-6">
          {/* Progress Bar */}
          <div className="flex items-center justify-between text-xs font-mono text-purple-300">
            <span>CÂU HỎI {currentIdx + 1} / {questions.length}</span>
            <span>ĐIỂM: <strong className="text-amber-300">{score} Đúng</strong></span>
          </div>

          <div className="w-full h-2 bg-purple-950 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
              style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
            />
          </div>

          {/* Question Box */}
          <div className="p-6 rounded-3xl bg-black/60 border-2 border-purple-500/60 shadow-xl space-y-3 text-center sm:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-400/60 text-xs font-mono text-purple-300">
              <HelpCircle className="w-3.5 h-3.5" /> Khảo Thí Hoa Viên
            </span>
            <h4 className="font-serif-dream text-xl sm:text-2xl font-bold text-white leading-snug">
              {currentQ.question}
            </h4>
          </div>

          {/* Options Grid */}
          <div className="space-y-3">
            {currentQ.options.map((option, idx) => {
              const isSelected = selectedOpt === idx;
              const isCorrect = idx === currentQ.correctIndex;
              let btnStyle = 'bg-black/50 border-purple-900/60 text-purple-200 hover:bg-purple-950/60';

              if (isAnswered) {
                if (isCorrect) {
                  btnStyle = 'bg-emerald-950 border-emerald-400 text-emerald-100 shadow-[0_0_15px_rgba(16,185,129,0.4)]';
                } else if (isSelected && !isCorrect) {
                  btnStyle = 'bg-red-950 border-red-500 text-red-100';
                } else {
                  btnStyle = 'bg-black/30 border-purple-950 text-purple-400/50 opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full p-4 rounded-2xl border-2 text-left font-serif-dream text-sm sm:text-base flex items-center justify-between transition-all cursor-pointer ${btnStyle}`}
                >
                  <span>{option}</span>
                  {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                  {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-400 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Explanation Box */}
          {isAnswered && (
            <div className="p-4 rounded-2xl bg-purple-950/80 border border-purple-500/50 text-xs sm:text-sm text-purple-100 leading-relaxed animate-in fade-in">
              <span className="font-bold text-amber-300 block mb-1">💡 Giải thích chi tiết:</span>
              <p className="italic">{currentQ.explanation}</p>
            </div>
          )}

          {/* Next Button */}
          {isAnswered && (
            <div className="text-center pt-2">
              <button
                onClick={handleNext}
                className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-serif-dream text-base font-bold shadow-[0_0_25px_rgba(168,85,247,0.6)] inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <span>{currentIdx < questions.length - 1 ? 'Câu Tiếp Theo ➔' : 'Xem Kết Quả & Nhận Xu 🏆'}</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        /* FINISHED CERTIFICATION SCREEN */
        <div className="relative z-10 py-8 max-w-lg mx-auto text-center space-y-6 animate-in zoom-in-95 duration-300">
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#2b0e42] via-[#140421] to-[#08010e] border-2 border-purple-400/80 shadow-[0_0_40px_rgba(168,85,247,0.5)] space-y-4">
            <span className="text-6xl block">🎓📜✨</span>

            <h4 className="font-serif-dream text-2xl sm:text-3xl font-bold text-purple-100">
              Khảo Thí Hoàn Tất!
            </h4>

            <div className="py-3 border-y border-purple-800/40 space-y-1">
              <p className="text-sm text-purple-300 font-mono">
                Số câu trả lời đúng: <strong className="text-amber-300 text-lg">{score} / {questions.length}</strong>
              </p>
              <p className="text-sm text-amber-300 font-mono">
                Phần Thưởng: <strong className="text-yellow-400 text-xl">+{(score + 1) * 30} Xu Hoa Viên</strong> 🪙
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-purple-950/90 border border-purple-500/60 text-xs font-mono text-purple-200">
              <Award className="w-4 h-4 text-amber-400 inline mr-1.5" />
              <span>Chứng Nhận: {score >= 4 ? 'Trạng Nguyên Mộng Tàn 📜' : score >= 2 ? 'Cử Nhân Hoa Viên 🌸' : 'Đồng Sinh Khởi Nghiệp ✨'}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={handleRestart}
              className="px-6 py-2.5 rounded-2xl bg-purple-950/90 hover:bg-purple-900 text-purple-100 text-xs sm:text-sm font-bold border border-purple-600/60 flex items-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Làm Lại Đề Thi 📜</span>
            </button>

            <button
              onClick={onBackToHub}
              className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-xs sm:text-sm font-bold shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-all cursor-pointer"
            >
              <span>Về Khu Vui Chơi 🏰</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
