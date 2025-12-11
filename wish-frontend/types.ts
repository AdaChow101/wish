export enum WishCategory {
  PEACE = '平安',
  WEALTH = '财运',
  WISDOM = '学业',
  RELATIONSHIPS = '姻缘',
  HEALTH = '健康',
  KARMA = '随缘'
}

export interface Wish {
  id: string;
  content: string;
  timestamp: number;
  likes: number; // Merits
  category: WishCategory;
  authorName?: string;
  aiBlessing?: string; // The AI generated Master's response
  colorTheme: string; // Hex code
}

export interface AiResponse {
  blessing: string;
  category: string;
  moodColor: string;
}