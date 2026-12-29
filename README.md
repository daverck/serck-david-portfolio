# David Serck — Portfolio Développeur Full-Stack

[![React 19](https://img.shields.io/badge/React-19.3-blue.svg)](https://react.dev/)
[![Vite 8](https://img.shields.io/badge/Vite-8.4-646CFF.svg)](https://vitejs.dev/)
[![React Router 8](https://img.shields.io/badge/React_Router-8.5-CA4245.svg)](https://reactrouter.com/)
[![Tailwind CSS 3](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC.svg)](https://tailwindcss.com/)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5.9-3178C6.svg)](https://www.typescriptlang.org/)
[![Vitest 5](https://img.shields.io/badge/Vitest-5.1-6E9F18.svg)](https://vitest.dev/)
[![Cloudflare Pages](https://img.shields.io/badge/Deploy-Cloudflare_Pages-F38020.svg)](https://pages.cloudflare.com/)

Site portfolio moderne, responsive (mobile-first), performant et accessible de **David Serck** (Développeur Full-Stack avec 6+ ans d'expérience, spécialisé en Angular, Python, Java Spring Boot et architectures IA / IoT).

Ce site est piloté dynamiquement par des données JSON exportées depuis [rxresu.me](https://rxresu.me/) et propose un support bilingue complet (Français / Anglais).

---

## 🌟 Fonctionnalités Clés

- **Support Bilingue (FR / EN)** :
  - Commutateur instantané de langue (`FR | EN`) dans le header et le menu mobile.
  - Double dataset dédié : `src/data/resume.fr.json` et `src/data/resume.en.json`, plus dictionnaires UI `src/locales/fr.ts` et `src/locales/en.ts`.
  - URLs dédiées par langue (`/fr/` et `/en/`), avec mémorisation de la préférence et redirection des anciennes URLs avec `?lang=`.

- **Hero & Identité Interactive** :
  - Badges scannables (expérience, stack principale, IA & IoT, localisation) et 3 actions rapides uniformisées (Explorer, Me contacter, Télécharger le CV PDF).
  - **Flip 3D interactif** sur le portrait : illustration Pixel Art par défaut avec bascule fluide vers le portrait photo haute résolution (`avatar_real.webp`), respectant `prefers-reduced-motion`.

- **3 Pages Employeurs Dédiées** :
  - **Konekto** ([`/fr/experience/konekto/`](https://daverck.github.io/serck-david-portfolio/fr/experience/konekto/)) : 7 projets détaillés (PEPPOL/UBL, migration Angular 21 / Spring Boot 4, pointage RH, IA YOLO & ChatGPT, Keycloak).
  - **Dstny** ([`/fr/experience/dstny/`](https://daverck.github.io/serck-david-portfolio/fr/experience/dstny/)) : 4 projets détaillés (lookup serveur haute disponibilité, CockroachDB, Redis, APIs Python Tornado, dashboards React).
  - **Micro Belgium Application - MBA** ([`/fr/experience/mba/`](https://daverck.github.io/serck-david-portfolio/fr/experience/mba/)) : 7 projets détaillés (flux de facturation e-fff, synchronisation .dbf via T-SQL, relevés CODA en PDF, synchronisation Google Classroom, transcription vocale .NET).
  - Recherche et filtrage interactif par technologie sur chaque page entreprise, et navigation rapide précédent/suivant entre employeurs.

- **Vitrine HealthKicks IoT** :
  - Présentation dédiée de l'écosystème connecté 4 tiers (ESP32-S3, Flutter, AWS IoT / FastAPI, Angular 22 / Three.js).
  - Exploration des 5 dépôts GitHub, badges de stack catégorisés et **modale de slides plein écran** lazy-loadée avec téléchargement PDF.

- **Animations Modernes & APIs Web Natives** :
  - **View Transitions API** (`TransitionLink`) : morphing fluide des badges et titres employeurs entre l'accueil et les pages `/experience/:slug/`, avec routage du focus clavier et dégradation gracieuse.
  - **CSS Scroll-Driven Animations** (`ScrollReveal`) : révélations au scroll sur le compositor GPU (`animation-timeline: view()`), avec fallback `IntersectionObserver` pour les anciens navigateurs.
  - **Spotlight Borders** (`spotlight-card`) : bordures lumineuses et léger reflet de surface suivant le curseur sans re-render React sur l'ensemble des cartes.
  - **Séparations diagonales interactives** (`SlantedSectionBackground`) : biseaux animés qui accélèrent et s'illuminent à l'approche du curseur.
  - **16 animations saisonnières & de fêtes** (`SeasonalEffects` lazy-loadé sur `<canvas>` + bouton on/off dans le header) : Neige, Feux d'artifice (Nouvel An & 21 juillet), Aurores boréales (21 déc.), Noël, Saint-Valentin, Pi Day (14 mars), Poisson d'avril (1er avril), Pâques (calcul automatique), Giboulées, Printemps, May the 4th (4 mai), Fête de la Musique (21 juin), Perséides (11–13 août), Été (lucioles), Automne (feuilles), Halloween. Prévisualisables à tout moment via `?season=<nom>` (`snow`, `fireworks`, `aurora`, `christmas`, `valentine`, `piday`, `aprilfools`, `easter`, `rain`, `petals`, `starfield`, `music`, `perseids`, `fireflies`, `leaves`, `halloween`, `none`).

- **UX, Accessibilité & Contact** :
  - **Dark / Light Mode** sans flash au chargement (script pre-paint dans `index.html`, contraste WCAG AA).
  - **Navigation avec scroll-spy** (`useActiveSection`), lien d'évitement (*skip-link*) et bouton retour en haut.
  - **Contact rapide** : copie en 1 clic de l'e-mail / téléphone avec toast, et téléchargement **vCard (`.vcf`)**.

- **SEO & Performance (Core Web Vitals)** :
  - Prérendu statique des pages d'accueil et employeurs dans les deux langues (`scripts/prerender.mjs`).
  - `sitemap.xml` et `robots.txt` générés automatiquement (`scripts/generate-sitemap.mjs`), métadonnées Open Graph, JSON-LD, URLs canoniques et `hreflang`.
  - Police variable **Inter** auto-hébergée (`@fontsource-variable/inter`), préchargement du sous-ensemble latin WOFF2 et de l'avatar LCP, code-splitting Vite (`react-vendor`, `icons`) et lazy-loading (`ChatBot`, `SeasonalEffects`, `HealthKicksSlidesModal`).

---

## 🛠️ Stack Technique

| Rôle | Technologie |
|---|---|
| **Langage** | TypeScript 5.9 |
| **Framework** | React 19.3 |
| **Routage** | React Router 8.5 (package unifié `react-router`) |
| **Bundler** | Vite 8.4 (moteur Rolldown) |
| **Styles & Police** | Tailwind CSS 3.4 + PostCSS + `@fontsource-variable/inter` |
| **Icônes** | Lucide React |
| **Tests** | Vitest 5.1 |
| **Assistant IA** | Cloudflare Workers + D1 + Gemini API |
| **Hébergement** | Cloudflare Pages / GitHub Pages |

---

## 📁 Structure du Projet

```text
serck-david-portfolio/
├── public/
│   ├── _headers                       # Headers HTTP de sécurité et cache immutable
│   ├── avatar_long_hair.webp          # Avatar Pixel Art (LCP Hero)
│   ├── avatar_real.webp               # Portrait photo haute résolution (flip Hero)
│   ├── cv-portfolio-serck-david*.pdf  # CVs téléchargeables FR & EN
│   ├── favicon.svg                    # Favicon monogramme 'DS'
│   ├── healthkicks.svg                # Logo HealthKicks
│   ├── healthkicks-slides/            # Présentation slides WebP & PDF
│   ├── og-preview.png                 # Aperçu Open Graph
│   └── resume.json                    # Données statiques
├── scripts/
│   ├── prerender.mjs                  # Prérendu statique SSR + preloads LCP/font
│   └── generate-sitemap.mjs           # Génération sitemap.xml et robots.txt
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── BackToTop.tsx          # Bouton flottant retour en haut
│   │   │   ├── Badge.tsx              # Badges statut et technos
│   │   │   ├── Breadcrumb.tsx         # Fil d'Ariane avec View Transitions
│   │   │   ├── ChatBot.tsx            # Assistant IA bilingue (lazy-loadé)
│   │   │   ├── ExternalLink.tsx       # Liens externes sécurisés
│   │   │   ├── Icons.tsx              # Icônes SVG officielles (GitHub, LinkedIn)
│   │   │   ├── LanguageToggle.tsx     # Commutateur FR / EN
│   │   │   ├── RichHtml.tsx           # Rendu HTML typographique
│   │   │   ├── ScrollReveal.tsx       # CSS Scroll-Driven Animations + fallback IO
│   │   │   ├── SeasonalEffects.tsx    # Moteur canvas des 16 ambiances (lazy-loadé)
│   │   │   ├── SeasonalToggle.tsx     # Bouton on/off des animations saisonnières
│   │   │   ├── SeoMetadata.tsx        # Balises SEO dynamiques côté client
│   │   │   ├── SlantedSectionBackground.tsx # Séparations diagonales interactives
│   │   │   ├── ThemeToggle.tsx        # Bascule Dark / Light mode
│   │   │   └── TransitionLink.tsx     # Wrapper View Transitions API + focus routing
│   │   ├── education/
│   │   │   ├── EducationCard.tsx      # Carte diplôme / formation
│   │   │   ├── InterestsCard.tsx      # Carte profil & loisirs
│   │   │   └── LanguagesCard.tsx      # Carte jauges linguistiques
│   │   ├── experience/
│   │   │   ├── EmployerCard.tsx       # Aperçu employeur (morphing View Transition)
│   │   │   ├── EmployerHero.tsx       # En-tête de la page employeur
│   │   │   ├── EmployerNav.tsx        # Navigation rapide inter-employeurs
│   │   │   └── ProjectCard.tsx        # Fiche détaillée de projet
│   │   ├── layout/
│   │   │   ├── AmbientBackground.tsx  # Orbes ambiants + halo curseur
│   │   │   ├── Header.tsx             # Navigation sticky avec scroll-spy
│   │   │   └── Layout.tsx             # Enveloppe globale, skip-link & lazy widgets
│   │   ├── sections/
│   │   │   ├── Hero.tsx               # Hero scannable + flip Pixel Art / photo
│   │   │   ├── ExperienceTimeline.tsx # Aperçu des 3 entreprises
│   │   │   ├── Skills.tsx             # Compétences filtrables par catégorie
│   │   │   ├── Education.tsx          # Diplômes, langues & profil
│   │   │   ├── HealthKicksShowcase.tsx # Vitrine projet IoT/IA HealthKicks
│   │   │   ├── HealthKicksSlidesModal.tsx # Visionneuse de slides (lazy-loadée)
│   │   │   └── Contact.tsx            # Coordonnées, vCard (.vcf) & réseaux
│   │   └── skills/
│   │       └── SkillCategoryCard.tsx  # Carte catégorie de compétences
│   ├── context/
│   │   ├── LanguageContext.tsx        # Gestion du bilinguisme FR/EN
│   │   ├── SeasonalContext.tsx        # État & persistance des effets saisonniers
│   │   └── ToastContext.tsx           # Notifications flottantes (copie email/tél.)
│   ├── data/
│   │   ├── employers.ts               # Données & helpers des 3 employeurs (+ tests)
│   │   ├── resume.fr.json             # Données CV en français
│   │   └── resume.en.json             # Données CV en anglais
│   ├── hooks/
│   │   └── useActiveSection.ts        # Hook scroll-spy pour la navbar
│   ├── locales/
│   │   ├── fr.ts                      # Traductions françaises
│   │   ├── en.ts                      # Traductions anglaises
│   │   └── index.ts                   # Export centralisé des locales
│   ├── pages/
│   │   ├── HomePage.tsx               # Page d'accueil complète
│   │   └── EmployerDetailPage.tsx     # Page employeur localisée (/fr/ et /en/)
│   ├── types/
│   │   └── resume.ts                  # Schéma TypeScript exhaustif
│   ├── utils/
│   │   ├── chatMarkdown.ts            # Parseur Markdown sécurisé pour le ChatBot (+ tests)
│   │   ├── scrollSpy.ts               # Calcul de section active (+ tests)
│   │   ├── seasonal.ts                # Calendrier saisonnier & Pâques (+ tests)
│   │   ├── spotlight.ts               # Gestionnaire CSS pointer pour spotlight-card
│   │   └── vcard.ts                   # Générateur vCard .vcf (+ tests)
│   ├── App.tsx                        # Configuration des routes et providers
│   ├── main.tsx                       # Point d'entrée React 19, police Inter & analytics
│   ├── seo.ts                         # Génération métadonnées & JSON-LD (+ tests)
│   └── index.css                      # Directives Tailwind, boutons, spotlight & animations CSS
├── worker/
│   ├── src/index.ts                   # Cloudflare Worker du ChatBot Gemini (+ tests)
│   ├── migrations/                    # Migrations SQL Cloudflare D1
│   └── wrangler.jsonc                 # Config Worker, rate-limit & D1
├── index.html                         # HTML principal avec script pre-paint Dark Mode
├── package.json                       # Dépendances et scripts pnpm
├── tailwind.config.js                 # Configuration Tailwind CSS
├── tsconfig.json                      # Configuration TypeScript strict
└── vite.config.ts                     # Configuration Vite 8 & découpage de chunks
```

---

## 🚀 Démarrage Rapide

### Prérequis
- **Node.js** `>= 22.12.0` (testé avec **Node v24 LTS**)
- **pnpm** `>= 9.0.0` (configuré via `packageManager: pnpm@9.0.5`)

### Installation des dépendances
```bash
pnpm install
```

### Lancer le serveur de développement
```bash
pnpm dev
```
Accédez au site sur `http://localhost:3000/fr/` (ou ajoutez `?season=fireworks`, `?season=aurora`, etc. pour tester les animations saisonnières).

### Lancer les tests unitaires & la vérification TypeScript
```bash
pnpm test
```
Mode watch pendant le développement :
```bash
pnpm test:watch
```

### Compiler pour la production (typecheck + Vite + prérendu + sitemap)
```bash
pnpm build
```
Les fichiers statiques optimisés sont générés dans `dist/`.

### Prévisualiser le build localement
```bash
pnpm preview
```

---

## ⚙️ Variables d'Environnement (Optionnelles)

| Variable | Usage |
|---|---|
| `VITE_CHATBOT_API_URL` | URL complète de l'endpoint `/api/chat` du Worker Cloudflare (valeur par défaut configurée pour la production). |
| `VITE_CF_BEACON_TOKEN` | Token **Cloudflare Web Analytics** injecté automatiquement en production via `src/main.tsx` (`spa: true`). |
| `VITE_SITE_URL` | URL canonique utilisée pour le SEO, `sitemap.xml` et `robots.txt`. |
| `VITE_BASE_PATH` | Chemin de base Vite (par défaut `/serck-david-portfolio/` sur GitHub Actions, `/` ailleurs). |

---

## ☁️ Déploiement sur Cloudflare Pages

1. Connectez votre dépôt GitHub à **Cloudflare Pages**.
2. Renseignez les paramètres de build suivants :
   - **Framework preset** : `None` ou `Vite`
   - **Build command** : `pnpm build`
   - **Build output directory** : `dist`
   - **Variables d'environnement** (optionnel) : `NODE_VERSION = 22`, `VITE_CF_BEACON_TOKEN`, `VITE_SITE_URL`
3. Déployez ! Les pages `/fr/`, `/en/` et leurs pages employeurs sont prérendues dans `dist/`.

---

## 💬 Assistant conversationnel (Cloudflare Workers + Gemini)

Le widget React bilingue (`ChatBot.tsx`) appelle un Worker indépendant dans `worker/`. Le Worker embarque le corpus de connaissances, valide les messages, limite chaque IP à 12 requêtes/minute, journalise les échanges dans Cloudflare D1 (`CHAT_LOGS_DB`) et interroge Gemini côté serveur avec bascule automatique sur un modèle de secours en cas d'indisponibilité. La clé Gemini ne doit jamais être ajoutée au frontend.

Le modèle configuré dans `worker/wrangler.jsonc` est `gemini-3-flash-preview` (modifiable via la variable `GEMINI_MODEL`).

### Développement local

Dans `worker/.dev.vars` (ignoré par Git) :

```dotenv
GEMINI_API_KEY=votre_cle_gemini
```

Dans `.env.local` à la racine du portfolio :

```dotenv
VITE_CHATBOT_API_URL=http://localhost:8787/api/chat
```

Dans deux terminaux, lancez le Worker et le frontend :

```bash
npx wrangler@latest dev --config worker/wrangler.jsonc --port 8787
```

```bash
pnpm dev
```

### Déploiement du Worker

```bash
npx wrangler@latest login
npx wrangler@latest secret put GEMINI_API_KEY --config worker/wrangler.jsonc
npx wrangler@latest deploy --config worker/wrangler.jsonc
```

Le Worker autorise `localhost` en développement ainsi que `https://daverck.github.io` et `https://portfolio.serckdavid.workers.dev` en production. Pour GitHub Pages, définissez la variable publique `VITE_CHATBOT_API_URL` dans **Settings → Secrets and variables → Actions → Variables** (jamais la clé Gemini).

---

## 👤 Contact

- **David Serck** — Développeur Full-Stack
- **Email** : [serckdavid@gmail.com](mailto:serckdavid@gmail.com)
- **LinkedIn** : [linkedin.com/in/serck-david](https://linkedin.com/in/serck-david)
- **GitHub** : [@daverck](https://github.com/daverck)
- **Localisation** : Wavre, Belgique
