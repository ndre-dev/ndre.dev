import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const colours = {
  bg: '#171717',
  fg: '#f3f3f3',
  muted: '#a6a6a6',
  accent: '#a3d6d3',
};

export async function loadFonts() {
  const [geist, geistMono] = await Promise.all([
    readFile(join(process.cwd(), 'assets/fonts/Geist-800.ttf')),
    readFile(join(process.cwd(), 'assets/fonts/GeistMono-400.ttf')),
  ]);
  return [
    {
      name: 'Geist',
      data: geist,
      weight: 800 as const,
      style: 'normal' as const,
    },
    {
      name: 'Geist Mono',
      data: geistMono,
      weight: 400 as const,
      style: 'normal' as const,
    },
  ];
}
