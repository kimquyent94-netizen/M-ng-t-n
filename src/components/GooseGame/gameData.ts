import { SpiceItem, DishRecipe, CookwareType, HeatLevel, SpiceId, GooseColor } from './types';
import { CharacterItem, ProfileData } from '../../types';

export const GOOSE_COLORS_CONFIG: Record<GooseColor, { name: string; bg: string; border: string; glow: string; text: string; rarity: string }> = {
  white: {
    name: 'Ngỗng Bạch Tuyết',
    bg: 'from-slate-100 to-slate-200',
    border: 'border-slate-300',
    glow: 'rgba(255,255,255,0.4)',
    text: 'text-slate-900',
    rarity: 'Phổ Biến'
  },
  gold: {
    name: 'Ngỗng Hoàng Kim',
    bg: 'from-amber-300 to-yellow-500',
    border: 'border-amber-400',
    glow: 'rgba(245,158,11,0.6)',
    text: 'text-amber-950',
    rarity: 'Hiếm ✦'
  },
  red: {
    name: 'Ngỗng Hồng Điều Mộng Tàn',
    bg: 'from-rose-600 to-red-800',
    border: 'border-red-500',
    glow: 'rgba(225,29,72,0.6)',
    text: 'text-white',
    rarity: 'Độc Bản 🥀'
  },
  dark: {
    name: 'Ngỗng Hắc Dạ',
    bg: 'from-zinc-800 to-black',
    border: 'border-zinc-700',
    glow: 'rgba(39,39,42,0.7)',
    text: 'text-zinc-100',
    rarity: 'Lén Lút 🖤'
  },
  jade: {
    name: 'Ngỗng Lục Ngọc',
    bg: 'from-emerald-400 to-teal-700',
    border: 'border-emerald-400',
    glow: 'rgba(16,185,129,0.5)',
    text: 'text-emerald-950',
    rarity: 'Thanh Nhã 🍃'
  },
  rainbow: {
    name: 'Ngỗng Ngũ Sắc Thần Kỳ',
    bg: 'from-pink-400 via-purple-400 to-indigo-500',
    border: 'border-pink-300',
    glow: 'rgba(236,72,153,0.6)',
    text: 'text-white',
    rarity: 'Huyền Thoại 🌈'
  },
  pink: {
    name: 'Ngỗng Hồng Đào',
    bg: 'from-pink-300 to-rose-400',
    border: 'border-rose-300',
    glow: 'rgba(251,113,133,0.5)',
    text: 'text-rose-950',
    rarity: 'Dễ Thương 🌸'
  }
};

export const SPICES_LIST: SpiceItem[] = [
  { id: 'salt', name: 'Muối Biển', icon: '🧂', desc: 'Đậm đà vị mặn tự nhiên, tôn lên độ ngọt thịt ngỗng', color: 'border-slate-400 text-slate-200' },
  { id: 'sugar', name: 'Đường Phèn', icon: '🍬', desc: 'Vị ngọt thanh dịu, làm dịu vị cay và tăng độ bóng da', color: 'border-amber-300 text-amber-200' },
  { id: 'pepper', name: 'Tiêu Đen Xay', icon: '🖤', desc: 'Thơm cay nồng ấm, át mùi tanh và kích thích vị giác', color: 'border-zinc-500 text-zinc-300' },
  { id: 'chili', name: 'Ớt Đỏ Cay', icon: '🌶️', desc: 'Cay rực bùng nổ, tạo màu đỏ rực rỡ và độ ấm nóng', color: 'border-red-500 text-red-300' },
  { id: 'garlic', name: 'Hành Tỏi Phi', icon: '🧄', desc: 'Dậy mùi thơm nức mũi, linh hồn của các món xào & lẩu', color: 'border-yellow-600 text-yellow-200' },
  { id: 'honey', name: 'Mật Ong Rừng', icon: '🍯', desc: 'Tạo lớp da giòn bóng màu cánh gián, ngọt ngào quyến rũ', color: 'border-amber-500 text-amber-300' },
  { id: 'wine', name: 'Rượu Thảo Mộc', icon: '🍶', desc: 'Khử tanh tuyệt đối, dậy hương men nồng cổ phong', color: 'border-rose-400 text-rose-200' },
  { id: 'ginger', name: 'Gừng Tươi', icon: '🫚', desc: 'Ấm bụng, trừ hàn, tạo hậu vị cay nhẹ thanh tao', color: 'border-amber-600 text-amber-100' },
  { id: 'fivespice', name: 'Ngũ Vị Hương', icon: '🌿', desc: 'Hồi quế đinh hương cổ truyền, chuẩn vị quay nướng', color: 'border-emerald-500 text-emerald-300' },
  { id: 'soysauce', name: 'Nước Tương Cổ', icon: '🥢', desc: 'Lên men truyền thống, tạo màu nâu óng và vị umami', color: 'border-orange-800 text-orange-300' },
  { id: 'lotus', name: 'Lá Sen Tươi', icon: '🪷', desc: 'Hương thơm đạm nhã thanh khiết, ướp vào món hấp', color: 'border-teal-400 text-teal-200' },
  { id: 'herbs', name: 'Thảo Dược Tứ Quý', icon: '🎋', desc: 'Kỷ tử, đương quy, đại táo bổ khí huyết dưỡng sinh', color: 'border-lime-500 text-lime-200' },
];

