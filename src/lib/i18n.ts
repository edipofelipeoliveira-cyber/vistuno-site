export type Locale = 'pt' | 'en' | 'es';

export const COPY = {
  pt: {
    nav: {
      features: 'Recursos',
      screens: 'Capturas',
      setup: 'Configurar',
      plans: 'Planos',
      download: 'Downloads',
      account: 'Minha Conta',
      openWeb: 'Abrir Web App',
    },
    hero: {
      eyebrow: 'Reprodutor Independente • Zero Anúncios',
      title: 'Sua TV. Suas listas.',
      titleAccent: 'Experiência de cinema.',
      subtitle:
        'O VISTUNO transforma suas playlists M3U e Xtream Codes em uma interface limpa, rápida em 120fps e desenhada para o controle remoto da sua Smart TV — com perfis isolados, VISTUNO KIDS com PIN e zero propagandas.',
      primaryCta: 'Abrir Web App',
      secondaryCta: 'Baixar / Configurar',
      disclaimer:
        'Aviso legal: o VISTUNO é exclusivamente um reprodutor de mídia. Não fornecemos, hospedamos nem vendemos canais, filmes, séries ou listas IPTV.',
    },
    screens: {
      label: 'Interface Real do Aplicativo',
      title: 'Projetado para a tela grande — sem poluição visual',
      tabs: [
        { id: 'movies', label: 'Catálogo Filmes', src: '/screenshots/screen-movies.jpg', caption: 'Grade inteligente com agrupamento automático de versões (4K / FHD / HD) e busca instantânea.' },
        { id: 'hero', label: 'Home Full-Bleed', src: '/screenshots/screen-hero.jpg', caption: 'Carrossel cinematográfico 16:9 com rotação automática a cada 24h e Top 10 diário.' },
        { id: 'kids', label: 'VISTUNO KIDS', src: '/screenshots/screen-kids.jpg', caption: 'Ambiente infantil separado com 4 mundos ilustrados, 3 níveis de filtro, Sessão Bíblica e saída por PIN.' },
        { id: 'profiles', label: 'Perfis Isolados', src: '/screenshots/screen-profiles.jpg', caption: 'Até 3 perfis independentes com avatares 3D, histórico, favoritos e temas próprios.' },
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
          body: 'Um aplicativo dentro do aplicativo para as crianças: 4 mundos dinâmicos, filtro rigoroso em 3 níveis, bloqueio de categorias +18/Terror, histórico 100% isolado e saída travada por PIN de 4 dígitos.',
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
        { num: '02', title: 'Escolha o formato da sua lista', desc: 'Informe a URL do servidor, usuário e senha (Xtream Codes) ou cole o endereço da sua playlist M3U / M3U Plus.' },
        { num: '03', title: 'Organize perfis e comece a assistir', desc: 'Crie até 3 perfis isolados, ative o PIN parental se quiser e aproveite o EPG 24h e o player sem anúncios.' },
      ],
    },
    plans: {
      eyebrow: 'Licenciamento transparente',
      title: 'Avaliação completa e planos futuros do reprodutor',
      studyBanner:
        'Fase v1.0 gratuita: o aplicativo está aberto para testes sem cobrança. Os valores abaixo refletem o modelo futuro de licença do software (sem incluir listas ou conteúdo).',
      commercialBanner:
        'A licença desbloqueia apenas recursos do reprodutor VISTUNO. Nenhum plano inclui canais, filmes ou listas IPTV.',
      freeTrialNote: 'Após o período de 5 dias, o modo limitado mantém reprodução básica sem anúncios.',
      perYear: '/ano',
      oneTime: 'pagamento único',
      devicesLabel: 'telas',
      ctaTrial: 'Testar no Web App',
      ctaAccount: 'Criar Conta Grátis',
    },
    faq: {
      eyebrow: 'Perguntas Frequentes',
      title: 'Transparência total antes de instalar',
      items: [
        {
          q: 'O VISTUNO já vem com canais, filmes ou séries?',
          a: 'Não. O VISTUNO é 100% um reprodutor de mídia (assim como VLC ou TiviMate). Você precisa conectar sua própria playlist M3U/Xtream Codes legalmente adquirida ou de domínio público.',
        },
        {
          q: 'Existe alguma propaganda ou banner de anúncios dentro do app?',
          a: 'Não. O VISTUNO é construído com zero anúncios — tanto na versão Web quanto na futura versão Android TV.',
        },
        {
          q: 'Minhas listas e senhas de IPTV ficam salvas nos servidores do VISTUNO?',
          a: 'Não. Suas playlists, histórico e favoritos ficam armazenados localmente no seu dispositivo e isolados por perfil. Sua conta VISTUNO guarda apenas licenciamento e segurança (2FA).',
        },
        {
          q: 'Funciona com qualquer controle remoto de Smart TV ou TV Box?',
          a: 'Sim. O motor D-Pad 120fps reconhece Android TV, Google TV, Fire TV, Mi Box, Samsung e LG automaticamente, e ainda inclui um remapeador interativo ("Aprender Botão") nas configurações.',
        },
      ],
    },
    contact: {
      eyebrow: 'Suporte, Lista de Espera & DMCA',
      title: 'Fale com a equipe VISTUNO',
      subtitle: 'Entre na lista de espera do APK / iOS, envie dúvidas técnicas ou registre uma notificação de direitos autorais (DMCA).',
      name: 'Seu nome',
      email: 'Seu e-mail',
      category: 'Assunto',
      message: 'Mensagem',
      send: 'Enviar mensagem',
      sending: 'Enviando...',
      sent: 'Mensagem recebida com sucesso! Nossa equipe recebeu seu registro no painel.',
      categories: {
        waitlist: 'Lista de Espera (APK Android TV / iOS)',
        support: 'Suporte Técnico',
        dmca: 'Notificação de Direitos Autorais (DMCA)',
        partnership: 'Parceria / Contato Comercial',
      },
    },
    footer: {
      tagline: 'Reprodutor de mídia independente e livre de anúncios. Não fornecemos nem hospedamos nenhum conteúdo audiovisual.',
      terms: 'Termos de Uso',
      privacy: 'Política de Privacidade',
      downloads: 'Downloads & Releases',
      account: 'Conta & 2FA',
      admin: 'Painel Admin',
    },
  },
  en: {
    nav: {
      features: 'Features',
      screens: 'Screenshots',
      setup: 'Setup',
      plans: 'Plans',
      download: 'Downloads',
      account: 'Account',
      openWeb: 'Launch Web App',
    },
    hero: {
      eyebrow: 'Independent Media Player • Zero Ads',
      title: 'Your TV. Your playlists.',
      titleAccent: 'Cinema-grade control.',
      subtitle:
        'VISTUNO turns your own M3U and Xtream Codes playlists into a fast, 120fps living-room interface built for TV remotes — featuring isolated profiles, PIN-locked VISTUNO KIDS, and zero ads.',
      primaryCta: 'Launch Web App',
      secondaryCta: 'Download / Setup',
      disclaimer:
        'Legal notice: VISTUNO is strictly a media player. We do not provide, host, or sell any TV channels, movies, series, or IPTV playlists.',
    },
    screens: {
      label: 'Real Application Interface',
      title: 'Built for the living-room screen — zero clutter',
      tabs: [
        { id: 'movies', label: 'Movies Grid', src: '/screenshots/screen-movies.jpg', caption: 'Smart catalog with automatic 4K/FHD/HD version grouping and instant search.' },
        { id: 'hero', label: 'Full-Bleed Home', src: '/screenshots/screen-hero.jpg', caption: '16:9 widescreen hero carousel with automatic 24h rotation and daily Top 10.' },
        { id: 'kids', label: 'VISTUNO KIDS', src: '/screenshots/screen-kids.jpg', caption: 'Dedicated children world with 4 illustrated themes, 3-level filtering, and PIN exit lock.' },
        { id: 'profiles', label: 'Isolated Profiles', src: '/screenshots/screen-profiles.jpg', caption: 'Up to 3 isolated profiles with 3D avatars, separate history, favorites, and custom themes.' },
      ],
    },
    features: {
      eyebrow: 'Engineered for TV',
      title: 'Everything standard IPTV players miss — with zero ads',
      items: [
        {
          tag: 'Multi-TV Remote Engine',
          title: '120fps D-Pad, Remapping & Press-and-Hold',
          body: 'Works seamlessly across Android TV, Google TV, Fire TV, Mi Box, Samsung, and LG. Hold OK on any card to open a compact quick-action popover — and remap any key inside Settings.',
        },
        {
          tag: '2-Layer Cinema Player',
          title: 'Clean Video + Anti-Stutter Buffer Presets',
          body: 'Zero top-bar clutter. Press ↓ once for timeline and Play/Pause; press ↓ again to reveal Quality, Audio & Output, Subtitles, 5 Buffer presets (6s to 120s), and External Player.',
        },
        {
          tag: 'Family & Safety',
          title: 'VISTUNO KIDS + Global Parental PIN',
          body: 'A dedicated kid-safe environment with 4 dynamic worlds, 3-tier filtering, +18/Horror category lock, 100% isolated watch memory, and mandatory 4-digit PIN exit lock.',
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
        { num: '02', title: 'Add your playlist source', desc: 'Enter your Xtream Codes URL, username, and password, or paste your M3U / M3U Plus link.' },
        { num: '03', title: 'Personalize profiles & watch', desc: 'Set up to 3 isolated profiles, enable Parental PIN if needed, and enjoy ad-free playback.' },
      ],
    },
    plans: {
      eyebrow: 'Transparent Licensing',
      title: '5-day full trial and future player licensing',
      studyBanner:
        'v1.0 Free Launch Phase: the player is currently free to test with no billing active. Prices below represent planned software licenses only (no content included).',
      commercialBanner:
        'Licenses unlock VISTUNO player features only. No plan includes channels, movies, or playlists.',
      freeTrialNote: 'After the 5-day trial, limited mode keeps basic ad-free playback available.',
      perYear: '/year',
      oneTime: 'one-time',
      devicesLabel: 'devices',
      ctaTrial: 'Try Web App',
      ctaAccount: 'Create Free Account',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Clear answers before you install',
      items: [
        {
          q: 'Does VISTUNO include channels, movies, or playlists?',
          a: 'No. VISTUNO is strictly a standalone media player. You must supply your own legally authorized M3U or Xtream Codes playlist.',
        },
        {
          q: 'Are there any ads inside the app?',
          a: 'Never. VISTUNO is 100% ad-free across Web and Android TV.',
        },
        {
          q: 'Are my IPTV credentials stored on VISTUNO servers?',
          a: 'No. Your playlists, watch history, and favorites stay locally on your device. Your optional VISTUNO account only manages licensing and 2FA security.',
        },
        {
          q: 'Does it work with my TV remote?',
          a: 'Yes. The 120fps D-Pad engine natively supports Android TV, Google TV, Fire TV, Samsung, LG, and includes a built-in interactive button remapper.',
        },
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
        partnership: 'Partnership / Business',
      },
    },
    footer: {
      tagline: 'Independent, ad-free media player. We do not host, distribute, or sell any audiovisual content.',
      terms: 'Terms of Use',
      privacy: 'Privacy Policy',
      downloads: 'Downloads & Releases',
      account: 'Account & 2FA',
      admin: 'Admin Panel',
    },
  },
  es: {
    nav: {
      features: 'Funciones',
      screens: 'Capturas',
      setup: 'Configurar',
      plans: 'Planes',
      download: 'Descargas',
      account: 'Mi Cuenta',
      openWeb: 'Abrir Web App',
    },
    hero: {
      eyebrow: 'Reproductor Independiente • Cero Anuncios',
      title: 'Tu TV. Tus listas.',
      titleAccent: 'Experiencia de cine.',
      subtitle:
        'VISTUNO convierte tus listas M3U y Xtream Codes en una interfaz rápida de 120fps diseñada para el control remoto de tu Smart TV — con perfiles aislados, VISTUNO KIDS con PIN y cero anuncios.',
      primaryCta: 'Abrir Web App',
      secondaryCta: 'Descargar / Configurar',
      disclaimer:
        'Aviso legal: VISTUNO es exclusivamente un reproductor multimedia. No proporcionamos, alojamos ni vendemos canales, películas ni listas IPTV.',
    },
    screens: {
      label: 'Interfaz Real de la Aplicación',
      title: 'Diseñado para la pantalla grande — sin desorden visual',
      tabs: [
        { id: 'movies', label: 'Catálogo Películas', src: '/screenshots/screen-movies.jpg', caption: 'Catálogo inteligente con agrupación 4K/FHD/HD y búsqueda instantánea.' },
        { id: 'hero', label: 'Inicio Full-Bleed', src: '/screenshots/screen-hero.jpg', caption: 'Carrusel panorámico 16:9 con rotación automática cada 24h y Top 10 diario.' },
        { id: 'kids', label: 'VISTUNO KIDS', src: '/screenshots/screen-kids.jpg', caption: 'Entorno infantil separado con 4 mundos ilustrados, 3 niveles de filtro y bloqueo por PIN.' },
        { id: 'profiles', label: 'Perfiles Aislados', src: '/screenshots/screen-profiles.jpg', caption: 'Hasta 3 perfiles independientes con avatares 3D, historial y temas propios.' },
      ],
    },
    features: {
      eyebrow: 'Ingeniería para TV',
      title: 'Todo lo que falta en otros reproductores — sin anuncios',
      items: [
        {
          tag: 'Control Remoto Multi-TV',
          title: 'D-Pad 120fps, Remapeo y Mantener Pulsado',
          body: 'Compatible con Android TV, Google TV, Fire TV, Mi Box, Samsung y LG. Mantén pulsado OK sobre cualquier tarjeta para abrir acciones rápidas y remapea botones.',
        },
        {
          tag: 'Reproductor Cine 2 Capas',
          title: 'Video 100% limpio + Buffer Antitirones',
          body: 'Cero botones arriba del video. Pulsa ↓ una vez para Play/Pause y línea de tiempo; pulsa ↓ otra vez para Calidad, Audio, Subtítulos, 5 niveles de Buffer (6s a 120s) y Reproductor Externo.',
        },
        {
          tag: 'Familia y Seguridad',
          title: 'VISTUNO KIDS + PIN Parental Global',
          body: 'Un entorno infantil dedicado con 4 mundos ilustrados, 3 niveles de filtrado, bloqueo de categorías +18 y salida protegida por PIN de 4 dígitos.',
        },
        {
          tag: 'EPG y Multipantalla',
          title: 'Guía EPG 24h, Multipantalla y Agrupación',
          body: 'Actualiza la guía EPG cada 24h en caché local, agrupa canales repetidos (4K/FHD/HD/SD) y reproduce hasta 4 canales en vivo a la vez.',
        },
      ],
    },
    setup: {
      eyebrow: 'Listo en 60 segundos',
      title: 'Cómo conectar tu propia lista',
      subtitle: 'Compatible con Xtream Codes API, enlaces M3U / M3U8, archivos locales y XMLTV.',
      steps: [
        { num: '01', title: 'Abre o instala VISTUNO', desc: 'Úsalo desde el navegador en el Web App o instala el APK en tu Android TV / Fire TV.' },
        { num: '02', title: 'Agrega tu lista', desc: 'Ingresa tu URL, usuario y contraseña de Xtream Codes o pega tu enlace M3U / M3U Plus.' },
        { num: '03', title: 'Configura perfiles y disfruta', desc: 'Crea hasta 3 perfiles aislados, activa el PIN parental y disfruta sin anuncios.' },
      ],
    },
    plans: {
      eyebrow: 'Licenciamiento transparente',
      title: 'Prueba completa de 5 días y futuros planes',
      studyBanner:
        'Fase v1.0 gratuita: actualmente sin cobro activo. Los valores mostrados corresponden al modelo futuro de licencia del reproductor (sin incluir listas).',
      commercialBanner:
        'La licencia desbloquea únicamente funciones del reproductor VISTUNO. No incluye canales ni contenido.',
      freeTrialNote: 'Después de 5 días, el modo limitado mantiene reproducción básica sin anuncios.',
      perYear: '/año',
      oneTime: 'pago único',
      devicesLabel: 'dispositivos',
      ctaTrial: 'Probar Web App',
      ctaAccount: 'Crear Cuenta Gratis',
    },
    faq: {
      eyebrow: 'Preguntas Frecuentes',
      title: 'Claridad total antes de instalar',
      items: [
        {
          q: '¿VISTUNO incluye canales, películas o series?',
          a: 'No. VISTUNO es exclusivamente un reproductor multimedia. Debes añadir tu propia lista M3U o Xtream Codes autorizada.',
        },
        {
          q: '¿Tiene anuncios dentro de la app?',
          a: 'No. VISTUNO no muestra anuncios ni ventanas emergentes.',
        },
        {
          q: '¿Mis listas se guardan en los servidores de VISTUNO?',
          a: 'No. Tus listas, historial y favoritos permanecen localmente en tu dispositivo. La cuenta opcional gestiona solo licencia y seguridad 2FA.',
        },
        {
          q: '¿Funciona con el control remoto de mi Smart TV?',
          a: 'Sí. El motor D-Pad 120fps soporta Android TV, Google TV, Fire TV, Samsung y LG e incluye remapeo interactivo.',
        },
      ],
    },
    contact: {
      eyebrow: 'Soporte, Lista de Espera y DMCA',
      title: 'Habla con el equipo VISTUNO',
      subtitle: 'Únete a la lista de espera de APK / iOS, consulta soporte técnico o envía un aviso de derechos de autor (DMCA).',
      name: 'Tu nombre',
      email: 'Tu correo',
      category: 'Asunto',
      message: 'Mensaje',
      send: 'Enviar mensaje',
      sending: 'Enviando...',
      sent: '¡Mensaje recibido! Nuestro equipo ya registró tu solicitud.',
      categories: {
        waitlist: 'Lista de Espera (APK Android TV / iOS)',
        support: 'Soporte Técnico',
        dmca: 'Aviso de Derechos de Autor (DMCA)',
        partnership: 'Alianza / Contacto Comercial',
      },
    },
    footer: {
      tagline: 'Reproductor multimedia independiente sin anuncios. No alojamos ni distribuimos contenido audiovisual.',
      terms: 'Términos de Uso',
      privacy: 'Política de Privacidad',
      downloads: 'Descargas y Releases',
      account: 'Cuenta y 2FA',
      admin: 'Panel Admin',
    },
  },
} as const;
