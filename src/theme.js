// src/theme.js
export const C = {
  bg:         '#0D0D14',
  card:       '#16161F',
  cardAlt:    '#1C1C28',
  border:     '#2A2A3D',
  accent:     '#7F77DD',
  accentDark: '#534AB7',
  text:       '#F0EFF8',
  textSub:    '#9896B0',
  textHint:   '#5E5C78',
  red:        '#D85A30',
  redBg:      '#2A1510',
  green:      '#1D9E75',
  greenBg:    '#0D2420',
};

export const AVATAR_COLORS = [
  { name: 'Purple',  hex: '#7F77DD' },
  { name: 'Teal',    hex: '#1D9E75' },
  { name: 'Orange',  hex: '#D85A30' },
  { name: 'Blue',    hex: '#378ADD' },
  { name: 'Pink',    hex: '#D4537E' },
  { name: 'Yellow',  hex: '#BA7517' },
  { name: 'Red',     hex: '#E24B4A' },
  { name: 'Green',   hex: '#639922' },
];

export const AVATAR_EMOJIS = [
  '😀','😎','🤩','🥸','🤠','👻','🐶','🐱','🦊','🐸',
  '🐧','🦁','🐯','🐻','🐼','🦄','🐙','👾','🤖','🎃',
];

export function initials(name) {
  return name.trim().split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

// Convert Google Drive share link → direct streamable URL
export function driveUrl(shareLink) {
  if (!shareLink) return '';
  const match = shareLink.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (!match) return shareLink;
  return `https://drive.google.com/uc?export=download&id=${match[1]}`;
}