export const COOKWARE_CONFIG: Record<CookwareType, { name: string; icon: string; desc: string }> = {
  oven: { name: 'Lò Nướng Than Hồng', icon: '🍖', desc: 'Quay chín giòn da, tẩm mật thơm phức' },
  claypot: { name: 'Nồi Đất Hầm Lâu', icon: '🍲', desc: 'Giữ nhiệt sâu, hầm nhừ thảo mộc và lẩu đậm đà' },
  wok: { name: 'Chảo Gang Xào Lửa', icon: '🥘', desc: 'Đảo lửa lớn, xào lăn sả ớt giòn thơm' },
  steamer: { name: 'Xửng Hấp Trúc', icon: '🥟', desc: 'Hấp cách thủy thanh nhã, giữ trọn vị ngọt tự nhiên' },
};

export const HEAT_CONFIG: Record<HeatLevel, { name: string; icon: string; desc: string; color: string }> = {
  low: { name: 'Lửa Nhỏ (Hầm / Om)', icon: '🔥', desc: 'Sôi liu riu ngấm gia vị sâu', color: 'text-amber-400 border-amber-500/50' },
  med: { name: 'Lửa Vừa (Hấp / Nướng)', icon: '🔥🔥', desc: 'Chín đều mọng nước mềm thịt', color: 'text-orange-400 border-orange-500/50' },
  high: { name: 'Lửa To (Quay / Xào Lăn)', icon: '🔥🔥🔥', desc: 'Cháy cạnh da giòn thơm nức', color: 'text-red-500 border-red-500/80' },
};

