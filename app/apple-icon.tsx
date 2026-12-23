import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

// The tab icon in its dark version, as a full square. The phone rounds it.
export default async function AppleIcon() {
  const icon = await readFile(join(process.cwd(), 'app/icon.svg'), 'utf8');
  const square = icon
    .replace(/<style>.*?<\/style>/, '')
    .replace(' rx="12"', '');
  const src = `data:image/svg+xml;base64,${Buffer.from(square).toString('base64')}`;
  return new ImageResponse(
    <img src={src} alt="" width={size.width} height={size.height} />,
    size,
  );
}
