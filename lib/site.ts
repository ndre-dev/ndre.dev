// Everything the page says lives here, in English and Brazilian Portuguese.
// Keep past and current employers and their clients generic: name no
// agencies, contracts or client brands, in either language.

export type Locale = 'en' | 'pt';

export const site = {
  url: 'https://ndre.dev',
  name: 'Andre Guglielmi',
  handle: 'andre',
};

type Copy = {
  lang: string;
  path: string;
  ogLocale: string;
  role: string;
  tagline: string;
  location: string;
  title: string;
  description: string;
  studioNote: string;
  linksLabel: string;
  work: { label: string; href: string; intro: string };
  projectsLabel: string;
  toolsLabel: string;
  email: { copy: string; copied: string; label: string };
  install: { copied: string; label: string };
  repo: { before: string; after: string };
  theme: { toLight: string; toDark: string };
  switchTo: { label: string; short: string; lang: string; href: string };
};

export const copy: Record<Locale, Copy> = {
  en: {
    lang: 'en',
    path: '/',
    ogLocale: 'en_GB',
    role: 'senior shopify engineer in manchester',
    tagline: 'makes things',
    location: 'manchester, uk',
    title: `${site.name} · senior Shopify engineer in Manchester`,
    description: `${site.name}, senior Shopify engineer in Manchester. Runs Dobrigado, a Shopify studio.`,
    studioNote: 'my studio. shopify stores, apps and integrations',
    linksLabel: 'Links',
    work: {
      label: 'work',
      href: '/#work',
      intro:
        'six years building shopify themes, custom apps and integrations, at agencies and in-house',
    },
    projectsLabel: 'projects',
    toolsLabel: 'small tools',
    email: { copy: 'copy', copied: 'copied', label: 'Copy' },
    install: {
      copied: 'copied',
      label: 'Copy the install command for',
    },
    repo: { before: 'Source code for', after: 'on GitHub' },
    theme: { toLight: 'light', toDark: 'dark' },
    switchTo: {
      label: 'Português',
      short: 'pt',
      lang: 'pt-BR',
      href: '/pt-br',
    },
  },
  pt: {
    lang: 'pt-BR',
    path: '/pt-br',
    ogLocale: 'pt_BR',
    role: 'dev shopify sênior em manchester',
    tagline: 'faz coisas',
    location: 'manchester, reino unido',
    title: `${site.name} · dev Shopify sênior em Manchester`,
    description: `${site.name}, dev Shopify sênior em Manchester. À frente da Dobrigado, um estúdio de Shopify.`,
    studioNote: 'meu estúdio. lojas, apps e integrações shopify',
    linksLabel: 'Links',
    work: {
      label: 'trabalho',
      href: '/pt-br#work',
      intro:
        'seis anos criando temas, apps sob medida e integrações shopify, em agências e equipes internas',
    },
    projectsLabel: 'projetos',
    toolsLabel: 'ferramentas',
    email: { copy: 'copiar', copied: 'copiado', label: 'Copiar' },
    install: {
      copied: 'copiado',
      label: 'Copiar o comando de instalação do',
    },
    repo: { before: 'Código do', after: 'no GitHub' },
    theme: { toLight: 'claro', toDark: 'escuro' },
    switchTo: { label: 'English', short: 'en', lang: 'en', href: '/' },
  },
};

type Link = { label: string; short: string; href: string };

// LinkedIn shows once its URL is set. X can join later.
const linkedin = 'https://www.linkedin.com/in/andreguglielmi';

// Andre's own address on this domain. Shown under his name and in the footer.
export const email = 'a@ndre.dev';

// Shown in the footer, in this order.
export const links: Link[] = [
  { label: email, short: 'email', href: `mailto:${email}` },
  { label: 'GitHub', short: 'gh', href: 'https://github.com/ndre-dev' },
  { label: 'LinkedIn', short: 'in', href: linkedin },
].filter((link) => link.href);

export const studio = {
  name: 'Dobrigado',
  href: 'https://www.dobrigado.com',
};

// What Andre is working on now. Names stay the same in both languages; only
// the notes change.
export type Project = {
  name: string;
  note: Record<Locale, string>;
  href: string;
};

export const projects: Project[] = [
  {
    name: 'pqp',
    note: {
      en: 'open-source voice and text chat',
      pt: 'chat de voz e texto open source',
    },
    href: 'https://pqp.gg',
  },
];

// What Andre has done. Facts only: no employers, clients, dates or job titles
// held elsewhere. An entry with an `href` is a link.
type Work = {
  name: Record<Locale, string>;
  note: Record<Locale, string>;
  href?: string;
};

const sample = 'shopify-order-sync-aws';

export const work: Work[] = [
  {
    name: { en: 'eight stores', pt: 'oito lojas' },
    note: {
      en: 'most recently, technical lead and sole developer for a uk retail group',
      pt: 'mais recentemente, líder técnico e único dev de um grupo de varejo britânico',
    },
  },
  {
    name: { en: 'four migrations', pt: 'quatro migrações' },
    note: {
      en: 'woocommerce stores moved to shopify',
      pt: 'lojas que saíram do woocommerce para o shopify',
    },
  },
  {
    name: { en: 'operations dashboard', pt: 'painel de operações' },
    note: {
      en: 'node.js and postgres, kept in sync by webhooks',
      pt: 'node.js e postgres, sincronizado por webhooks',
    },
  },
  {
    name: { en: 'shopping apps', pt: 'apps de compras' },
    note: {
      en: 'ios and android, from one react native codebase',
      pt: 'ios e android, com um só código em react native',
    },
  },
  {
    name: { en: '30+ client stores', pt: '30+ lojas de clientes' },
    note: {
      en: 'at agencies, where i also mentored junior developers',
      pt: 'em agências, onde também orientei devs juniores',
    },
  },
  {
    name: { en: 'works with', pt: 'trabalha com' },
    note: {
      en: 'liquid, online store 2.0, shopify functions, the graphql admin api, hydrogen, typescript, react, react native, node.js, postgres and aws',
      pt: 'liquid, online store 2.0, shopify functions, graphql admin api, hydrogen, typescript, react, react native, node.js, postgres e aws',
    },
  },
  {
    name: { en: sample, pt: sample },
    note: {
      en: 'a public code sample, on github',
      pt: 'código de exemplo, público no github',
    },
    href: `https://github.com/ndre-dev/${sample}`,
  },
];
