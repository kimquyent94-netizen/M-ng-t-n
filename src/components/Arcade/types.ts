import { CharacterItem, ProfileData } from '../../types';

export type GameId = 
  | 'goose-hunt' 
  | 'tea-sanctuary' 
  | 'butterfly-archery' 
  | 'character-trivia' 
  | 'destiny-cards';

export interface ArcadeGameInfo {
  id: GameId;
  title: string;
  subtitle: string;
  icon: string;
  cost: number; // Coins needed to unlock (0 = free default)
  badge: string;
  description: string;
  features: string[];
  bannerGradient: string;
  themeColor: string;
}

export const ARCADE_GAMES_CATALOG: ArcadeGameInfo[] = [
  {
    id: 'goose-hunt',
    title: 'Mộng Tàn Ngỗng Quán',
    subtitle: 'Săn Ngỗng Hoa Viên & Ngự Trù Nấu Bếp',
    icon: '🪿',
    cost: 0,
    badge: 'Miễn Phí Mặc Định · Cỗ Máy Kiếm Xu',
    description: 'Săn đuổi đàn ngỗng muôn sắc trong vườn đêm, vào bếp nêm nếm 12 loại gia vị và dâng ngự thiện cho các nhân vật để kiếm hàng trăm Xu!',
    features: [
      'Săn 7 loài ngỗng độc lạ trong hoa viên',
      '4 loại nồi niêu & 12 gia vị cổ truyền',
      'Dâng món nhận lời bình phẩm & nhận +100 Xu'
    ],
    bannerGradient: 'from-red-950 via-rose-950 to-black',
    themeColor: 'rose'
  },
  {
    id: 'tea-sanctuary',
    title: 'Trà Đạo & Gieo Quẻ Tâm Sự',
    subtitle: 'Pha Danh Trà & Khám Phá Bí Mật Nhân Vật',
    icon: '🍵',
    cost: 100,
    badge: 'Mở Khóa: 100 Xu · Tăng Hảo Cảm',
    description: 'Tự tay ủ danh trà hảo hạng trong ấm tử sa, dâng trà cho nhân vật để nhận những phong thư tâm tình và quẻ xăm định mệnh chưa từng tiết lộ.',
    features: [
      '4 loại danh trà thượng phẩm & ấm tử sa',
      'Đọc thư tay & lời thì thầm độc quyền từ nhân vật',
      'Gieo quẻ may mắn nhận thêm Xu & Điểm Hảo Cảm'
    ],
    bannerGradient: 'from-emerald-950 via-teal-950 to-black',
    themeColor: 'emerald'
  },
  {
    id: 'butterfly-archery',
    title: 'Xạ Tiễn & Bắt Bướm Mộng Điệp',
    subtitle: 'Xạ Kích Hoa Viên Trong 30 Giây',
    icon: '🏹',
    cost: 250,
    badge: 'Mở Khóa: 250 Xu · Nhanh Tay Lẹ Mắt',
    description: 'Giương cung ngắm bắn những cánh bướm mộng điệp lấp lánh, ngọc bội và hồng bao may mắn trôi nổi trong màn đêm trăng hoa viên.',
    features: [
      'Lối chơi thử thách 30 giây kịch tính',
      'Bắn bướm dạ quang & rương báu trôi nổi',
      'Đổi điểm thành Xu hoa viên & Danh hiệu Xạ Thủ'
    ],
    bannerGradient: 'from-amber-950 via-orange-950 to-black',
    themeColor: 'amber'
  },
  {
    id: 'character-trivia',
    title: 'Khảo Thí Thời Không & Đố Vui',
    subtitle: 'Hỏi Đáp Cốt Truyện & Bí Ẩn Nhân Vật',
    icon: '📜',
    cost: 400,
    badge: 'Mở Khóa: 400 Xu · Trí Tuệ Hoa Viên',
    description: 'Vượt qua chuỗi câu đố về thân thế các nhân vật và thế giới Open World để chứng minh sự thấu hiểu và nhận phần thưởng cực lớn.',
    features: [
      'Hỏi đáp tính cách, sở thích và bí mật các char',
      'Bộ câu hỏi sinh động kèm giải thích chi tiết',
      'Thưởng ngay +150 Xu & Chứng nhận Trạng Nguyên'
    ],
    bannerGradient: 'from-purple-950 via-indigo-950 to-black',
    themeColor: 'purple'
  },
  {
    id: 'destiny-cards',
    title: 'Thẻ Bài Vận Mệnh & Quẻ Duyên',
    subtitle: 'Rút Bài Chiêm Tinh & Quẻ Duyên Hàng Ngày',
    icon: '🎴',
    cost: 500,
    badge: 'Mở Khóa: 500 Xu · Huyền Bí',
    description: 'Rút 3 lá bài cổ thuật hoa viên để soi sáng vận mệnh tình duyên, tài lộc và nhận lời chúc phúc thiêng liêng từ nhân vật đồng hành.',
    features: [
      'Hệ thống 12 lá bài vận mệnh cổ phong',
      'Giải mã nhân duyên với nhân vật yêu thích',
      'Thần hộ mệnh ban phước may mắn & Xu ngẫu nhiên'
    ],
    bannerGradient: 'from-pink-950 via-fuchsia-950 to-black',
    themeColor: 'fuchsia'
  }
];
