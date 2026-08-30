export type GooseColor = 
  | 'white'    // Ngỗng Bạch Tuyết
  | 'gold'     // Ngỗng Hoàng Kim
  | 'red'      // Ngỗng Hồng Điều Mộng Tàn
  | 'dark'     // Ngỗng Hắc Dạ
  | 'jade'     // Ngỗng Lục Ngọc
  | 'rainbow'  // Ngỗng Ngũ Sắc
  | 'pink';    // Ngỗng Hồng Đào

export type GooseSize = 'small' | 'normal' | 'large' | 'giant';

export interface ActiveGoose {
  id: string;
  x: number; // 5% - 85%
  y: number; // 15% - 75%
  color: GooseColor;
  size: GooseSize;
  durationMs: number; // random life span
  createdAt: number;
  wobbleSpeed: number;
  label: string;
  isEscaping?: boolean;
}

export type CookwareType = 'claypot' | 'wok' | 'oven' | 'steamer';
export type HeatLevel = 'low' | 'med' | 'high';

export type SpiceId = 
  | 'salt'       // Muối Biển
  | 'sugar'      // Đường Phèn
  | 'pepper'     // Tiêu Đen Xay
  | 'chili'      // Ớt Cay
  | 'garlic'     // Hành Tỏi Phi
  | 'honey'      // Mật Ong Rừng
  | 'wine'       // Rượu Thảo Mộc
  | 'ginger'     // Gừng Tươi
  | 'fivespice'  // Ngũ Vị Hương
  | 'soysauce'   // Nước Tương Thượng Hạng
  | 'lotus'      // Lá Sen Thơm
  | 'herbs';     // Thảo Dược Bổ Dưỡng

export interface SpiceItem {
  id: SpiceId;
  name: string;
  icon: string;
  desc: string;
  color: string;
}

export interface DishRecipe {
  id: string;
  name: string;
  icon: string;
  cookware: CookwareType;
  heat: HeatLevel;
  requiredSpices: SpiceId[];
  optionalSpices?: SpiceId[];
  forbiddenSpices?: SpiceId[];
  description: string;
  flavorTag: string;
  previewImage?: string;
}

export interface CookResult {
  isSuccess: boolean;
  dishId: string;
  dishName: string;
  dishIcon: string;
  description: string;
  quality: 'perfect' | 'good' | 'burnt' | 'salty' | 'spicy' | 'bland' | 'chaos';
  matchedRecipe?: DishRecipe;
  usedCookware: CookwareType;
  usedHeat: HeatLevel;
  usedSpices: SpiceId[];
}

export interface CharacterFoodPreference {
  characterId: string;
  characterName: string;
  preferredDishId: string;
  preferredFlavor: string;
  dialogueRequest: string; // Lời yêu cầu món
  dialogueSuccess: string; // Khen ngon khi nấu đúng
  dialogueFail: string;    // Nhận xét khi nấu sai
}
