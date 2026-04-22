import { Track } from './types';

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Velocity',
    artist: 'SynthWave AI',
    duration: 184,
    color: '#00f2ff',
    glow: 'rgba(0, 242, 255, 0.5)',
  },
  {
    id: '2',
    title: 'Digital Horizon',
    artist: 'Cyber Dreamer',
    duration: 212,
    color: '#ff00ff',
    glow: 'rgba(255, 0, 255, 0.5)',
  },
  {
    id: '3',
    title: 'Midnight Grid',
    artist: 'Retro Flow',
    duration: 156,
    color: '#39ff14',
    glow: 'rgba(57, 255, 20, 0.5)',
  },
];

export const GRID_SIZE = 20;
export const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
export const INITIAL_DIRECTION = 'UP';
export const GAME_SPEED = 100;