export const OFFICIAL_RECIPES: DishRecipe[] = [
  {
    id: 'roast-honey-goose',
    name: 'Ngỗng Quay Bắc Kinh Mật Ong',
    icon: '🍗',
    cookware: 'oven',
    heat: 'high',
    requiredSpices: ['honey', 'fivespice', 'soysauce', 'wine'],
    optionalSpices: ['garlic', 'ginger', 'sugar'],
    forbiddenSpices: ['lotus'],
    description: 'Thịt ngỗng mềm mọng được quét lớp mật ong rừng và ngũ vị hương, quay trong lò than hồng cho lớp da giòn rụm bóng loáng màu hổ phách.',
    flavorTag: 'Giòn rụm · Ngọt ngào · Đậm đà ngũ vị'
  },
  {
    id: 'hotpot-pepper-goose',
    name: 'Lẩu Ngỗng Tiêu Đen Cay Nồng',
    icon: '🍲',
    cookware: 'claypot',
    heat: 'high',
    requiredSpices: ['pepper', 'chili', 'garlic', 'salt'],
    optionalSpices: ['ginger', 'soysauce', 'wine'],
    forbiddenSpices: ['honey'],
    description: 'Nước dùng sôi sùng sục cay nồng vị tiêu đen Phú Quốc và ớt tươi, xua tan hàn khí ma giới, cay tê đầu lưỡi nhưng càng ăn càng ghiền.',
    flavorTag: 'Cay nồng · Nóng hổi · Trừ hàn ma khí'
  },
  {
    id: 'steamed-lotus-goose',
    name: 'Ngỗng Hấp Lá Sen Gừng Tươi',
    icon: '🥟',
    cookware: 'steamer',
    heat: 'med',
    requiredSpices: ['lotus', 'ginger', 'salt'],
    optionalSpices: ['pepper', 'wine'],
    forbiddenSpices: ['chili', 'fivespice'],
    description: 'Thịt ngỗng tươi bọc trong lá sen bánh tẻ, hấp cách thủy cùng gừng tươi thái chỉ. Hương sen thoang thoảng thấm đẫm vào từng thớ thịt thanh tao.',
    flavorTag: 'Thanh nhã · Ngọt lành · Hương sen dịu mát'
  },
  {
    id: 'herbal-stew-goose',
    name: 'Ngỗng Hầm Tứ Quý Bổ Dưỡng',
    icon: '🎋',
    cookware: 'claypot',
    heat: 'low',
    requiredSpices: ['herbs', 'wine', 'ginger', 'sugar', 'salt'],
    optionalSpices: ['soysauce'],
    forbiddenSpices: ['chili'],
    description: 'Ngỗng hầm lửa nhỏ liu riu cùng kỷ tử, đương quy và rượu thuốc trong nồi đất suốt nhiều giờ. Nước hầm ngọt sâu bổ khí huyết dưỡng nhan.',
    flavorTag: 'Bổ dưỡng · Ngọt thanh · Ấm tạng phủ'
  },
  {
    id: 'wok-chili-goose',
    name: 'Ngỗng Xào Lăn Sả Ớt Gừng Cay',
    icon: '🥘',
    cookware: 'wok',
    heat: 'high',
    requiredSpices: ['chili', 'ginger', 'garlic', 'soysauce', 'sugar'],
    optionalSpices: ['pepper', 'salt'],
    forbiddenSpices: ['lotus', 'herbs'],
    description: 'Đảo nhanh tay trên chảo gang rực lửa, dậy mùi thơm của tỏi phi, gừng tươi và ớt bốc khói nghi ngút. Thịt ngỗng giòn sần sật đậm vị cơm nhà.',
    flavorTag: 'Thơm lừng · Giòn ngọt · Khói chảo đậm đà'
  },
  {
    id: 'dream-ember-goose',
    name: 'Ngỗng Mật Nướng Mộng Tàn',
    icon: '🥀',
    cookware: 'oven',
    heat: 'med',
    requiredSpices: ['honey', 'wine', 'chili', 'soysauce'],
    optionalSpices: ['pepper', 'garlic', 'sugar'],
    forbiddenSpices: ['lotus'],
    description: 'Món độc quyền của Mộng Tàn Hoa Viên: ngỗng ướp rượu hoa hồng và mật ong kèm chút ớt bột dịu, nướng chín tới vừa mềm vừa say lòng.',
    flavorTag: 'Quyến rũ · Cay ngọt mê hoặc · Mộng ảo'
  }
];

