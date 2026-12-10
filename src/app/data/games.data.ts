import { Game } from '../models/game.model';

/**
 * Catalog of Indie & Action games shown in the interactive gallery
 */
export const GAMES_CATALOG: Game[] = [
  {
    id: 'neon-ronin',
    title: 'Neon Ronin',
    genre: 'Action',
    releaseYear: 2025,
    rating: 9.4,
    developer: 'KuroByte Studio',
    shortDescription:
      'Lightning-fast cyberpunk hack-and-slash across the rain-soaked rooftops of a futuristic Neo-Tokyo, with katana combos and precise parries.',
    coverImage: 'assets/games/neon-ronin-cover.svg',
    gameplayImage: 'assets/games/neon-ronin-gameplay.svg',
    tags: ['Cyberpunk', 'Hack & Slash', 'Fast-Paced'],
    platform: 'PC / PS5 / Switch',
  },
  {
    id: 'emberfall-chronicles',
    title: 'Emberfall Chronicles',
    genre: 'RPG',
    releaseYear: 2024,
    rating: 9.1,
    developer: 'Ashen Forge',
    shortDescription:
      'Isometric dark fantasy action RPG where you explore volcanic citadels, face stone guardians and master fire spells.',
    coverImage: 'assets/games/emberfall-chronicles-cover.svg',
    gameplayImage: 'assets/games/emberfall-chronicles-gameplay.svg',
    tags: ['Dark Fantasy', 'Boss Fights', 'Isometric'],
    platform: 'PC / Xbox / PS5',
  },
  {
    id: 'void-drifter',
    title: 'Void Drifter',
    genre: 'Sci-Fi',
    releaseYear: 2025,
    rating: 8.9,
    developer: 'Nebula Nine',
    shortDescription:
      'Twin-stick space roguelike with frantic battles through nebulae, modular ship upgrades and tactical drone waves.',
    coverImage: 'assets/games/void-drifter-cover.svg',
    gameplayImage: 'assets/games/void-drifter-gameplay.svg',
    tags: ['Roguelike', 'Bullet Hell', 'Space'],
    platform: 'PC / Steam Deck',
  },
  {
    id: 'hollow-grove',
    title: 'Hollow Grove',
    genre: 'Indie',
    releaseYear: 2024,
    rating: 9.6,
    developer: 'Mosslight Games',
    shortDescription:
      'Hand-drawn metroidvania set in a bioluminescent forest full of secrets, with fluid platforming and an atmospheric soundtrack.',
    coverImage: 'assets/games/hollow-grove-cover.svg',
    gameplayImage: 'assets/games/hollow-grove-gameplay.svg',
    tags: ['Metroidvania', 'Hand-Drawn', 'Exploration'],
    platform: 'PC / Switch / PS5',
  },
  {
    id: 'apex-velocity',
    title: 'Apex Velocity',
    genre: 'Racing',
    releaseYear: 2026,
    rating: 8.8,
    developer: 'SynthDrive Lab',
    shortDescription:
      'Synthwave arcade racing at over 300 km/h through neon tunnels and coastal highways, with spectacular drifts and nitro.',
    coverImage: 'assets/games/apex-velocity-cover.svg',
    gameplayImage: 'assets/games/apex-velocity-gameplay.svg',
    tags: ['Synthwave', 'Arcade', 'High Speed'],
    platform: 'PC / PS5 / Xbox',
  },
  {
    id: 'frostpeak-odyssey',
    title: 'Frostpeak Odyssey',
    genre: 'Indie',
    releaseYear: 2025,
    rating: 9.2,
    developer: 'Aurora Peak',
    shortDescription:
      'Indie survival adventure under the northern lights: climb ice bridges, manage your warmth and discover ancient monoliths.',
    coverImage: 'assets/games/frostpeak-odyssey-cover.svg',
    gameplayImage: 'assets/games/frostpeak-odyssey-gameplay.svg',
    tags: ['Survival', 'Adventure', 'Atmospheric'],
    platform: 'PC / Switch',
  },
];
