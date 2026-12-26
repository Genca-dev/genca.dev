# genca.dev — Portfolio di Gabriel Genca

Portfolio personale di Gabriel Genca, web developer e digital builder. Presenta progetti, stack e contatti in un’interfaccia minimale, pensata per clienti e collaborazioni.

Sito: [https://genca-dev.vercel.app](https://genca-dev.vercel.app)
Repository: [https://github.com/Genca-dev/genca.dev](https://github.com/Genca-dev/genca.dev)

## Stack tecnologico

Basato sui pacchetti dichiarati in `package.json`:

| Area | Tecnologie |
| --- | --- |
| UI | React 19, React DOM |
| Stile | Tailwind CSS 4 (`@tailwindcss/vite`) |
| Icone | Lucide React |
| Backend / dati | Firebase (Firestore) per il log dei consensi cookie |
| Tooling | Vite, plugin React per Vite, Oxlint |
| Tipi | `@types/react`, `@types/react-dom` |

## Funzionalità principali

- **Dark / Light mode** con preferenza salvata e toggle nella navbar
- **Anteprime interattive dei progetti**, con schede, modale di dettaglio e demo
- **Design responsive** per desktop e mobile
- **Consenso cookie** con categorie necessarie, analitiche e marketing; il log anonimo viene salvato su Firebase Firestore
- Sezioni portfolio: hero, progetti, stack e contatti

## Sviluppo locale

Requisiti: Node.js e npm.

```bash
npm install
cp .env.example .env
npm run dev
```

Poi apri l’URL indicato da Vite (di solito `http://localhost:5173`).

Compila le variabili in `.env` usando solo i nomi presenti in `.env.example`:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

**Non inserire chiavi, token o valori reali di `.env` in questo README, in commit o in issue pubbliche.** Il file `.env` resta locale e non va versionato.

Altri comandi utili:

```bash
npm run build    # build di produzione
npm run preview  # anteprima della build
npm run lint     # controllo con Oxlint
```