// Helper to evaluate cooking recipe
export function evaluateCooking(cookware: CookwareType, heat: HeatLevel, spices: SpiceId[]): {
  matchedRecipe: DishRecipe | null;
  quality: 'perfect' | 'good' | 'burnt' | 'salty' | 'spicy' | 'bland' | 'chaos';
  dishName: string;
  dishIcon: string;
  description: string;
} {
  // Check if heat is burnt
  if (cookware === 'steamer' && heat === 'high' && spices.length > 5) {
    return {
      matchedRecipe: null,
      quality: 'burnt',
      dishName: 'Ngỗng Hấp Cháy Khét Đáy Xửng',
      dishIcon: '💨',
      description: 'Lửa quá lớn làm cạn nước hấp, xửng tre bốc khói đen thui ám hết vào thịt ngỗng!'
    };
  }

  // Check recipes
  for (const recipe of OFFICIAL_RECIPES) {
    if (recipe.cookware === cookware) {
      // Check required spices
      const hasAllRequired = recipe.requiredSpices.every(s => spices.includes(s));
      const hasForbidden = recipe.forbiddenSpices?.some(s => spices.includes(s));

      if (hasAllRequired && !hasForbidden) {
        if (recipe.heat === heat) {
          return {
            matchedRecipe: recipe,
            quality: 'perfect',
            dishName: recipe.name,
            dishIcon: recipe.icon,
            description: recipe.description
          };
        } else {
          return {
            matchedRecipe: recipe,
            quality: 'good',
            dishName: `${recipe.name} (Độ Lửa Chưa Chuẩn)`,
            dishIcon: recipe.icon,
            description: `Gia vị đã đúng chuẩn, nhưng độ lửa hơi ${heat === 'high' ? 'quá tay làm xém cạnh' : 'non làm thời gian chín chưa hoàn hảo'}. Vẫn rất thơm ngon!`
          };
        }
      }
    }
  }

  // Check specific mistake patterns
  if (spices.includes('salt') && !spices.includes('sugar') && spices.length <= 2) {
    return {
      matchedRecipe: null,
      quality: 'salty',
      dishName: 'Ngỗng Muối Mặn Chát Như Nước Biển',
      dishIcon: '🧂',
      description: 'Chỉ nêm muối mà thiếu các gia vị cân bằng, cắn một miếng làm tê cả cuống họng vì quá mặn!'
    };
  }

  if (spices.filter(s => s === 'chili' || s === 'pepper').length >= 2 && spices.length <= 3) {
    return {
      matchedRecipe: null,
      quality: 'spicy',
      dishName: 'Ngỗng Cay Bỏng Rát Lưỡi',
      dishIcon: '🔥',
      description: 'Ớt và tiêu quá liều lượng khiến món ăn bốc khói cay nồng làm chảy cả nước mắt!'
    };
  }

  if (spices.length === 0) {
    return {
      matchedRecipe: null,
      quality: 'bland',
      dishName: 'Ngỗng Luộc Nhạt Nhẽo Không Gia Vị',
      dishIcon: '🥣',
      description: 'Quên cho gia vị rồi! Thịt ngỗng luộc không muối không tiêu ăn vừa nhạt vừa tanh mùi lông ngỗng.'
    };
  }

  return {
    matchedRecipe: null,
    quality: 'chaos',
    dishName: 'Ngỗng Hắc Ám Tạp Nham Ngũ Vị',
    dishIcon: '💀',
    description: 'Nêm nếm lung tung đủ loại gia vị không theo công thức nào, tạo ra một món ăn có hương vị vô cùng kỳ dị!'
  };
}

