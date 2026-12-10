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
