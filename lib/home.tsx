'use client';

import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { FullStop, Stop } from '@/lib/full-stop';
import { keepClicks, prefersStill } from '@/lib/motion';
import {
  copy,
  email,
  links,
  projects,
  sample,
  site,
  studio,
  type Locale,
} from '@/lib/site';
import { ThemeToggle } from '@/lib/theme-toggle';
import { toolPath, tools } from '@/lib/tools';
import { useCopy } from '@/lib/use-copy';

// Gives an element its own part in the language switch animation, so it
// glides to its new place instead of jumping.
const part = (name: string) =>
  ({ viewTransitionName: name }) as React.CSSProperties;

// Renders text in both languages in the same spot and shows only the current
// one. The box always fits the longer text, so switching language never moves
// anything on the page. `block` wraps a whole block, such as a list, instead
// of a line of text. Pass `text` for plain text, or `children` for markup.
//
// The hidden language is drawn by CSS only (see Text), so readers that ignore
// CSS, such as bots, link previews and Reader view, see one language.
function Both({
  locale,
  block,
  text,
  children,
}: {
  locale: Locale;
  block?: boolean;
  text?: (l: Locale) => string;
  children?: (l: Locale, ghost: boolean) => React.ReactNode;
}) {
  const Tag = block ? 'div' : 'span';
  return (
    <Tag className={block ? 'both both-block' : 'both'}>
      {(['en', 'pt'] as const).map((l) => {
        const ghost = l !== locale;
        return (
          <Tag
            key={l}
            lang={copy[l].lang}
            className={ghost ? 'both-hidden' : undefined}
            aria-hidden={ghost || undefined}
          >
            {text ? <Text ghost={ghost}>{text(l)}</Text> : children?.(l, ghost)}
          </Tag>
        );
      })}
    </Tag>
  );
}

// Text for one language. In the hidden copy it lives in a data attribute and
// CSS draws it, so it takes the same space but is not part of the HTML text.
function Text({ ghost, children }: { ghost: boolean; children: string }) {
  return ghost ? <span className="ghost" data-text={children} /> : children;
}

// Text where the words between asterisks stand out.
function Marked({ ghost, children }: { ghost: boolean; children: string }) {
  return children.split('*').map((piece, i) => {
    if (!piece) return null;
    const text = <Text ghost={ghost}>{piece}</Text>;
    return i % 2 ? (
      <strong key={i}>{text}</strong>
    ) : (
      <span key={i}>{text}</span>
    );
  });
}

// The hidden language gets plain text, so there is only one link.
function SampleLink({ ghost }: { ghost: boolean }) {
  if (ghost) {
    return (
      <span className="work-sample">
        <Text ghost>{sample.name}</Text>
        <Stop />
        <span className="entry-arrow" aria-hidden="true" />
      </span>
    );
  }
  return (
    <a className="work-sample" href={sample.href} data-stop>
      <span className="work-sample-name">{sample.name}</span>
      <Stop />
      <span className="entry-arrow" aria-hidden="true" />
    </a>
  );
}

// A small tag that copies some text: "copy command" after a tool, "copy"
// after the email address. Both labels share one grid cell, so the row never shifts when
// the label changes. The label not on show is drawn by CSS (see Text), like the
// hidden language.
function CopyTag({
  text,
  label,
  copied: done,
  name,
  ghost,
  className = '',
}: {
  text: string;
  label: string;
  copied: string;
  // For screen readers. It contains the visible label, so voice control works.
  name: string;
  ghost: boolean;
  className?: string;
}) {
  const { copied, copy: onCopy } = useCopy(text);
  const tag = `tag ${className}`.trim();

  const labels = (
    <span className="swap" aria-hidden="true">
      <span className={copied ? 'both-hidden' : undefined}>
        <Text ghost={ghost || copied}>{label}</Text>
      </span>
      <span className={copied ? undefined : 'both-hidden'}>
        <Text ghost={ghost || !copied}>{done}</Text>
      </span>
    </span>
  );

  // The hidden language gets the tag's shape only, not a second button.
  if (ghost) return <span className={tag}>{labels}</span>;

  return (
    <>
      <button
        type="button"
        className={tag}
        onClick={onCopy}
        title={text}
        aria-label={name}
      >
        {labels}
      </button>
      <span className="sr-only" role="status">
        {copied ? done : ''}
      </span>
    </>
  );
}

