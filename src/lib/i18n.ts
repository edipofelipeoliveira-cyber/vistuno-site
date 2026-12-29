export type Locale =
  | 'pt-BR'
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
  | 'it'
  | 'ar'
  | 'tr'
  | 'hi'
  | 'ru';

export interface LocaleMeta {
  code: Locale;
  short: string;
  label: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LOCALES: LocaleMeta[] = [
  { code: 'pt-BR', short: 'PT', label: 'Português (Brasil)', dir: 'ltr' },
  { code: 'en', short: 'EN', label: 'English', dir: 'ltr' },
  { code: 'es', short: 'ES', label: 'Español', dir: 'ltr' },
  { code: 'fr', short: 'FR', label: 'Français', dir: 'ltr' },
  { code: 'de', short: 'DE', label: 'Deutsch', dir: 'ltr' },
  { code: 'it', short: 'IT', label: 'Italiano', dir: 'ltr' },
  { code: 'ar', short: 'AR', label: 'العربية', dir: 'rtl' },
  { code: 'tr', short: 'TR', label: 'Türkçe', dir: 'ltr' },
  { code: 'hi', short: 'HI', label: 'हिन्दी', dir: 'ltr' },
  { code: 'ru', short: 'RU', label: 'Русский', dir: 'ltr' },
];

export function detectBrowserLocale(): Locale {
  if (typeof navigator === 'undefined') return 'pt-BR';
  const raw = (navigator.language || 'pt-BR').toLowerCase();
  if (raw.startsWith('pt')) return 'pt-BR';
  if (raw.startsWith('es')) return 'es';
  if (raw.startsWith('fr')) return 'fr';
  if (raw.startsWith('de')) return 'de';
  if (raw.startsWith('it')) return 'it';
  if (raw.startsWith('ar')) return 'ar';
  if (raw.startsWith('tr')) return 'tr';
  if (raw.startsWith('hi')) return 'hi';
  if (raw.startsWith('ru')) return 'ru';
  return 'en';
}

export interface SiteCopy {
  nav: {
    features: string;
    screens: string;
    setup: string;
    modes: string;
    download: string;
    account: string;
    openWeb: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    disclaimer: string;
  };
  screens: {
    label: string;
    title: string;
    tabs: { id: string; label: string; src: string; caption: string }[];
  };
  features: {
    eyebrow: string;
    title: string;
    items: { tag: string; title: string; body: string }[];
  };
  setup: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: { num: string; title: string; desc: string }[];
  };
  modes: {
    eyebrow: string;
    title: string;
    subtitle: string;
    freeNotice: string;
    ctaWeb: string;
    ctaAccount: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: { q: string; a: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    name: string;
    email: string;
    category: string;
    message: string;
    send: string;
    sending: string;
    sent: string;
    categories: {
      waitlist: string;
      support: string;
      dmca: string;
      partnership: string;
    };
  };
  footer: {
    tagline: string;
    terms: string;
    privacy: string;
    deleteAccount: string;
    downloads: string;
    account: string;
    admin: string;
  };
}

const PT_COPY: SiteCopy = {
  nav: {
    features: 'Recursos',
    screens: 'Capturas',
    setup: 'Configurar',
    modes: 'Modos de Uso',
    download: 'Downloads',
    account: 'Minha Conta',
    openWeb: 'Abrir Web App',
  },
  hero: {
    eyebrow: 'Reprodutor Independente • Zero Anúncios • 10 Idiomas',
    title: 'Sua TV. Suas listas.',
    titleAccent: 'Experiência de cinema.',
    subtitle:
      'O VISTUNO transforma suas playlists M3U e Xtream Codes em uma interface limpa, rápida em 120fps e desenhada para o controle remoto da sua Smart TV — com perfis isolados, VISTUNO KIDS com PIN, conta segura com 2FA e zero propagandas.',
    primaryCta: 'Abrir Web App',
    secondaryCta: 'Baixar / Configurar',
    disclaimer:
      'Aviso legal: o VISTUNO é exclusivamente um reprodutor de mídia. Não fornecemos, hospedamos nem vendemos canais, filmes, séries ou listas IPTV.',
  },
  screens: {
    label: 'Interface Real do Aplicativo',
    title: 'Projetado para a tela grande — sem poluição visual',
    tabs: [
      { id: 'home', label: 'Início', src: '/screenshots/vistuno-home-demo.jpg', caption: 'Tela inicial limpa em 16:9 com barra flutuante minimalista e foco D-Pad em destaque.' },
      { id: 'player', label: 'Player & Buffer', src: '/screenshots/vistuno-player-demo.jpg', caption: 'Player sem poluição no topo: controles centralizados, qualidade, áudio, legendas e 5 níveis de buffer.' },
      { id: 'epg', label: 'TV ao Vivo & EPG', src: '/screenshots/vistuno-epg-demo.jpg', caption: 'Guia de programação EPG 24h automático, agrupamento de sinais e visualização direta.' },
      { id: 'kids', label: 'Espaço Infantil', src: '/screenshots/vistuno-kids-demo.jpg', caption: 'Ambiente infantil separado com cenários próprios, filtros em 3 níveis e saída travada por PIN.' },
    ],
  },
  features: {
    eyebrow: 'Engenharia pensada para TV',
    title: 'Tudo que falta nos players comuns — sem anúncios intrusivos',
    items: [
      {
        tag: 'Controle Remoto Multi-TV',
        title: 'D-Pad 120fps, Remapeamento e Clique e Segure',
        body: 'Funciona nativamente em Android TV, Google TV, Fire TV, Mi Box, Samsung e LG. Segure OK em qualquer filme, série ou canal para abrir o menu rápido ancorado no card — e remapeie qualquer botão nas configurações.',
      },
      {
        tag: 'Player Cinema em 2 Camadas',
        title: 'Tela 100% limpa + Buffer Antitravamento',
        body: 'Nenhum botão poluindo o topo do vídeo. Aperte ↓ uma vez para linha do tempo e Play/Pause; aperte ↓ mais uma vez para revelar Qualidade, Áudio & Saída, Legendas, 5 níveis de Buffer (6s a 120s) e Player Externo.',
      },
      {
        tag: 'Família & Segurança',
        title: 'VISTUNO KIDS + Controle Parental Global',
        body: 'Um ambiente infantil dedicado com 4 mundos ilustrados, filtro rigoroso em 3 níveis, bloqueio de categorias +18/Terror, histórico 100% isolado e saída travada por PIN de 4 dígitos.',
      },
      {
        tag: 'Organização & Guia TV',
        title: 'EPG Automático 24h, Multi-Tela e Agrupamento',
        body: 'Atualiza o Guia de Programação (EPG) automaticamente a cada 24h em cache local, agrupa sinais repetidos (4K/FHD/HD/SD) em um único card e permite assistir até 4 canais ao vivo ao mesmo tempo na Multi-Tela.',
      },
    ],
  },
  setup: {
    eyebrow: 'Comece em 60 segundos',
    title: 'Como conectar sua própria lista',
    subtitle: 'Compatível com Xtream Codes API, links M3U / M3U8, arquivos locais e guias XMLTV.',
    steps: [
      { num: '01', title: 'Instale ou abra o VISTUNO', desc: 'Use direto no navegador pelo Web App ou instale o APK na sua Android TV, Google TV ou Fire TV.' },
      { num: '02', title: 'Use sem conta ou crie sua conta grátis', desc: 'Aceite os Termos de Uso e escolha testar imediatamente como visitante ou criar conta gratuita com 5 dias completos e proteção 2FA.' },
      { num: '03', title: 'Conecte sua lista e assista sem anúncios', desc: 'Informe Xtream Codes ou link M3U, organize até 3 perfis isolados e aproveite o EPG 24h e o player cinema.' },
    ],
  },
  modes: {
    eyebrow: 'Acesso transparente • Sem cobranças na v1.0',
    title: 'Compare os modos de uso do reprodutor',
    subtitle:
      'Você não é obrigado a criar conta para testar o VISTUNO. Criando uma conta gratuita (sem cartão), todos os recursos avançados são liberados pelo período de avaliação de 5 dias.',
    freeNotice:
      'Fase v1.0 100% gratuita e sem cobranças ativas. O VISTUNO nunca inclui canais, filmes ou listas IPTV.',
    ctaWeb: 'Abrir Web App Agora',
    ctaAccount: 'Criar Conta Grátis (5 dias)',
  },
  faq: {
    eyebrow: 'Perguntas Frequentes',
    title: 'Transparência total antes de instalar',
    items: [
      {
        q: 'O VISTUNO já vem com canais, filmes ou séries?',
        a: 'Não. O VISTUNO é 100% um reprodutor de mídia (como VLC ou TiviMate). Você precisa conectar sua própria playlist M3U/Xtream Codes legalmente adquirida ou de domínio público.',
      },
      {
        q: 'Preciso criar conta ou cadastrar cartão para usar?',
        a: 'Não. Você pode usar imediatamente no modo visitante sem conta (1 lista, 1 perfil) ou criar uma conta gratuita sem cartão para liberar todos os recursos durante o período de 5 dias.',
      },
      {
        q: 'Minhas listas e senhas de IPTV ficam salvas nos servidores do VISTUNO?',
        a: 'Não. Suas playlists, histórico e favoritos ficam armazenados localmente no seu dispositivo. A conta VISTUNO guarda apenas identificação, segurança 2FA e validação anti-adulteração do modo de uso.',
      },
      {
        q: 'Como posso excluir minha conta e todos os meus dados?',
        a: 'A qualquer momento pela página dedicada /excluir-conta ou dentro de Configurações → Conta & Segurança no aplicativo.',
      },
    ],
  },
  contact: {
    eyebrow: 'Suporte, Lista de Espera & DMCA',
    title: 'Fale com a equipe VISTUNO',
    subtitle: 'Entre na lista de espera do APK / iOS, tire dúvidas técnicas ou registre uma notificação de direitos autorais (DMCA).',
    name: 'Seu nome',
    email: 'Seu e-mail',
    category: 'Assunto',
    message: 'Mensagem',
    send: 'Enviar mensagem',
    sending: 'Enviando...',
    sent: 'Mensagem recebida com sucesso! Nossa equipe registrou seu envio.',
    categories: {
      waitlist: 'Lista de Espera (APK Android TV / iOS)',
      support: 'Suporte Técnico',
      dmca: 'Notificação de Direitos Autorais (DMCA)',
      partnership: 'Parceria / Contato',
    },
  },
  footer: {
    tagline: 'Reprodutor de mídia independente e livre de anúncios. Não fornecemos nem hospedamos nenhum conteúdo audiovisual.',
    terms: 'Termos de Uso',
    privacy: 'Política de Privacidade',
    deleteAccount: 'Excluir Conta & Dados',
    downloads: 'Downloads & Releases',
    account: 'Conta & 2FA',
    admin: 'Painel Admin',
  },
};

const EN_COPY: SiteCopy = {
  nav: {
    features: 'Features',
    screens: 'Screenshots',
    setup: 'Setup',
    modes: 'Access Modes',
    download: 'Downloads',
    account: 'Account',
    openWeb: 'Launch Web App',
  },
  hero: {
    eyebrow: 'Independent Media Player • Zero Ads • 10 Languages',
    title: 'Your TV. Your playlists.',
    titleAccent: 'Cinema-grade control.',
    subtitle:
      'VISTUNO turns your own M3U and Xtream Codes playlists into a fast 120fps living-room interface built for TV remotes — with isolated profiles, PIN-locked VISTUNO KIDS, 2FA account protection, and zero ads.',
    primaryCta: 'Launch Web App',
    secondaryCta: 'Download / Setup',
    disclaimer:
      'Legal notice: VISTUNO is strictly a media player. We do not provide, host, or sell any TV channels, movies, series, or IPTV playlists.',
  },
  screens: {
    label: 'Real Application Interface',
    title: 'Built for the living-room screen — zero clutter',
    tabs: [
      { id: 'home', label: 'Home', src: '/screenshots/vistuno-home-demo.jpg', caption: 'Clean 16:9 widescreen interface with minimal floating bar and D-Pad focus.' },
      { id: 'player', label: 'Player & Buffer', src: '/screenshots/vistuno-player-demo.jpg', caption: 'Zero top-bar clutter: centered playback controls, quality, audio, subtitles, and 5 buffer presets.' },
      { id: 'epg', label: 'Live TV & EPG', src: '/screenshots/vistuno-epg-demo.jpg', caption: 'Automatic 24h XMLTV EPG guide, channel grouping, and instant live preview.' },
      { id: 'kids', label: 'Kids Space', src: '/screenshots/vistuno-kids-demo.jpg', caption: 'Dedicated kid-safe space with illustrated scenes, 3-level filtering, and PIN exit lock.' },
    ],
  },
  features: {
    eyebrow: 'Engineered for TV',
    title: 'Everything standard IPTV players miss — with zero ads',
    items: [
      {
        tag: 'Multi-TV Remote Engine',
        title: '120fps D-Pad, Remapping & Press-and-Hold',
        body: 'Works natively across Android TV, Google TV, Fire TV, Mi Box, Samsung, and LG. Hold OK on any card to open a compact quick-action menu — and remap any key inside Settings.',
      },
      {
        tag: '2-Layer Cinema Player',
        title: 'Clean Video + Anti-Stutter Buffer Presets',
        body: 'Zero top-bar clutter. Press ↓ once for timeline and Play/Pause; press ↓ again to reveal Quality, Audio & Output, Subtitles, 5 Buffer presets (6s to 120s), and External Player.',
      },
      {
        tag: 'Family & Safety',
        title: 'VISTUNO KIDS + Global Parental PIN',
        body: 'A dedicated kids environment with 4 illustrated worlds, 3-tier filtering, +18/Horror category lock, 100% isolated watch memory, and mandatory 4-digit PIN exit lock.',
      },
      {
        tag: 'EPG & Multi-View',
        title: 'Auto 24h EPG, Multi-View & Smart Grouping',
        body: 'Refreshes EPG locally every 24h, merges duplicate 4K/FHD/HD/SD feeds into a single card, and plays up to 4 live channels simultaneously in Multi-View.',
      },
    ],
  },
  setup: {
    eyebrow: 'Ready in 60 seconds',
    title: 'How to connect your own playlist',
    subtitle: 'Supports Xtream Codes API, M3U / M3U8 URLs, local files, and XMLTV EPG.',
    steps: [
      { num: '01', title: 'Launch or install VISTUNO', desc: 'Open directly in your browser via Web App or install the Android TV / Fire TV APK.' },
      { num: '02', title: 'Start as guest or create a free account', desc: 'Accept the Terms of Use and test immediately without an account, or sign up free for the 5-day full trial with 2FA.' },
      { num: '03', title: 'Add your list & watch ad-free', desc: 'Connect Xtream Codes or M3U, set up isolated profiles, and enjoy 24h EPG and cinema playback.' },
    ],
  },
  modes: {
    eyebrow: 'Transparent Access • Free v1.0 Phase',
    title: 'Compare player access modes',
    subtitle:
      'No account is required to start watching your own playlists. Creating a free account (no credit card) unlocks every advanced feature for a 5-day full evaluation.',
    freeNotice: 'v1.0 launch phase is 100% free with no active billing. VISTUNO never includes channels or playlists.',
    ctaWeb: 'Launch Web App Now',
    ctaAccount: 'Create Free Account (5 days)',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Clear answers before you install',
    items: [
      { q: 'Does VISTUNO include channels, movies, or playlists?', a: 'No. VISTUNO is strictly a standalone media player. You must supply your own legally authorized M3U or Xtream Codes playlist.' },
      { q: 'Do I need an account or credit card?', a: 'No. You can use guest mode immediately (1 playlist, 1 profile) or create a free account with no card for 5 full days of every feature.' },
      { q: 'Are my IPTV credentials stored on VISTUNO servers?', a: 'No. Your playlists, watch history, and favorites stay locally on your device. Your optional VISTUNO account only manages access state and 2FA security.' },
      { q: 'How can I delete my account and data?', a: 'Anytime via our dedicated /excluir-conta page or inside Settings → Account & Security.' },
    ],
  },
  contact: {
    eyebrow: 'Support, Waitlist & DMCA',
    title: 'Contact the VISTUNO team',
    subtitle: 'Join the Android TV APK / iOS waitlist, ask a technical question, or submit a copyright notice (DMCA).',
    name: 'Your name',
    email: 'Your email',
    category: 'Topic',
    message: 'Message',
    send: 'Send message',
    sending: 'Sending...',
    sent: 'Message received! Our team has logged your request.',
    categories: {
      waitlist: 'Waitlist (Android TV APK / iOS)',
      support: 'Technical Support',
      dmca: 'Copyright Notice (DMCA)',
      partnership: 'Partnership / Contact',
    },
  },
  footer: {
    tagline: 'Independent, ad-free media player. We do not host, distribute, or sell any audiovisual content.',
    terms: 'Terms of Use',
    privacy: 'Privacy Policy',
    deleteAccount: 'Delete Account & Data',
    downloads: 'Downloads & Releases',
    account: 'Account & 2FA',
    admin: 'Admin Panel',
  },
};

function makeLocalizedCopy(overrides: Partial<SiteCopy['nav']> & {
  eyebrow: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  disclaimer: string;
  modesTitle: string;
  deleteAccount: string;
  terms: string;
  privacy: string;
}): SiteCopy {
  return {
    ...EN_COPY,
    nav: {
      ...EN_COPY.nav,
      ...(overrides.features ? { features: overrides.features } : {}),
      ...(overrides.screens ? { screens: overrides.screens } : {}),
      ...(overrides.setup ? { setup: overrides.setup } : {}),
      ...(overrides.modes ? { modes: overrides.modes } : {}),
      ...(overrides.download ? { download: overrides.download } : {}),
      ...(overrides.account ? { account: overrides.account } : {}),
      ...(overrides.openWeb ? { openWeb: overrides.openWeb } : {}),
    },
    hero: {
      eyebrow: overrides.eyebrow,
      title: overrides.title,
      titleAccent: overrides.titleAccent,
      subtitle: overrides.subtitle,
      primaryCta: overrides.primaryCta,
      secondaryCta: overrides.secondaryCta,
      disclaimer: overrides.disclaimer,
    },
    modes: {
      ...EN_COPY.modes,
      title: overrides.modesTitle,
    },
    footer: {
      ...EN_COPY.footer,
      terms: overrides.terms,
      privacy: overrides.privacy,
      deleteAccount: overrides.deleteAccount,
    },
  };
}

export const COPY: Record<Locale, SiteCopy> = {
  'pt-BR': PT_COPY,
  en: EN_COPY,
  es: makeLocalizedCopy({
    features: 'Funciones',
    screens: 'Capturas',
    setup: 'Configurar',
    modes: 'Modos de Uso',
    download: 'Descargas',
    account: 'Mi Cuenta',
    openWeb: 'Abrir Web App',
    eyebrow: 'Reproductor Independiente • Cero Anuncios • 10 Idiomas',
    title: 'Tu TV. Tus listas.',
    titleAccent: 'Experiencia de cine.',
    subtitle:
      'VISTUNO convierte tus listas M3U y Xtream Codes en una interfaz rápida de 120fps para Smart TV, con perfiles aislados, VISTUNO KIDS con PIN, cuenta 2FA y cero anuncios.',
    primaryCta: 'Abrir Web App',
    secondaryCta: 'Descargar / Configurar',
    disclaimer:
      'Aviso legal: VISTUNO es exclusivamente un reproductor multimedia. No alojamos ni vendemos canales ni listas IPTV.',
    modesTitle: 'Compara los modos de uso del reproductor',
    terms: 'Términos de Uso',
    privacy: 'Política de Privacidad',
    deleteAccount: 'Eliminar Cuenta y Datos',
  }),
  fr: makeLocalizedCopy({
    features: 'Fonctionnalités',
    screens: 'Captures',
    setup: 'Configuration',
    modes: 'Modes',
    download: 'Téléchargements',
    account: 'Mon Compte',
    openWeb: 'Ouvrir Web App',
    eyebrow: 'Lecteur Indépendant • Zéro Publicité • 10 Langues',
    title: 'Votre TV. Vos listes.',
    titleAccent: 'Qualité cinéma.',
    subtitle:
      'VISTUNO transforme vos playlists M3U et Xtream Codes en une interface fluide 120fps conçue pour la télécommande Smart TV — profils isolés, VISTUNO KIDS avec PIN, 2FA et zéro pub.',
    primaryCta: 'Ouvrir Web App',
    secondaryCta: 'Télécharger / Configurer',
    disclaimer:
      'Avis légal : VISTUNO est strictement un lecteur multimédia. Nous ne fournissons ni n’hébergeons aucun contenu ou playlist IPTV.',
    modesTitle: 'Comparez les modes d’accès du lecteur',
    terms: 'Conditions d’utilisation',
    privacy: 'Politique de confidentialité',
    deleteAccount: 'Supprimer compte et données',
  }),
  de: makeLocalizedCopy({
    features: 'Funktionen',
    screens: 'Screenshots',
    setup: 'Einrichtung',
    modes: 'Modi',
    download: 'Downloads',
    account: 'Konto',
    openWeb: 'Web App öffnen',
    eyebrow: 'Unabhängiger Media-Player • Werbefrei • 10 Sprachen',
    title: 'Dein TV. Deine Listen.',
    titleAccent: 'Kino-Steuerung.',
    subtitle:
      'VISTUNO verwandelt deine eigenen M3U- und Xtream-Codes-Listen in eine 120fps-TV-Oberfläche — mit isolierten Profilen, PIN-geschütztem VISTUNO KIDS, 2FA und null Werbung.',
    primaryCta: 'Web App öffnen',
    secondaryCta: 'Download / Einrichtung',
    disclaimer:
      'Rechtlicher Hinweis: VISTUNO ist ein reiner Media-Player und stellt keinerlei TV-Sender, Filme oder Playlists bereit.',
    modesTitle: 'Zugriffsmodi im Vergleich',
    terms: 'Nutzungsbedingungen',
    privacy: 'Datenschutz',
    deleteAccount: 'Konto & Daten löschen',
  }),
  it: makeLocalizedCopy({
    features: 'Funzioni',
    screens: 'Schermate',
    setup: 'Configura',
    modes: 'Modalità',
    download: 'Download',
    account: 'Account',
    openWeb: 'Apri Web App',
    eyebrow: 'Lettore Indipendente • Zero Pubblicità • 10 Lingue',
    title: 'La tua TV. Le tue liste.',
    titleAccent: 'Esperienza cinema.',
    subtitle:
      'VISTUNO trasforma le tue playlist M3U e Xtream Codes in un’interfaccia 120fps pensata per il telecomando TV — profili isolati, VISTUNO KIDS con PIN, 2FA e zero pubblicità.',
    primaryCta: 'Apri Web App',
    secondaryCta: 'Scarica / Configura',
    disclaimer:
      'Avviso legale: VISTUNO è esclusivamente un lettore multimediale. Non forniamo né ospitiamo canali o liste IPTV.',
    modesTitle: 'Confronta le modalità di accesso',
    terms: 'Termini di utilizzo',
    privacy: 'Informativa sulla privacy',
    deleteAccount: 'Elimina account e dati',
  }),
  ar: makeLocalizedCopy({
    features: 'المميزات',
    screens: 'لقطات الشاشة',
    setup: 'الإعداد',
    modes: 'أوضاع الاستخدام',
    download: 'التحميلات',
    account: 'حسابي',
    openWeb: 'افتح تطبيق الويب',
    eyebrow: 'مشغل وسائط مستقل • بدون إعلانات • 10 لغات',
    title: 'تلفازك. قوائمك.',
    titleAccent: 'تجربة سينمائية.',
    subtitle:
      'يحول VISTUNO قوائم M3U و Xtream Codes الخاصة بك إلى واجهة سريعة 120 إطار/ثانية مصممة لجهاز التحكم عن بعد — مع ملفات تعريف معزولة ووضع أطفال محمي برمز PIN ومصادقة ثنائية.',
    primaryCta: 'افتح تطبيق الويب',
    secondaryCta: 'التحميل والإعداد',
    disclaimer:
      'إشعار قانوني: VISTUNO هو مشغل وسائط فقط ولا يقدم أو يستضيف أو يبيع أي قنوات أو قوائم IPTV.',
    modesTitle: 'مقارنة أوضاع استخدام المشغل',
    terms: 'شروط الاستخدام',
    privacy: 'سياسة الخصوصية',
    deleteAccount: 'حذف الحساب والبيانات',
  }),
  tr: makeLocalizedCopy({
    features: 'Özellikler',
    screens: 'Ekran Görüntüleri',
    setup: 'Kurulum',
    modes: 'Kullanım Modları',
    download: 'İndirmeler',
    account: 'Hesabım',
    openWeb: 'Web Uygulamasını Aç',
    eyebrow: 'Bağımsız Medya Oynatıcı • Sıfır Reklam • 10 Dil',
    title: 'Senin TV’n. Senin listelerin.',
    titleAccent: 'Sinema deneyimi.',
    subtitle:
      'VISTUNO, kendi M3U ve Xtream Codes listelerinizi Smart TV kumandasına özel 120fps arayüze dönüştürür — ayrı profiller, PIN korumalı VISTUNO KIDS, 2FA ve sıfır reklam.',
    primaryCta: 'Web Uygulamasını Aç',
    secondaryCta: 'İndir / Kurulum',
    disclaimer:
      'Yasal uyarı: VISTUNO yalnızca bir medya oynatıcıdır. Herhangi bir kanal, film veya IPTV listesi sağlamaz veya barındırmaz.',
    modesTitle: 'Oynatıcı erişim modlarını karşılaştırın',
    terms: 'Kullanım Koşulları',
    privacy: 'Gizlilik Politikası',
    deleteAccount: 'Hesabı ve Verileri Sil',
  }),
  hi: makeLocalizedCopy({
    features: 'विशेषताएँ',
    screens: 'स्क्रीनशॉट',
    setup: 'सेटअप',
    modes: 'उपयोग मोड',
    download: 'डाउनलोड',
    account: 'मेरा खाता',
    openWeb: 'वेब ऐप खोलें',
    eyebrow: 'स्वतंत्र मीडिया प्लेयर • शून्य विज्ञापन • 10 भाषाएँ',
    title: 'आपका टीवी। आपकी प्लेलिस्ट।',
    titleAccent: 'सिनेमा अनुभव।',
    subtitle:
      'VISTUNO आपकी M3U और Xtream Codes प्लेलिस्ट को Smart TV रिमोट के लिए 120fps इंटरफ़ेस में बदलता है — अलग प्रोफ़ाइल, PIN लॉक VISTUNO KIDS, 2FA सुरक्षा और बिना विज्ञापन।',
    primaryCta: 'वेब ऐप खोलें',
    secondaryCta: 'डाउनलोड / सेटअप',
    disclaimer:
      'कानूनी सूचना: VISTUNO केवल एक मीडिया प्लेयर है। हम कोई भी टीवी चैनल, मूवी या IPTV प्लेलिस्ट प्रदान नहीं करते।',
    modesTitle: 'प्लेयर उपयोग मोड की तुलना करें',
    terms: 'उपयोग की शर्तें',
    privacy: 'गोपनीयता नीति',
    deleteAccount: 'खाता और डेटा हटाएँ',
  }),
  ru: makeLocalizedCopy({
    features: 'Функции',
    screens: 'Скриншоты',
    setup: 'Настройка',
    modes: 'Режимы',
    download: 'Загрузки',
    account: 'Аккаунт',
    openWeb: 'Открыть Web App',
    eyebrow: 'Независимый медиаплеер • Без рекламы • 10 языков',
    title: 'Ваш ТВ. Ваши плейлисты.',
    titleAccent: 'Кинотеатральный комфорт.',
    subtitle:
      'VISTUNO превращает ваши плейлисты M3U и Xtream Codes в быстрый 120fps-интерфейс для пульта Smart TV — изолированные профили, VISTUNO KIDS с PIN, защита 2FA и никакой рекламы.',
    primaryCta: 'Открыть Web App',
    secondaryCta: 'Скачать / Настроить',
    disclaimer:
      'Правовое уведомление: VISTUNO — исключительно медиаплеер. Мы не предоставляем и не размещаем каналы или плейлисты IPTV.',
    modesTitle: 'Сравнение режимов доступа плеера',
    terms: 'Условия использования',
    privacy: 'Политика конфиденциальности',
    deleteAccount: 'Удалить аккаунт и данные',
  }),
};
