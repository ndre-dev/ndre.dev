// The small tools, shown in a quieter list under the projects on the home
// page. Each one also has its own page, in English and Brazilian Portuguese.

import { copy, type Locale } from '@/lib/site';

type Text = Record<Locale, string>;

export type Tool = {
  slug: string;
  // Lower case in the lists, like the rest of the page.
  name: string;
  // The app's own name, for page titles and search engines.
  title: string;
  // The page title and the description that search engines show. Keep the
  // title under 60 characters and the description under 155.
  search: Record<Locale, { title: string; description: string }>;
  // The short line in the home page list, lower case like the rest of it.
  note: Text;
  // Paragraphs at the top of the tool page.
  about: Record<Locale, string[]>;
  // Shown with a copy button, on the home page and the tool page.
  install?: string;
  // Numbered steps, for tools Homebrew cannot install.
  steps?: Record<Locale, string[]>;
  needs: Text;
  repo: string;
  // A retina screenshot, drawn at half its pixel size.
  shot: { src: string; width: number; height: number; alt: Text };
  // A silent demo that plays in place of the screenshot, at the same size. The
  // screenshot must be its first frame.
  video?: { src: string; alt: Text };
  // For search engines.
  category: string;
  platform: string;
};

export const tools: Tool[] = [
  {
    slug: 'stow',
    name: 'stow',
    title: 'Stow',
    search: {
      en: {
        title: 'Stow: sort a messy Mac Desktop into folders',
        description:
          'Stow sorts the loose files on your Mac Desktop into folders. It reads them on your Mac, shows you the result first, and has undo. Free.',
      },
      pt: {
        title: 'Stow: organize a Mesa do Mac em pastas',
        description:
          'O Stow organiza os arquivos soltos da Mesa do Mac em pastas. Lê tudo no próprio Mac, mostra o resultado antes e dá para desfazer. Grátis.',
      },
    },
    note: {
      en: 'sorts a messy desktop into folders',
      pt: 'organiza a mesa do mac em pastas',
    },
    about: {
      en: [
        "Stow sorts the loose files on your Desktop into folders. Apple's on-device model reads what is in each file, so scan0003.pdf can go to Money because it is a water bill.",
        'A dry run shows your Desktop now, beside your Desktop after a sort. Nothing moves until you say so, and undo puts the files back.',
        'Your files stay on your Mac. There is no account, no tracking and no network code.',
      ],
      pt: [
        'O Stow organiza em pastas os arquivos soltos da sua Mesa. O modelo da Apple que roda no próprio Mac lê cada arquivo, então o scan0003.pdf pode ir para Money porque é uma conta de água.',
        'Uma simulação mostra a sua Mesa agora, ao lado de como ela ficaria. Nada sai do lugar até você mandar, e dá para desfazer e pôr os arquivos de volta.',
        'Seus arquivos ficam no seu Mac. Sem conta, sem rastreamento e sem código de rede. O app é só em inglês.',
      ],
    },
    install: 'brew install ndre-dev/tap/stow-app',
    needs: {
      en: 'macOS 27 and Apple Silicon. Without Apple Intelligence, Stow can only sort by kind of file.',
      pt: 'macOS 27 e Apple Silicon. Sem a Apple Intelligence, o Stow só organiza por tipo de arquivo.',
    },
    repo: 'https://github.com/ndre-dev/Stow',
    shot: {
      src: '/tools/stow.webp',
      width: 1042,
      height: 804,
      alt: {
        en: 'A dry run in Stow: a Desktop with 20 loose files now, and most of them in folders after.',
        pt: 'Uma simulação no Stow: a Mesa com 20 arquivos soltos agora e, depois, a maioria deles em pastas.',
      },
    },
    video: {
      src: '/tools/stow.mp4',
      alt: {
        en: 'Silent demo: a dry run in Stow. The Desktop now, with 20 loose files, is beside the Desktop after a sort. A slider goes from Balanced to Specific to Broad, and the new folders change from subjects, to smaller subjects, to kinds of file.',
        pt: 'Demo sem som: uma simulação no Stow. A Mesa agora, com 20 arquivos soltos, está ao lado de como ficaria. Um controle vai de Balanced a Specific e a Broad, e as novas pastas mudam de assuntos para assuntos menores e para tipos de arquivo.',
      },
    },
    category: 'UtilitiesApplication',
    platform: 'macOS 27 or later',
  },
  {
    slug: 'trickle',
    name: 'trickle',
    title: 'Trickle',
    search: {
      en: {
        title: 'Trickle: MacBook charging watts in the menu bar',
        description:
          'See how many watts your MacBook is charging at, live in the menu bar. Trickle warns you when the charger is not keeping up. Free, for macOS.',
      },
      pt: {
        title: 'Trickle: watts de carga do MacBook na barra de menus',
        description:
          'Veja quantos watts o seu MacBook está recebendo, ao vivo na barra de menus. O Trickle avisa quando o carregador não dá conta. Grátis, para macOS.',
      },
    },
    note: {
      en: 'charging wattage in the menu bar',
      pt: 'watts de carga na barra de menus',
    },
    about: {
      en: [
        'Trickle shows the wattage your MacBook is charging at, live in the menu bar. It tells you when the charger is not keeping up, and it hides when the Mac is not charging.',
        'Click it to see how the power splits between the Mac, the charger and the battery. There is no settings window, no Dock icon and no network access.',
      ],
      pt: [
        'O Trickle mostra quantos watts o seu MacBook está recebendo, ao vivo na barra de menus. Ele avisa quando o carregador não dá conta e some quando o Mac não está carregando.',
        'Clique nele para ver como a energia se divide entre o Mac, o carregador e a bateria. Sem janela de ajustes, sem ícone no Dock e sem acesso à rede.',
      ],
    },
    install: 'brew install ndre-dev/tap/trickle',
    needs: {
      en: 'macOS 12 Monterey or later. The charger and Mac figures need Apple Silicon.',
      pt: 'macOS 12 Monterey ou mais recente. Os números do carregador e do Mac precisam de Apple Silicon.',
    },
    repo: 'https://github.com/ndre-dev/Trickle',
    shot: {
      src: '/tools/trickle.webp',
      width: 830,
      height: 650,
      alt: {
        en: 'Trickle in the menu bar, with its menu open.',
        pt: 'O Trickle na barra de menus, com o menu aberto.',
      },
    },
    category: 'UtilitiesApplication',
    platform: 'macOS 12 or later',
  },
  {
    slug: 'glance',
    name: 'glance',
    title: 'Glance',
    search: {
      en: {
        title: 'Glance: GitHub screenshots in a modal, for Firefox',
        description:
          'Glance opens GitHub pull request and issue screenshots in a modal, not a new tab, so you keep your place. Free, for Firefox and Zen.',
      },
      pt: {
        title: 'Glance: screenshots do GitHub num modal, para Firefox',
        description:
          'O Glance abre os screenshots de pull requests e issues do GitHub num modal, sem abrir outra aba. Grátis, para Firefox e Zen.',
      },
    },
    note: {
      en: 'pr screenshots in a modal, for firefox',
      pt: 'screenshots de pr num modal, firefox',
    },
    about: {
      en: [
        'On GitHub, a screenshot in a pull request or issue opens in a new tab. Glance opens it in a modal instead, so the page stays where it is.',
        'Arrow keys move between the screenshots in a comment, and Escape closes the modal. There are no settings and no accounts, and it sends nothing anywhere.',
      ],
      pt: [
        'No GitHub, um screenshot num pull request ou issue abre numa nova aba. O Glance abre a imagem num modal, e a página fica onde está.',
        'As setas do teclado passam pelos screenshots de um comentário, e o Esc fecha o modal. Sem ajustes, sem contas, e nada é enviado a lugar nenhum.',
      ],
    },
    steps: {
      en: [
        'Download Glance.xpi from the latest release.',
        'In about:addons, open the gear menu, choose Install Add-on From File and pick the file.',
        'Reload any GitHub tabs that are already open.',
      ],
      pt: [
        'Baixe o Glance.xpi da versão mais recente.',
        'Em about:addons, abra o menu da engrenagem, escolha Instalar extensão a partir de arquivo e selecione o arquivo.',
        'Recarregue as abas do GitHub que já estiverem abertas.',
      ],
    },
    needs: {
      en: 'Firefox 142 or later, or Zen.',
      pt: 'Firefox 142 ou mais recente, ou Zen.',
    },
    repo: 'https://github.com/ndre-dev/Glance',
    shot: {
      src: '/tools/glance.webp',
      width: 1042,
      height: 804,
      alt: {
        en: 'A pull request screenshot open in the Glance modal on GitHub.',
        pt: 'Um screenshot de pull request aberto no modal do Glance, no GitHub.',
      },
    },
    video: {
      src: '/tools/glance.mp4',
      alt: {
        en: 'Silent demo: a click on a screenshot in a GitHub pull request opens it in the Glance modal. The arrow shows the next one. The close button goes back to the same place on the page.',
        pt: 'Demo sem som: um clique num screenshot de um pull request do GitHub abre a imagem no modal do Glance. A seta mostra a próxima. O botão de fechar volta para o mesmo lugar da página.',
      },
    },
    category: 'BrowserApplication',
    platform: 'Firefox',
  },
];