// A small "repo" link after a tool, to its source on GitHub. It is a link, not
// a button, so it stays on touch screens. The hidden language gets the shape
// only, like CopyTag.
function Repo({
  href,
  tool,
  locale,
  ghost,
}: {
  href: string;
  tool: string;
  locale: Locale;
  ghost: boolean;
}) {
  const t = copy[locale].repo;

  if (ghost)
    return (
      <span className="tag">
        <Text ghost>repo</Text>
      </span>
    );

  // The full name is for screen readers. It starts with the visible text, so
  // voice control ("click repo") still finds the link.
  return (
    <a className="tag" href={href}>
      repo
      <span className="sr-only">
        {' '}
        {t.before} {tool} {t.after}
      </span>
    </a>
  );
}

// One line of a list: a name, a note, and small tags after them. With an
// `href` it is a link, and the full stop comes to it (see lib/full-stop.tsx).
// `inside` marks a page on this site, which gets a different arrow. The hidden
// language has no real links, only their shape.
function Row({
  name,
  note,
  href,
  inside,
  ghost,
  children,
}: {
  name: string;
  note: string;
  href?: string;
  inside?: boolean;
  ghost: boolean;
  children?: React.ReactNode;
}) {
  const link = !!href && !ghost;
  const Entry = link ? 'a' : 'span';
  return (
    <li className="row">
      <Entry
        className="entry"
        href={link ? href : undefined}
        data-stop={link || undefined}
      >
        <span className="entry-name">
          <Text ghost={ghost}>{name}</Text>
          {href && <Stop />}
        </span>{' '}
        <span className="entry-note">
          <Text ghost={ghost}>{note}</Text>
          {href && (
            <span
              className={inside ? 'entry-arrow inside' : 'entry-arrow'}
              aria-hidden="true"
            />
          )}
        </span>
      </Entry>
      {children && <span className="tags">{children}</span>}
    </li>
  );
}

const localeOf = (path: string): Locale =>
  path.startsWith(copy.pt.path) ? 'pt' : 'en';

