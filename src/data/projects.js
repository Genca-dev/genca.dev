export const projects = [
  {
    id: 'meridiano',
    title: 'Meridiano',
    status: 'in-development',
    statusLabel: 'In sviluppo',
    shortDescription:
      "Piattaforma web full-stack per l'analisi dei mercati finanziari (Forex, indici, metalli e NASDAQ), progettata con un'interfaccia minimale. Integra grafici multi-timeframe con zone di liquidità, sessione simulata, news RSS e l'assistente AI integrato (Ago).",
    details: {
      overview:
        'Meridiano è un terminale web per trader e analisti che vogliono studiare i mercati con metodo. L’esperienza è pensata come un workspace unico: quotazioni e watchlist, charting avanzato, contesto di mercato e supporto AI, con un design pulito che riduce il rumore visivo e mette al centro i dati.',
      features: [
        'Interfaccia minimale ottimizzata per sessioni di analisi lunghe, con navigazione chiara tra terminale, mercati, notizie e metodo operativo.',
        'Copertura multi-asset: Forex, metalli, indici (US500, US100) e titoli tecnologici (es. NASDAQ), con ticker e variazioni in tempo reale.',
        'Grafici multi-timeframe (da M1 a W1) con candele, indicatori (SMA, EMA) e livelli di liquidità / supporti e resistenze.',
        'Sessione simulata e watchlist laterale per monitorare gli strumenti rilevanti durante la giornata.',
        'Feed news RSS integrato per correlare il price action alle headline di mercato.',
        'Assistente AI Ago per domande contestuali su strumenti, setup e flusso della piattaforma.',
        'Autenticazione utenti, piani e pagamenti per un modello SaaS scalabile (Firebase Auth, Stripe).',
        'Flusso demo e collegamento broker in sola lettura per esplorare il terminale senza esporre credenziali inutilmente.',
      ],
      stack: [
        'React',
        'Node.js',
        'Firebase Auth',
        'Stripe',
        'Gemini API',
        'RSS',
      ],
    },
    technologies: [
      'React',
      'Node.js',
      'Firebase',
      'Stripe',
      'Gemini API',
    ],
    siteUrl: null,
    demoPrivate: true,
    interactiveDemo: {
      src: '/demos/meridiano-demo.html',
      badgeLabel: 'Apri demo HTML interattiva',
    },
    previewImage: {
      src: '/images/meridiano-preview.jpg',
      alt: 'Anteprima piattaforma di trading Meridiano',
    },
    screenshots: [
      {
        id: 1,
        src: '/images/meridiano-preview.jpg',
        alt: 'Anteprima piattaforma di trading Meridiano — terminale, watchlist e grafico EUR/USD',
      },
    ],
  },
]

export const projectFilters = [
  { id: 'all', label: 'Tutti' },
  { id: 'published', label: 'Pubblicati' },
  { id: 'in-development', label: 'In sviluppo' },
]