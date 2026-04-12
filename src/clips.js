// src/clips.js
// ============================================================
//  CLIPOSTER — Clip Library (Online Version)
//  Same as the phone app — only edit this file to add clips!
//
//  HOW TO ADD A CLIP:
//  1. Upload your .mp4 to Google Drive
//  2. Right-click → Share → "Anyone with the link" → Copy link
//  3. Paste the link as the "url" below
// ============================================================

export const THEMES = [
  {
    id: 'tiktok',
    name: 'TikTok Clips',
    emoji: '🎵',
    color: '#FF2D55',
    pairs: [
      {
        real: { url: 'https://drive.google.com/file/d/REPLACE_ME/view', label: 'Person doing a dance' },
        fake: { url: 'https://drive.google.com/file/d/REPLACE_ME/view', label: 'Person doing a different dance' },
      },
    ],
  },
  {
    id: 'memes',
    name: 'Memes',
    emoji: '😂',
    color: '#FF9500',
    pairs: [
      {
        real: { url: 'https://drive.google.com/file/d/REPLACE_ME/view', label: 'Funny cat meme' },
        fake: { url: 'https://drive.google.com/file/d/REPLACE_ME/view', label: 'Funny dog meme' },
      },
    ],
  },
  {
    id: 'animals',
    name: 'Animals',
    emoji: '🐾',
    color: '#34C759',
    pairs: [
      {
        real: { url: 'https://drive.google.com/file/d/REPLACE_ME/view', label: 'Dog playing fetch' },
        fake: { url: 'https://drive.google.com/file/d/REPLACE_ME/view', label: 'Cat chasing toy' },
      },
    ],
  },
  {
    id: 'sports',
    name: 'Sports',
    emoji: '⚽',
    color: '#007AFF',
    pairs: [
      {
        real: { url: 'https://drive.google.com/file/d/REPLACE_ME/view', label: 'Football goal' },
        fake: { url: 'https://drive.google.com/file/d/REPLACE_ME/view', label: 'Basketball dunk' },
      },
    ],
  },
];

export const MIX_THEME = {
  id: 'mix', name: 'Mix', emoji: '🎲', color: '#7F77DD',
};

export function getAllPairs() {
  return THEMES.flatMap(t => t.pairs);
}

export function getPairsForTheme(themeId) {
  if (themeId === 'mix') return getAllPairs();
  const theme = THEMES.find(t => t.id === themeId);
  return theme ? theme.pairs : getAllPairs();
}

export function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
