export const content = {
  it: {
    meta: {
      title: 'Gabriel Genca — Full-Stack Developer | genca.dev',
      description:
        'Portfolio di Gabriel Genca: progetti web full-stack, web app e prototipi moderni. Disponibile per collaborazioni e nuovi progetti.',
    },
    skipToContent: 'Salta al contenuto',
    notFound: {
      metaTitle: 'Pagina non trovata | genca.dev',
      title: 'Questa pagina non esiste',
      body: 'Il percorso richiesto non è disponibile. Torna alla home per continuare a esplorare il portfolio.',
      home: 'Torna alla home',
    },
    nav: {
      primary: 'Principale',
      projects: 'Progetti',
      stack: 'Stack',
      contact: 'Contatti',
      menu: 'Menu',
      themeToLight: 'Attiva modalità chiara',
      themeToDark: 'Attiva modalità scura',
      language: 'Selettore lingua',
      italian: 'Italiano',
      english: 'Inglese',
    },
    hero: {
      eyebrow: 'Web Developer & Digital Builder',
      title: 'Costruisco esperienze digitali che funzionano.',
      subtitle:
        'Web app, prototipi SaaS ed e-commerce moderni — dal concept al deploy.',
      viewProjects: 'Vedi progetti',
      contact: 'Contattami',
      focus: [
        { id: 'fullstack', label: 'Full-stack', detail: 'Web app & SaaS' },
        { id: 'product', label: 'Prodotto', detail: 'Concept → deploy' },
        { id: 'ux', label: 'UX pulita', detail: 'Apple / minimal' },
      ],
    },
    projects: {
      title: 'Progetti',
      subtitle: 'Una selezione di lavori pubblicati e prototipi in corso.',
      openDetail: 'Apri dettaglio {title}',
      previewFallback: 'Anteprima — {title}',
      filters: {
        all: 'Tutti',
        published: 'Pubblicati',
        'in-development': 'In sviluppo',
      },
      status: {
        published: 'Pubblicato',
        'in-development': 'In sviluppo',
      },
      emptyPublishedTitle: 'Nuovi progetti pubblicati in arrivo',
      emptyPublishedBody:
        'Sto completando i lavori in corso. Nel frattempo puoi esplorare i prototipi nella sezione In sviluppo.',
      emptyFilterTitle: 'Nessun progetto in questa categoria al momento',
      emptyFilterBody: 'Prova un altro filtro per vedere i progetti disponibili.',
      items: {
        meridiano: {
          shortDescription:
            "Piattaforma web full-stack per l'analisi dei mercati finanziari (Forex, indici, metalli e NASDAQ), progettata con un'interfaccia minimale. Integra grafici multi-timeframe con zone di liquidità, sessione simulata, news RSS e l'assistente AI integrato (Ago).",
          architecture:
            'Frontend React per il terminale e la navigazione, backend Node.js per API e integrazioni, Firebase Auth per gli account, Stripe per i piani e Gemini per l’assistente Ago. Grafici, watchlist, news RSS e sessione simulata convivono nello stesso workspace, con un flusso demo e un collegamento broker in sola lettura.',
          statusNote:
            'Terminale, grafici e demo HTML sono esplorabili dal portfolio; l’accesso all’ambiente di produzione resta disabilitato.',
          overview:
            'Meridiano è un terminale web per trader e analisti che vogliono studiare i mercati con metodo. L’esperienza è pensata come un workspace unico: quotazioni e watchlist, charting avanzato, contesto di mercato e supporto AI, con un design pulito che riduce il rumore visivo e mette al centro i dati.',
          devNotes: [
            'La demo HTML interattiva si apre dall’anteprima in questa scheda.',
            'Le credenziali broker non vengono esposte nel portfolio.',
            'Prossimi passi: rifinitura del charting, stabilità della sessione simulata e hardening del flusso SaaS.',
          ],
          previewAlt: 'Anteprima piattaforma di trading Meridiano',
          screenshotAlt:
            'Anteprima piattaforma di trading Meridiano — terminale, watchlist e grafico EUR/USD',
          demoBadge: 'Apri demo HTML interattiva',
        },
      },
    },
    modal: {
      close: 'Chiudi',
      closeModal: 'Chiudi modale',
      architecture: 'Sintesi architettura',
      stack: 'Stack',
      status: 'Stato attuale',
      development: 'Link e note di sviluppo',
      preview: 'Anteprima',
      openSite: 'Apri sito del progetto',
      visitSite: 'Visita sito',
      noPublicLink: 'Nessun link pubblico di produzione al momento.',
      productionDisabled:
        "Accesso produzione disabilitato nel portfolio. Usa la demo interattiva dall'anteprima sopra.",
      privateDemo: 'Demo privata',
      publishedFallback: 'Progetto pubblicato e disponibile.',
      developmentFallback: 'Progetto in sviluppo.',
      openScreenshot: 'Apri screenshot a schermo intero',
      demoInteractive: 'Apri demo HTML interattiva',
    },
    demo: {
      dialog: 'Demo interattiva — {title}',
      subtitle: 'Demo HTML isolata · scorri per esplorare',
      close: 'Chiudi demo',
      iframeTitle: 'Demo interattiva {title}',
    },
    lightbox: {
      fallback: 'Anteprima a schermo intero',
      closePreview: 'Chiudi anteprima',
      close: 'Chiudi',
    },
    stack: {
      title: 'Stack & Competenze',
      subtitle:
        'Strumenti, stack e aree in cui lavoro — organizzati in blocchi chiari.',
      groups: {
        frontend: {
          title: 'Frontend',
          items: ['React', 'HTML/CSS', 'JavaScript', 'Tailwind CSS'],
        },
        backend: {
          title: 'Backend & DB',
          items: ['Node.js', 'Python', 'Firebase', 'Stripe', 'Gemini API'],
        },
        design: {
          title: 'Design & UI',
          items: ['UI minimale', 'Design system', 'Prototipi', 'Glass / depth'],
        },
        availability: {
          title: 'Disponibilità',
          items: ['Progetti su misura', 'Remote · EU', 'Risposta entro 24h'],
        },
      },
    },
    contact: {
      title: 'Contatti',
      subtitle:
        'Hai un progetto in mente? Scrivimi — rispondo di solito entro 24 ore.',
      copyEmail: 'Copia indirizzo email',
      emailCopied: 'Email copiata',
      copied: 'Copiato',
      github: 'Profilo GitHub di Gabriel Genca',
    },
    footer: {
      nav: 'Link footer',
      contact: 'Contatti',
      privacy: 'Privacy',
      cookie: 'Cookie',
    },
    cookies: {
      region: 'Preferenze cookie',
      banner:
        'Usiamo cookie necessari e, con il tuo consenso, cookie analitici e di marketing. Puoi accettare, rifiutare o personalizzare le categorie opzionali.',
      policy: 'Privacy & Cookie Policy',
      acceptAll: 'Accetta tutti',
      reject: 'Rifiuta non necessari',
      customize: 'Personalizza cookie',
      close: 'Chiudi',
      modalTitle: 'Personalizza cookie',
      modalBody:
        'I cookie necessari sono sempre attivi. Scegli quali categorie opzionali abilitare.',
      necessary: 'Necessari',
      necessaryDetail: 'Tema, lingua, consenso e funzioni tecniche',
      active: 'Attivo',
      analytics: 'Analitici',
      analyticsDetail:
        'Statistiche di visita aggregate con Vercel Analytics, senza cookie pubblicitari',
      marketing: 'Marketing',
      marketingDetail: 'Preferenza registrata; nessun pixel pubblicitario',
      save: 'Salva preferenze',
      cancel: 'Annulla',
    },
    privacy: {
      title: 'Privacy & Cookie Policy',
      version: 'Versione {version}',
      closePolicy: 'Chiudi informativa',
      close: 'Chiudi',
      intro:
        'genca.dev è il portfolio di Gabriel Genca. Questa informativa spiega quali dati tecnici vengono usati e come viene registrato il consenso cookie.',
      storageTitle: 'Cookie e memoria locale',
      storageBody:
        'Il sito usa memoria locale per funzioni necessarie: tema chiaro/scuro, lingua, identificativo anonimo del consenso e preferenze cookie. Non sono presenti tracker pubblicitari invasivi, pixel di remarketing o profilazione di terze parti.',
      registryTitle: 'Registro cookieConsents',
      registryBody:
        'Quando accetti, rifiuti o aggiorni le preferenze, viene salvato un log tecnico su Firebase Firestore nella collezione cookieConsents. Il record contiene solo:',
      registryItems: [
        'un identificativo anonimo (UUID), senza nome o email',
        'le categorie scelte: necessari sempre attivi, analitici e marketing sì/no',
        'la versione della policy e la data/ora del consenso',
      ],
      registryNote:
        'Questo registro serve a dimostrare la scelta espressa, non a tracciare la navigazione a fini pubblicitari.',
      optionalTitle: 'Categorie opzionali',
      optionalBody:
        'Puoi accettare, rifiutare o riaprire le preferenze in qualsiasi momento. Se abiliti gli analitici, il sito usa Vercel Analytics per conteggi di visita aggregati, senza cookie pubblicitari né profilazione.',
      contactTitle: 'Contatti',
      contactBody: 'Per richieste su privacy o consenso scrivi a',
      preferences: 'Preferenze cookie',
    },
  },
  en: {
    meta: {
      title: 'Gabriel Genca — Full-Stack Developer | genca.dev',
      description:
        'Portfolio of Gabriel Genca: full-stack web projects, web apps, and modern prototypes. Available for collaborations and new projects.',
    },
    skipToContent: 'Skip to content',
    notFound: {
      metaTitle: 'Page not found | genca.dev',
      title: 'This page does not exist',
      body: 'The requested path is not available. Go back home to keep exploring the portfolio.',
      home: 'Back to home',
    },
    nav: {
      primary: 'Primary',
      projects: 'Projects',
      stack: 'Stack',
      contact: 'Contact',
      menu: 'Menu',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      language: 'Language selector',
      italian: 'Italian',
      english: 'English',
    },
    hero: {
      eyebrow: 'Web Developer & Digital Builder',
      title: 'I build digital experiences that work.',
      subtitle:
        'Modern web apps, SaaS prototypes, and e-commerce — from concept to deploy.',
      viewProjects: 'View projects',
      contact: 'Contact me',
      focus: [
        { id: 'fullstack', label: 'Full-stack', detail: 'Web apps & SaaS' },
        { id: 'product', label: 'Product', detail: 'Concept → deploy' },
        { id: 'ux', label: 'Clean UX', detail: 'Apple / minimal' },
      ],
    },
    projects: {
      title: 'Projects',
      subtitle: 'A selection of published work and prototypes in progress.',
      openDetail: 'Open {title} details',
      previewFallback: 'Preview — {title}',
      filters: {
        all: 'All',
        published: 'Published',
        'in-development': 'In development',
      },
      status: {
        published: 'Published',
        'in-development': 'In development',
      },
      emptyPublishedTitle: 'New published projects coming soon',
      emptyPublishedBody:
        'I am finishing current work. Meanwhile you can explore prototypes in the In development section.',
      emptyFilterTitle: 'No projects in this category right now',
      emptyFilterBody: 'Try another filter to see the available projects.',
      items: {
        meridiano: {
          shortDescription:
            'Full-stack web platform for financial market analysis (Forex, indices, metals, and NASDAQ), designed with a minimal interface. It includes multi-timeframe charts with liquidity zones, a simulated session, RSS news, and the built-in AI assistant (Ago).',
          architecture:
            'React frontend for the terminal and navigation, Node.js backend for APIs and integrations, Firebase Auth for accounts, Stripe for plans, and Gemini for the Ago assistant. Charts, watchlist, RSS news, and a simulated session live in the same workspace, with a demo flow and a read-only broker connection.',
          statusNote:
            'The terminal, charts, and HTML demo can be explored from the portfolio; access to the production environment stays disabled.',
          overview:
            'Meridiano is a web terminal for traders and analysts who want to study markets methodically. The experience is a single workspace: quotes and watchlist, advanced charting, market context, and AI support, with a clean design that reduces visual noise and keeps the data in focus.',
          devNotes: [
            'The interactive HTML demo opens from the preview in this panel.',
            'Broker credentials are not exposed in the portfolio.',
            'Next steps: charting refinements, simulated-session stability, and SaaS flow hardening.',
          ],
          previewAlt: 'Meridiano trading platform preview',
          screenshotAlt:
            'Meridiano trading platform preview — terminal, watchlist, and EUR/USD chart',
          demoBadge: 'Open interactive HTML demo',
        },
      },
    },
    modal: {
      close: 'Close',
      closeModal: 'Close dialog',
      architecture: 'Architecture overview',
      stack: 'Stack',
      status: 'Current status',
      development: 'Links and development notes',
      preview: 'Preview',
      openSite: 'Open project site',
      visitSite: 'Visit site',
      noPublicLink: 'No public production link at the moment.',
      productionDisabled:
        'Production access is disabled in the portfolio. Use the interactive demo from the preview above.',
      privateDemo: 'Private demo',
      publishedFallback: 'Published project, available now.',
      developmentFallback: 'Project in development.',
      openScreenshot: 'Open screenshot fullscreen',
      demoInteractive: 'Open interactive HTML demo',
    },
    demo: {
      dialog: 'Interactive demo — {title}',
      subtitle: 'Isolated HTML demo · scroll to explore',
      close: 'Close demo',
      iframeTitle: 'Interactive demo {title}',
    },
    lightbox: {
      fallback: 'Fullscreen preview',
      closePreview: 'Close preview',
      close: 'Close',
    },
    stack: {
      title: 'Stack & Skills',
      subtitle: 'Tools, stack, and areas I work in — organized in clear blocks.',
      groups: {
        frontend: {
          title: 'Frontend',
          items: ['React', 'HTML/CSS', 'JavaScript', 'Tailwind CSS'],
        },
        backend: {
          title: 'Backend & DB',
          items: ['Node.js', 'Python', 'Firebase', 'Stripe', 'Gemini API'],
        },
        design: {
          title: 'Design & UI',
          items: ['Minimal UI', 'Design system', 'Prototypes', 'Glass / depth'],
        },
        availability: {
          title: 'Availability',
          items: ['Custom projects', 'Remote · EU', 'Reply within 24h'],
        },
      },
    },
    contact: {
      title: 'Contact',
      subtitle:
        'Have a project in mind? Write to me — I usually reply within 24 hours.',
      copyEmail: 'Copy email address',
      emailCopied: 'Email copied',
      copied: 'Copied',
      github: 'Gabriel Genca GitHub profile',
    },
    footer: {
      nav: 'Footer links',
      contact: 'Contact',
      privacy: 'Privacy',
      cookie: 'Cookie',
    },
    cookies: {
      region: 'Cookie preferences',
      banner:
        'We use necessary cookies and, with your consent, analytics and marketing cookies. You can accept, reject, or customize the optional categories.',
      policy: 'Privacy & Cookie Policy',
      acceptAll: 'Accept all',
      reject: 'Reject non-essential',
      customize: 'Customize cookies',
      close: 'Close',
      modalTitle: 'Customize cookies',
      modalBody:
        'Necessary cookies are always active. Choose which optional categories to enable.',
      necessary: 'Necessary',
      necessaryDetail: 'Theme, language, consent, and technical functions',
      active: 'Active',
      analytics: 'Analytics',
      analyticsDetail:
        'Aggregate visit stats with Vercel Analytics, without advertising cookies',
      marketing: 'Marketing',
      marketingDetail: 'Preference saved; no advertising pixel',
      save: 'Save preferences',
      cancel: 'Cancel',
    },
    privacy: {
      title: 'Privacy & Cookie Policy',
      version: 'Version {version}',
      closePolicy: 'Close policy',
      close: 'Close',
      intro:
        'genca.dev is Gabriel Genca’s portfolio. This notice explains which technical data is used and how cookie consent is recorded.',
      storageTitle: 'Cookies and local storage',
      storageBody:
        'The site uses local storage for necessary functions: light/dark theme, language, an anonymous consent identifier, and cookie preferences. There are no invasive advertising trackers, remarketing pixels, or third-party profiling.',
      registryTitle: 'cookieConsents log',
      registryBody:
        'When you accept, reject, or update preferences, a technical log is saved on Firebase Firestore in the cookieConsents collection. The record contains only:',
      registryItems: [
        'an anonymous identifier (UUID), with no name or email',
        'the chosen categories: necessary always on, analytics and marketing yes/no',
        'the policy version and the consent date/time',
      ],
      registryNote:
        'This log exists to demonstrate the choice that was made, not to track browsing for advertising.',
      optionalTitle: 'Optional categories',
      optionalBody:
        'You can accept, reject, or reopen preferences at any time. If you enable analytics, the site uses Vercel Analytics for aggregate visit counts, without advertising cookies or profiling.',
      contactTitle: 'Contact',
      contactBody: 'For privacy or consent requests, write to',
      preferences: 'Cookie preferences',
    },
  },
}

export function formatMessage(template, values = {}) {
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    values[key] == null ? '' : String(values[key]),
  )
}
