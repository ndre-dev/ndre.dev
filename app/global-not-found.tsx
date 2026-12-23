import type { Metadata } from 'next';
import Link from 'next/link';
import { FullStop, Stop } from '@/lib/full-stop';
import { RootHtml } from '@/lib/root';
import { copy, site, type Locale } from '@/lib/site';

export const metadata: Metadata = {
  title: `404 · ndre.dev`,
  robots: { index: false },
};

// Both languages, since a 404 can come from either page.
const lines: Record<Locale, { nothing: string; back: string }> = {
  en: { nothing: 'nothing here', back: 'back to' },
  pt: { nothing: 'nada aqui', back: 'voltar para' },
};

export default function GlobalNotFound() {
  return (
    <RootHtml locale="en">
      <div className="page">
        <header className="bar">
          <Link href="/">ndre.dev</Link>
        </header>
        <main className="main">
          <section className="intro">
            <h1 className="name name-404">
              404
              <span className="dot">.</span>
            </h1>
          </section>
          <ul className="rows">
            {(['en', 'pt'] as const).map((l) => (
              <li key={l} className="row" lang={copy[l].lang}>
                <a className="entry" href={copy[l].path} data-stop>
                  <span className="entry-name">{lines[l].nothing}</span>{' '}
                  <span className="entry-note">
                    {lines[l].back} {site.handle}
                    <Stop />
                    <span className="entry-arrow inside" aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </main>
        <FullStop />
      </div>
    </RootHtml>
  );
}
