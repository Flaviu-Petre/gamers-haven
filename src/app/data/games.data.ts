import { Game } from '../models/game.model';

/**
 * Catalogul de jocuri Indie & Action afișat în Galeria Interactivă (Membru 2).
 * Fiecare joc are atât o imagine de copertă (`coverImage`), cât și o captură
 * de gameplay cu HUD (`gameplayImage`) care se schimbă dinamic la hover.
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
      'Hack-and-slash cyberpunk ultra-rapid pe acoperișurile plouate ale unui Neo-Tokyo futurist, cu combo-uri de katana și parry precis.',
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
      'Action-RPG izometric dark fantasy în care explorezi citadele vulcanice, înfrunți gardieni de piatră și stăpânești vrăji de foc.',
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
      'Roguelike spațial twin-stick cu lupte frenetice prin nebuloase, upgrade-uri modulare pentru navă și valuri tactice de drone.',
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
      'Metroidvania ilustrat manual într-o pădure bioluminescentă plină de secrete, platforming fluid și o coloană sonoră atmosferică.',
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
      'Curse arcade synthwave la peste 300 km/h prin tuneluri neon și autostrăzi de coastă, cu drift-uri spectaculoase și nitro.',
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
      'Aventură indie de supraviețuire sub aurora boreală: escaladează poduri de gheață, gestionează căldura și descoperă monoliți antici.',
    coverImage: 'assets/games/frostpeak-odyssey-cover.svg',
    gameplayImage: 'assets/games/frostpeak-odyssey-gameplay.svg',
    tags: ['Survival', 'Adventure', 'Atmospheric'],
    platform: 'PC / Switch',
  },
];
