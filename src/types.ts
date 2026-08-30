export type CategoryType = 'BL' | 'GL' | 'BG' | 'OW' | 'Khác';

export interface CharacterGameProfile {
  preferredRecipeId?: string; // e.g. 'roast-honey-goose', 'hotpot-pepper-goose', etc.
  preferredRecipeName?: string;
  requestDialog?: string; // Dialogue requesting food
  successFeedback?: string; // Dialogue on delicious dish
  failFeedback?: string; // Dialogue on burnt or wrong dish
  teaLetterTitle?: string; // Secret scroll title for Tea Sanctuary
  teaLetter?: string; // Emotional letter for tea
  teaBlessing?: string; // Blessing tag
  triviaQuestion?: string; // Custom trivia question
  triviaOptions?: string[]; // 4 options
  triviaCorrectIndex?: number; // 0-3
  triviaExplanation?: string;
  destinyFortune?: string; // Fortune reading
  destinyPoem?: string; // 2-line poetry
}

export interface CharacterItem {
  id: string;
  name: string;
  category: CategoryType;
  tags: string[];
  image: string;
  linkGgai?: string; // Link GGAI / Janitor / Chub / C.AI
  linkWeb?: string; // Link Web / Bot
  linkOther?: string;
  tagline: string;
  description: string; // Detailed lore, personality, greeting
  greetingSnippet?: string;
  likes: number;
  createdAt: string;
  featuredInParade: boolean;
  paradeBadge?: string;
  gameProfile?: CharacterGameProfile;
}

export interface OpenWorldItem {
  id: string;
  name: string;
  genre: string;
  tags: string[];
  image: string;
  premise: string;
  factions?: string;
  lore: string;
  linkGgai?: string;
  linkWeb?: string;
  linkOther?: string; // Link Mã Code / Tavern Card / Google Drive / JSON / Khác
  likes: number;
  createdAt: string;
  featuredInParade: boolean;
}

export interface FeedbackItem {
  id: string;
  userName: string;
  targetName: string; // Tên thế giới / char
  avatarIcon: string; // e.g. 🦊, 🌸, 🦆, 🌙, 🍷, 🪶, 🗡️
  content: string;
  rating: number; // 1-5
  likes: number;
  createdAt: string;
  userLink?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  content: string;
  image: string;
  category: string;
  likes: number;
  createdAt: string;
}

export type ProjectStatus = 'Lên ý tưởng' | 'Viết lore & kịch bản' | 'Prompt & Bot test' | 'Sắp debut' | 'Đã hoàn thiện';

export interface ProjectItem {
  id: string;
  title: string;
  targetType: 'Char' | 'OW' | 'Sự kiện' | 'Ngoại truyện';
  targetName: string;
  progress: number; // 0 - 100
  status: ProjectStatus;
  description: string;
  image?: string;
  expectedDate: string;
}

export interface CommissionPackage {
  id: string;
  title: string;
  price: string;
  tag: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export interface CommissionConfig {
  qrImage: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  orderUrl: string; // Link đặt cơm
  feedbackMainUrl: string; // Link feedback tổng
  packages: CommissionPackage[];
  workflowNotes?: string; // Quy trình hoặc lưu ý nhận commission
  introText?: string; // Mô tả ngắn giới thiệu commission
  socials: {
    discord: string;
    discordQuote: string;
    facebook: string;
    facebookGroup: string;
    carrd: string;
    webQuote: string;
  };
}

export interface ProfileData {
  name: string;
  altName: string;
  chineseTitle: string;
  birthday: string;
  debutDate: string;
  pronouns: string;
  roles: string[];
  specialties: string[];
  hobbies: string[];
  debutReason: string;
  frenchQuote: string;
  philosophies: string[];
  copyrightNote: string;
  discordTag: string;
  avatarUrl: string;
  authorLikes?: number;
  facebook?: string;
  facebookGroup?: string;
  carrd?: string;
}

export type RealmType = 'earth' | 'otherworld';

export interface PassportWaypoint {
  id: string;
  name: string; // Tên địa danh (ví dụ: Tokyo, Nhật Bản / Vực Thẳm Tinh Tú)
  realm: RealmType; // Trái Đất hoặc Dị Giới
  x: number; // Tọa độ X trên bản đồ (0 - 100%)
  y: number; // Tọa độ Y trên bản đồ (0 - 100%)
  dateOrEra?: string; // Thời gian / Niên đại (e.g. Mùa đông 1892, Kỷ nguyên Huyết Nguyệt)
  description?: string; // Kỷ niệm / Dấu ấn nơi này
  loveQuote?: string; // Câu nói tình yêu
  stampIcon?: string; // Icon mộc dấu
  stampScale?: number; // 0.6 - 2.0
  stampColor?: string; // Mã màu con dấu
  stampRotation?: number; // -35 đến 35 độ
}

export interface PassportStamp {
  id: string;
  waypointId?: string;
  title: string;
  locationName: string;
  loveQuote: string;
  icon: string; // cherry, moon, butterfly, dragon, feather, rose, compass, royal, star, sword, hourglass, envelope, heart, flame, lotus, skull
  x: number; // Tọa độ X trên trang passport (5 - 85%)
  y: number; // Tọa độ Y trên trang passport (5 - 85%)
  scale: number; // 0.6 - 1.8
  rotation: number; // -30 đến 30 độ
  color: string;
  page: number; // 1, 2, 3
  date?: string;
}

export interface PassportComment {
  id: string;
  characterId: string;
  userName: string;
  avatarIcon: string;
  content: string;
  createdAt: string;
  likes: number;
}

export interface CharacterPassport {
  characterId: string;
  passportNumber: string;
  issueRealm?: string;
  species?: string;
  customTitle?: string;
  customQuote?: string;
  issueDate?: string;
  borderTheme?: 'crimson-gold' | 'twilight-jade' | 'obsidian-purple' | 'moonlight-silver' | 'imperial-amber' | 'rose-quartz' | 'midnight-obsidian' | string;
  borderColor?: string;
  waypoints: PassportWaypoint[];
  stamps?: PassportStamp[];
  comments?: PassportComment[];
}

export interface AppData {
  profile: ProfileData;
  characters: CharacterItem[];
  openWorlds: OpenWorldItem[];
  feedbacks: FeedbackItem[];
  gallery: GalleryItem[];
  projects: ProjectItem[];
  commission: CommissionConfig;
  passports?: Record<string, CharacterPassport>;
}