// Generate authentic character dialogues
export function getCharacterPreference(
  target: CharacterItem | ProfileData | { id: string; name: string; gameProfile?: any; tags?: string[]; category?: string; tagline?: string },
  isAuthor: boolean = false
): {
  preferredRecipe: DishRecipe;
  requestText: string;
  successFeedback: string;
  failFeedback: string;
} {
  if (isAuthor) {
    const recipe = OFFICIAL_RECIPES[0]; // Ngỗng Quay Bắc Kinh Mật Ong
    return {
      preferredRecipe: recipe,
      requestText: `“Tác giả tui thức mấy đêm liền viết kịch bản với dựng bot đang đói lả người đây! Làm cho tui một đĩa **${recipe.name}** da giòn thơm lừng đi, tui thích ăn thịt đậm vị kèm ly matcha latte mát lạnh nè! 🍗🍵”`,
      successFeedback: `“Aaaa ngon xỉu bạn ơi! Da ngỗng giòn rụm, mật ong ngấm đều vị! Ăn xong đĩa này tác giả tui tràn đầy năng lượng để viết tiếp kịch bản và sáng tạo thêm nhiều char xịn xò cho các bạn rồi nè! Cảm ơn bạn nhiều nha! 💖”`,
      failFeedback: `“Ủa alo bạn ơi! Tác giả tui tuy dễ tính thích ăn thịt nhưng món này vừa mặn vừa khét rồi nè! Cắn một miếng mà tỉnh cả ngủ luôn á! Mau đem ly matcha lại đây giải vây gấp! 😂”`
    };
  }

  const char = target as CharacterItem;
  const charId = char.id || '';
  const charName = char.name || 'Nhân vật';
  const charTags = Array.isArray(char.tags) ? char.tags.join(' ') : '';
  const gameProfile = char.gameProfile;

  // 1. If character has an explicit AI / Creator generated game profile
  if (gameProfile) {
    let chosenRecipe = OFFICIAL_RECIPES[0];
    if (gameProfile.preferredRecipeId) {
      const match = OFFICIAL_RECIPES.find((r) => r.id === gameProfile.preferredRecipeId);
      if (match) chosenRecipe = match;
    }

    return {
      preferredRecipe: chosenRecipe,
      requestText: gameProfile.requestDialog || `“Ta đang muốn thưởng thức món **${chosenRecipe.name}** (${chosenRecipe.flavorTag}). Hãy nấu giúp ta một phần thật thơm ngon nhé.”`,
      successFeedback: gameProfile.successFeedback || `“Món **${chosenRecipe.name}** này hương vị tuyệt hảo, rất hợp lòng ${charName}. Tay nghề của ngươi rất khá!”`,
      failFeedback: gameProfile.failFeedback || `“Hương vị này... không đúng chuẩn món **${chosenRecipe.name}** rồi. Lần sau hãy nêm nếm gia vị cẩn thận hơn nhé.”`
    };
  }

  // 2. Specific Classic Characters
  if (charId === 'char-1' || charName.includes('Dạ Quân') || charName.includes('Ma Tôn')) {
    const recipe = OFFICIAL_RECIPES[1]; // Lẩu Ngỗng Tiêu Đen Cay Nồng
    return {
      preferredRecipe: recipe,
      requestText: `“Cửu U Huyết Ngục quanh năm lạnh lẽo. Ta muốn một nồi **${recipe.name}** với nhiều tiêu đen và ớt đỏ để đốt cháy hàn khí. Đừng dâng lên thứ thức ăn thanh nhạt như đám tiên môn giả tạo.”`,
      successFeedback: `“Hương tiêu nồng và vị cay rực này... rất hợp khẩu vị Ma Tôn ta. Tay nghề của ngươi quả nhiên không làm ta thất vọng. Lại gần đây, ngồi bên cạnh ta cùng thưởng thức, thiên hạ này ta có thể chia cho ngươi một nửa.”`,
      failFeedback: `“... Ngươi to gan lắm, tính dùng món ngỗng khét lẹt đắng chát này để đầu độc bản tọa sao? Nhưng thấy trán ngươi lấm tấm mồ hôi vì bắt ngỗng, ta tạm tha tội chết cho ngươi.”`
    };
  }

  if (charId === 'char-2' || charName.includes('Sylvia') || charName.includes('Kiếm Sĩ')) {
    const recipe = OFFICIAL_RECIPES[2]; // Ngỗng Hấp Lá Sen Gừng Tươi
    return {
      preferredRecipe: recipe,
      requestText: `“Sau những buổi luyện kiếm mệt mỏi, tôi chỉ muốn một món ăn thanh đạm. Người có thể làm món **${recipe.name}** với hương sen thoang thoảng và chút gừng tươi được không?”`,
      successFeedback: `“Vị ngọt tự nhiên của thịt ngỗng hòa cùng hương lá sen thật thanh mát dịu dàng... Cảm ơn người. Ăn xong bữa này, thanh kiếm của tôi sẽ càng thêm vững vàng để bảo vệ người trước mọi nguy nan.”`,
      failFeedback: `“Khụ... Vị này có chút... dữ dội và lạ lẫm. Người đừng lo, tôi là hiệp sĩ, dạ dày đã quen với phong ba bão táp... Lần sau chúng ta cùng thử lại nhé?”`
    };
  }

  if (charId === 'char-3' || charName.includes('Thẩm Viêm Chi') || charName.includes('Y Sĩ')) {
    const recipe = OFFICIAL_RECIPES[3]; // Ngỗng Hầm Tứ Quý Bổ Dưỡng
    return {
      preferredRecipe: recipe,
      requestText: `“Ngươi nhìn xem, sắc mặt ngươi tái nhợt vì bắt ngỗng rồi kìa. Mau vào bếp hầm một nồi **${recipe.name}** dùng lửa nhỏ cùng đương quy, kỷ tử và chút rượu thuốc, ta sẽ chỉ ngươi cách điều hòa khí huyết.”`,
      successFeedback: `“Nước hầm ngọt thanh, dược tính thấm nhuần kinh mạch. Tay nghề của ngươi đủ để mở một thiện thực quán dưỡng sinh rồi đấy. Nào, ngồi xuống để ta châm cho ngươi tách trà thanh tâm.”`,
      failFeedback: `“Trời đất ơi... Món này nồng nặc hỏa khí, mặn cay xộc thẳng lên đại não rồi! Mau uống chén nước ấm này đi, để ta bắt mạch xem ngươi có bị bỏng rát cổ họng không nào.”`
    };
  }

  if (charId === 'char-4' || charName.includes('Kaelen') || charName.includes('Sát Thủ')) {
    const recipe = OFFICIAL_RECIPES[0]; // Ngỗng Quay Bắc Kinh Mật Ong
    return {
      preferredRecipe: recipe,
      requestText: `“Trốn khỏi tổ chức cả đêm bụng đói cồn cào rồi. Cho tôi một đĩa **${recipe.name}** da giòn tẩm mật ong và ngũ vị hương đi! Nhớ là phải nướng than hồng thơm phức đấy nhé.”`,
      successFeedback: `“Da giòn rụm, thịt mọng nước ngọt lịm... Ngon thế này thì dù cấp trên có truy sát tôi vì trốn việc đi ăn thì cũng hoàn toàn xứng đáng! Cậu nấu ăn khéo tay thật đấy.”`,
      failFeedback: `“Món này... lượng độc tố trong khói khét còn cao hơn phi tiêu của tôi nữa đấy cậu bạn nhỏ. Cậu vừa nấu vừa ngắm tôi hay sao mà để cháy đen thui thế này?”`
    };
  }

  // 3. Dynamic Archetype-Based Dialogue for Any Newly Added Character
  const hash = charName.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const recipeIndex = hash % OFFICIAL_RECIPES.length;
  const chosenRecipe = OFFICIAL_RECIPES[recipeIndex];

  const isDemonOrDark = charTags.includes('Ma') || charTags.includes('Hắc') || charTags.includes('Lãnh') || charTags.includes('Ác');
  const isHealerOrGentle = charTags.includes('Dịu') || charTags.includes('Y') || charTags.includes('Dưỡng') || charTags.includes('Tiên');
  const isPlayful = charTags.includes('Hồ') || charTags.includes('Nghịch') || charTags.includes('Chiếm') || charTags.includes('Sát');

  if (isDemonOrDark) {
    return {
      preferredRecipe: chosenRecipe,
      requestText: `“Bản tọa đang muốn thử món **${chosenRecipe.name}**. Hãy dùng đúng gia vị và dụng cụ dâng lên cho ta, đừng để ta mất kiên nhẫn.”`,
      successFeedback: `“Khí vị món **${chosenRecipe.name}** này quả thực xuất sắc. Ngươi làm bản tọa rất hài lòng, muốn ban thưởng gì cứ việc nói.”`,
      failFeedback: `“... Ngươi to gan thật đấy, tính dâng thứ thức ăn cháy khét này cho ta sao? Lần sau làm lại cho đàng hoàng!”`
    };
  }

  if (isHealerOrGentle) {
    return {
      preferredRecipe: chosenRecipe,
      requestText: `“Bắt ngỗng vất vả rồi, hãy cùng tôi nấu một phần **${chosenRecipe.name}** (${chosenRecipe.flavorTag}) thanh đạm bổ dưỡng nhé?”`,
      successFeedback: `“Món **${chosenRecipe.name}** ngọt thanh dịu nhẹ, ăn vào lòng thấy thư thái vô cùng. Cảm ơn bạn nhiều nha!”`,
      failFeedback: `“Ưm... Món này lửa hơi quá tay rồi thì phải. Bạn có bị bỏng tay không? Để tôi lấy chút thuốc xoa cho nhé.”`
    };
  }

  if (isPlayful) {
    return {
      preferredRecipe: chosenRecipe,
      requestText: `“Bụng tôi réo ầm ĩ rồi này! Mau làm cho tôi một đĩa **${chosenRecipe.name}** thơm phức nóng hổi đi nào!”`,
      successFeedback: `“Ôi chao ngon đỉnh chóp! Món **${chosenRecipe.name}** này làm tôi mê mẩn bạn mất rồi đấy!”`,
      failFeedback: `“Haha, nhìn đĩa thức ăn đen thui này xem! Bạn nướng ngỗng hay đang hun khói cả gian bếp thế này?”`
    };
  }

  return {
    preferredRecipe: chosenRecipe,
    requestText: `“Tôi đang rất mong được thưởng thức món **${chosenRecipe.name}** (${chosenRecipe.flavorTag}). Bạn có thể chuẩn bị đúng dụng cụ và gia vị để nấu giúp tôi không?”`,
    successFeedback: `“Món **${chosenRecipe.name}** này ngon tuyệt vời! Hương vị chuẩn xác đúng như khẩu vị của ${charName}. Cảm ơn bạn rất nhiều vì bữa ăn thịnh soạn này!”`,
    failFeedback: `“Ưm... Món này hình như chưa đúng công thức của **${chosenRecipe.name}** rồi. Hương vị hơi lạ, nhưng tôi vẫn rất trân trọng tấm lòng của bạn!”`
  };
}
