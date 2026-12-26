import { ImageResponse } from 'next/og';
import { colours, loadFonts } from '@/lib/mark';
import { copy, email, site, type Locale } from '@/lib/site';
import type { Tool } from '@/lib/tools';

// The share image. Each language has its own copy at its own path.
export const ogSize = { width: 1200, height: 630 };

export const ogAlt: Record<Locale, string> = {
  en: `${site.name}, senior Shopify engineer in Manchester.`,
  pt: `${site.name}, dev Shopify sênior em Manchester.`,
};

export const toolOgAlt: Record<Locale, string> = {
  en: 'The tool name and what it does, on ndre.dev.',
  pt: 'O nome da ferramenta e o que ela faz, no ndre.dev.',
};

// The frame both images share: the site's bar at the top, then a name and its
// full stop as on the page, then a line under it.
async function render({
  corner,
  name,
  size,
  left,
  right,
}: {
  corner: string;
  name: string;
  // Font size of the name, in pixels.
  size: number;
  left: string;
  right?: string;
}) {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: colours.bg,
        color: colours.fg,
        padding: '52px 72px 60px',
        fontFamily: 'Geist Mono',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          paddingBottom: 18,
          borderBottom: `2px solid ${colours.fg}`,
          fontSize: 24,
          color: colours.muted,
        }}
      >
        <span>ndre.dev</span>
        <span>{corner}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            fontFamily: 'Geist',
            fontSize: size,
            lineHeight: 0.8,
            letterSpacing: size * -0.05,
            marginLeft: size * -0.03,
          }}
        >
          {/* One box per letter. In one piece, the renderer's idea of the
              word's width is off, and the full stop drifts. */}
          {[...name].map((letter, i) => (
            <span key={i}>{letter}</span>
          ))}
          {/* A circle, not a glyph, as on the page. It sits on the baseline. */}
          <div
            style={{
              width: size * 0.2,
              height: size * 0.2,
              borderRadius: size * 0.1,
              // Less than on the page: here the letter spacing adds to it.
              marginLeft: size * 0.035,
              marginBottom: size * 0.033,
              background: colours.accent,
            }}
          />
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 44,
            fontSize: 30,
          }}
        >
          <span>{left}</span>
          {right && <span style={{ color: colours.muted }}>{right}</span>}
        </div>
      </div>
    </div>,
    { ...ogSize, fonts: await loadFonts() },
  );
}

export const renderOg = (locale: Locale) =>
  render({
    corner: site.name.toLowerCase(),
    name: site.handle,
    size: 366,
    left: copy[locale].role,
    right: email,
  });

// The share image for a tool page: the tool name with its note under it.
export const renderToolOg = (locale: Locale, tool: Tool) =>
  render({
    corner: copy[locale].toolsLabel,
    name: tool.name,
    size: 230,
    left: tool.note[locale],
  });
