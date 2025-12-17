export type KeycapProfile = 'cherry' | 'sa' | 'xda';

export interface KeycapProfileData {
  id: KeycapProfile;
  name: string;
  css: string; // Форма через Tailwind
  height: 'high' | 'mid' | 'low'; // Для логики совместимости
}

export const PROFILES: KeycapProfileData[] = [
  {
    id: 'cherry',
    name: 'Cherry (Standard)',
    height: 'mid',
    css: 'rounded-md h-12 border-b-4 border-black/20 active:border-b-0 active:translate-y-[4px]' // Классика
  },
  {
    id: 'sa',
    name: 'SA (High Profile)',
    height: 'high',
    // SA высокие, пухлые, сферические
    css: 'rounded-[14px] h-16 -mt-2 border-b-8 border-black/25 shadow-xl active:border-b-0 active:translate-y-[8px] z-20' 
  },
  {
    id: 'xda',
    name: 'XDA (Flat)',
    height: 'low',
    // XDA плоские и широкие
    css: 'rounded-lg h-10 mt-1 border-b-2 border-black/10 shadow-sm active:border-b-0 active:translate-y-[2px]' 
  }
];

// Темы (Пресеты цветов)
export const THEMES = {
  default: { alphas: '#e2e8f0', mods: '#94a3b8', accent: '#3b82f6' }, // Slate
  cyberpunk: { alphas: '#facc15', mods: '#0ea5e9', accent: '#d946ef' }, // Yellow/Cyan/Pink
  retro: { alphas: '#f5f5dc', mods: '#d4d4c7', accent: '#ff4500' }, // Beige/Orange (90s)
  stealth: { alphas: '#1e293b', mods: '#0f172a', accent: '#ef4444' }, // Dark Mode
};