export function Home({ locale: initial }: { locale: Locale }) {
  const [locale, setLocale] = useState(initial);
  const latest = useRef<ViewTransition>(undefined);
  // The language asked for last. An animated switch shows it a moment later.
  const wanted = useRef(initial);
  const t = copy[locale];

  // Swap the language in place, with an animation, and update the address.
  // Each language still has its own page for links, reloads and search.
  function switchTo(next: Locale) {
    wanted.current = next;
    const update = () => {
      flushSync(() => setLocale(next));
      document.documentElement.lang = copy[next].lang;
      document.title = copy[next].title;
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute('content', copy[next].description);
      // Phones share this address, so it must match the language on show.
      document
        .querySelector('link[rel="canonical"]')
        ?.setAttribute('href', new URL(copy[next].path, site.url).href);
    };
    if (!document.startViewTransition || prefersStill()) return update();
    const root = document.documentElement;
    root.classList.add('lang-switching');
    const transition = document.startViewTransition(update);
    latest.current = transition;
    keepClicks(transition);
    transition.ready.catch(() => {});
    transition.finished.finally(() => {
      // A newer switch still needs the class.
      if (latest.current === transition)
        root.classList.remove('lang-switching');
    });
  }

  function onSwitch(event: React.MouseEvent<HTMLAnchorElement>) {
    // Let the browser handle new-tab and similar clicks.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    const next = localeOf(t.switchTo.href);
    if (next === wanted.current) return;
    history.pushState({ locale: next }, '', copy[next].path);
    switchTo(next);
  }

  // Back and forward between the two languages.
  useEffect(() => {
    function onPop() {
      const next = localeOf(location.pathname);
      if (next !== wanted.current) switchTo(next);
    }
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  });

  return (
    <>
      <div className="page">
        <header className="bar">
          <span>{site.name.toLowerCase()}</span>
          <div className="bar-links" style={part('bar-links')}>
            <a href={t.work.href}>{t.work.label}</a>
            <a
              href={t.switchTo.href}
              onClick={onSwitch}
              hrefLang={t.switchTo.lang}
              lang={t.switchTo.lang}
            >
              {t.switchTo.short}
              <span className="sr-only"> {t.switchTo.label}</span>
            </a>
            <ThemeToggle labels={t.theme} />
          </div>
        </header>

        <main className="main">
          <section className="intro">
            <h1 className="name" style={part('name')}>
              {site.handle}
              <span className="dot">.</span>
            </h1>
            <p className="role" style={part('role')}>
              <Both locale={locale} text={(l) => copy[l].role} />
            </p>
            <p className="mail" style={part('mail')}>
              <a href={`mailto:${email}`}>{email}</a>
              <Both locale={locale}>
                {(l, ghost) => (
                  <CopyTag
                    text={email}
                    label={copy[l].email.copy}
                    copied={copy[l].email.copied}
                    name={`${copy[l].email.label} ${email}`}
                    ghost={ghost}
                  />
                )}
              </Both>
            </p>
          </section>

          <a className="studio" href={studio.href} style={part('studio')}>
            <span className="studio-logo">
              {/* Plain images: the static export has no image optimiser. The
                  panel is the opposite of the page, so black shows on dark. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="on-dark"
                src="/dobrigado/dobrigado-logo-ink.svg"
                alt={studio.name}
                width={520}
                height={90}
              />
              {/* Not lazy: lazy loading starts the download late, and the logo
                  then pops in after the page has drawn. The file is small. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="on-light"
                src="/dobrigado/dobrigado-logo-white.svg"
                alt={studio.name}
                width={520}
                height={90}
              />
            </span>
            <span className="studio-note">
              <Both locale={locale} text={(l) => copy[l].studioNote} />
            </span>
            <span className="studio-arrow" aria-hidden="true">
              <svg
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.25"
              >
                <path d="M1 21 20.5 1.5M4 1.5h16.5V18" />
              </svg>
            </span>
          </a>

          {/* Each list swaps at once. Each language lays out on its own, so a
              note that wraps in one language never leaves a blank line in the
              middle of the other. */}
          <section className="section" id="work" style={part('work')}>
            <h2 className="label">
              <Both locale={locale} text={(l) => copy[l].work.label} />
            </h2>
            <Both locale={locale} block>
              {(l, ghost) => (
                <>
                  <div className="work-lines">
                    {copy[l].work.lines.map((line) => (
                      <p key={line}>
                        <Marked ghost={ghost}>{line}</Marked>
                      </p>
                    ))}
                  </div>
                  <p className="work-fine">
                    <Text ghost={ghost}>{copy[l].work.stack}</Text>
                  </p>
                  <p className="work-fine">
                    <Text ghost={ghost}>{`${copy[l].work.sample} `}</Text>
                    <SampleLink ghost={ghost} />
                  </p>
                </>
              )}
            </Both>
          </section>

          <section className="section" style={part('projects')}>
            <h2 className="label">
              <Both locale={locale} text={(l) => copy[l].projectsLabel} />
            </h2>
            <Both locale={locale} block>
              {(l, ghost) => (
                <ul className="rows">
                  {projects.map((project) => (
                    <Row
                      key={project.name}
                      name={project.name}
                      note={project.note[l]}
                      href={project.href}
                      ghost={ghost}
                    />
                  ))}
                </ul>
              )}
            </Both>
          </section>

          <section className="section" style={part('tools')}>
            <h2 className="label">
              <Both locale={locale} text={(l) => copy[l].toolsLabel} />
            </h2>
            <Both locale={locale} block>
              {(l, ghost) => (
                <ul className="rows rows-small">
                  {tools.map((tool) => (
                    <Row
                      key={tool.name}
                      name={tool.name}
                      note={tool.note[l]}
                      href={toolPath(l, tool.slug)}
                      inside
                      ghost={ghost}
                    >
                      {tool.install && (
                        <CopyTag
                          className="brew"
                          text={tool.install}
                          label={copy[l].install.copy}
                          copied={copy[l].install.copied}
                          name={`${copy[l].install.label} ${tool.name}: ${tool.install}`}
                          ghost={ghost}
                        />
                      )}
                      <Repo
                        href={tool.repo}
                        tool={tool.name}
                        locale={l}
                        ghost={ghost}
                      />
                    </Row>
                  ))}
                </ul>
              )}
            </Both>
          </section>
        </main>

        <footer className="foot" style={part('foot')}>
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
