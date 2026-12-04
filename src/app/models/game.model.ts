/**
 * Shared Game data model for Gamer's Haven.
 * Used by Membru 2 (Interactive Gallery) and optionally Membru 3 (Postcard recommendations).
 */
export type GameGenre = 'Action' | 'Indie' | 'Sci-Fi' | 'RPG' | 'Racing';

export interface Game {
  id: string;
  title: string;
  genre: GameGenre;
  releaseYear: number;
  rating: number;
  developer: string;
  shortDescription: string;
  coverImage: string;
  gameplayImage: string;
  tags: string[];
  platform: string;
}