// Labels on the tool pages.
export const toolCopy: Record<
  Locale,
  {
    install: string;
    needs: string;
    links: string;
    source: string;
    releases: string;
    other: string;
    copy: string;
    copied: string;
    copyLabel: string;
    play: string;
    pause: string;
    video: string;
    home: string;
  }
> = {
  en: {
    install: 'install',
    needs: 'needs',
    links: 'links',
    source: 'source on github',
    releases: 'releases',
    other:
      'Homebrew installs the app and lets it open straight away. You can also build it from source or download the latest release. macOS blocks the downloaded app the first time, because Apple has not notarised it. To allow it, go to System Settings, Privacy & Security, and click Open Anyway.',
    copy: 'copy',
    copied: 'copied',
    copyLabel: 'Copy the install command',
    play: 'play',
    pause: 'pause',
    video: 'the demo',
    home: 'Back to the home page',
  },
  pt: {
    install: 'instalar',
    needs: 'precisa de',
    links: 'links',
    source: 'código no github',
    releases: 'versões',
    other:
      'O Homebrew instala o app e deixa ele abrir na hora. Você também pode compilar o código ou baixar a versão mais recente. O macOS bloqueia o app baixado na primeira vez, porque a Apple ainda não o notarizou. Para liberar, vá em Ajustes do Sistema, Privacidade e Segurança, e clique em Abrir Mesmo Assim.',
    copy: 'copiar',
    copied: 'copiado',
    copyLabel: 'Copiar o comando de instalação',
    play: 'reproduzir',
    pause: 'pausar',
    video: 'a demo',
    home: 'Voltar para a página inicial',
  },
};

export const toolPath = (locale: Locale, slug: string) =>
  locale === 'en' ? `/${slug}` : `${copy.pt.path}/${slug}`;

export const findTool = (slug: string) =>
  tools.find((tool) => tool.slug === slug);
