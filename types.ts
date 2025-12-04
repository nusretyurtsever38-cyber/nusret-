export interface CharacterStats {
  strength: number; // 0-100
  intelligence: number; // 0-100
  charisma: number; // 0-100
  luck: number; // 0-100
}

export interface CharacterProfile {
  name: string; // Superhero/Movie name
  title: string; // e.g. "The First Avenger"
  description: string; // Bio related to the theme
  stats: CharacterStats;
  specialAbility: string;
  theme: string; // The selected theme (Marvel, Matrix, etc.)
}

export interface AnalysisResult {
  profile: CharacterProfile;
  originalImage: string; // Base64
  generatedImage: string; // Base64 (New AI generated image)
}

export enum AppState {
  IDLE,
  ANALYZING,
  RESULT,
  ERROR
}