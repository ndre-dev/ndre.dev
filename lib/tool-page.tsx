// The page for one small tool. Each tool has an English page at /<slug> and a
// Portuguese one at /pt-br/<slug>. Unlike the home page, switching language
// opens the other page.

import type { Metadata } from 'next';
import { CopyCommand } from '@/lib/copy-command';
import { FullStop, Stop } from '@/lib/full-stop';
import { copy, links, site, type Locale } from '@/lib/site';
import { ThemeToggle } from '@/lib/theme-toggle';
import { ToolVideo } from '@/lib/tool-video';
import { toolCopy, toolPath, tools, type Tool } from '@/lib/tools';

export const toolParams = () => tools.map((tool) => ({ tool: tool.slug }));

const other = (locale: Locale): Locale => (locale === 'en' ? 'pt' : 'en');

export function toolMetadata(locale: Locale, tool: Tool): Metadata {
  const t = copy[locale];
  const { title, description } = tool.search[locale];
  const path = toolPath(locale, tool.slug);
  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: {
        en: toolPath('en', tool.slug),
        'pt-BR': toolPath('pt', tool.slug),
        'x-default': toolPath('en', tool.slug),
      },
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: 'ndre.dev',
      locale: t.ogLocale,
      type: 'website',
    },
    twitter: { card: 'summary_large_image' },
  };
}

// Tells search engines what the tool is, in their structured format.
function ToolData({ locale, tool }: { locale: Locale; tool: Tool }) {
  const app = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.title,
    description: tool.about[locale].join(' '),
    url: `${site.url}${toolPath(locale, tool.slug)}`,
    image: `${site.url}${tool.shot.src}`,
    applicationCategory: tool.category,
    operatingSystem: tool.platform,
    inLanguage: copy[locale].lang,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP' },
    author: { '@type': 'Person', name: site.name, url: site.url },
    sameAs: tool.repo,
  };
  // Escape "<" so the JSON can never close the script tag early.
  const json = JSON.stringify(app).replace(/</g, '\\u003c');
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}

export function ToolPage({ locale, tool }: { locale: Locale; tool: Tool }) {
  const t = copy[locale];
  const l = toolCopy[locale];
  const switchTo = other(locale);

  return (
    <>
      <ToolData locale={locale} tool={tool} />
      <div className="page">
        <header className="bar">
          <a href={t.path}>
            ndre.dev<span className="sr-only">. {l.home}</span>
          </a>
          <div className="bar-links">
            <a href={t.work.href}>{t.work.label}</a>
            <a
              href={toolPath(switchTo, tool.slug)}
              hrefLang={copy[switchTo].lang}
              lang={copy[switchTo].lang}
            >
              {t.switchTo.short}
              <span className="sr-only"> {t.switchTo.label}</span>
            </a>
            <ThemeToggle labels={t.theme} />
          </div>
        </header>

        <main className="main">
          <section className="intro">
            {/* Its own name in the page transition, so "andre" fades out and
                only the full stop travels between the two. */}
            <h1
              className="name name-tool"
              style={{ viewTransitionName: `name-${tool.slug}` }}
            >
              {tool.name}
              <span className="dot">.</span>
            </h1>
            <p className="tool-note">{tool.note[locale]}</p>
          </section>

          <div className="tool">
            <div className="tool-about">
              {tool.about[locale].map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>

            {tool.video ? (
              <ToolVideo
                src={tool.video.src}
                poster={tool.shot.src}
                alt={tool.video.alt[locale]}
                width={tool.shot.width}
                height={tool.shot.height}
                labels={l}
              />
            ) : (
              // A retina screenshot, drawn at half its pixel size. Plain image:
              // the static export has no image optimiser.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className="tool-shot"
                src={tool.shot.src}
                alt={tool.shot.alt[locale]}
                width={tool.shot.width}
                height={tool.shot.height}
                style={{ width: tool.shot.width / 2 }}
              />
            )}

            <div className="tool-parts">
              <section className="tool-part">
                <h2 className="label">{l.install}</h2>
                {tool.install && (
                  <>
                    <CopyCommand command={tool.install} labels={l} />
                    <p className="muted">{l.other}</p>
                  </>
                )}
                {tool.steps && (
                  <ol className="tool-steps">
                    {tool.steps[locale].map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                )}
              </section>

              <section className="tool-part">
                <h2 className="label">{l.needs}</h2>
                <p>{tool.needs[locale]}</p>
              </section>

              <section className="tool-part">
                <h2 className="label">{l.links}</h2>
                <ul className="tool-links">
                  {[
                    { label: l.source, href: tool.repo },
                    { label: l.releases, href: `${tool.repo}/releases/latest` },
                  ].map((link) => (
                    <li key={link.href}>
                      <a
                        className="entry entry-solo"
                        href={link.href}
                        data-stop
                      >
                        <span className="entry-name">
                          {link.label}
                          <Stop />
                        </span>
                        <span className="entry-arrow" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </main>

        <footer className="foot">
          <nav aria-label={t.linksLabel} className="foot-links">
            {links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </footer>
        <FullStop />
      </div>
    </>
  );
}
