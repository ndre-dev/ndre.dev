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
  work: {
    label: string;
    href: string;
    // Words between asterisks stand out.
    lines: string[];
    stack: string;
    sample: string;
  };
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
    description: `${site.name}, senior Shopify engineer in Manchester. Themes, custom apps, integrations and React Native. Available for permanent or contract work.`,
    studioNote: 'my studio. shopify stores, apps and integrations',
    linksLabel: 'Links',
    work: {
      label: 'work',
      href: '/#work',
      lines: [
        '*six years building shopify themes, custom apps and integrations.* i was *technical lead and sole developer* for a uk retail group with eight stores.',
        'i built a *react native shopping app* and released it to real shoppers on ios and android, from one codebase. i also moved four stores from woocommerce to shopify. earlier, 30+ client stores at an agency.',
        '*available now for permanent or contract work*, remote or hybrid from manchester.',
      ],
      stack:
        'works with liquid, online store 2.0, shopify functions, the graphql admin api, hydrogen, typescript, react, react native, node.js, postgres and aws',
      sample: 'code sample:',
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
    tagline: 'cria coisas',
    location: 'manchester, reino unido',
    title: `${site.name} · dev Shopify sênior em Manchester`,
    description: `${site.name}, dev Shopify sênior em Manchester. Temas, apps sob medida, integrações e React Native. Disponível para emprego fixo ou contratos.`,
    studioNote: 'meu estúdio. lojas, apps e integrações shopify',
    linksLabel: 'Links',
    work: {
      label: 'trabalho',
      href: '/pt-br#work',
      lines: [
        '*seis anos criando temas, apps sob medida e integrações shopify.* fui *líder técnico e único dev* de um grupo de varejo britânico com oito lojas.',
        'criei um *app de compras em react native* e lancei para clientes reais no ios e no android, com uma única base de código. também migrei quatro lojas do woocommerce para o shopify. antes, 30+ lojas de clientes em uma agência.',
        '*disponível agora para emprego fixo ou contratos*, remoto ou híbrido em manchester.',
      ],
      stack:
        'trabalha com liquid, online store 2.0, shopify functions, graphql admin api, hydrogen, typescript, react, react native, node.js, postgres e aws',
      sample: 'código de exemplo:',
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
      en: 'open-source voice, screen sharing and chat. co-built, 1,200+ commits',
      pt: 'voz, tela e chat, open source. feito em parceria, 1.200+ commits',
    },
    href: 'https://pqp.gg',
  },
];

// The public code sample, linked in the work section.
export const sample = {
  name: 'shopify-order-sync-aws',
  href: 'https://github.com/ndre-dev/shopify-order-sync-aws',
};
