# 🎁 Secret Santa

Application web ludique et interactive pour organiser un **Secret Santa** (Père Noël Secret) entre amis, en famille ou entre collègues, sur un seul appareil partagé (**mode _Pass & Play_**).

---

## ✨ Le concept

L'idée derrière ce projet est de transformer un tirage au sort classique en un vrai moment de jeu et de surprise.

Pour cela, la direction artistique et l'expérience utilisateur s'inspirent directement des **applications mobiles éducatives et ludiques pour enfants** — comme **Duolingo** et autres apps colorées et chaleureuses :

- 🎨 **Une identité visuelle joyeuse et expressive** : avatars d'animaux festifs illustrés (renne, renard, ours, pingouin, lapin, écureuil), typographie ronde (_Sour Gummy_), couleurs franches sur fond bleu nuit et gros boutons en relief façon jeu mobile qui s'enfoncent au clic.
- 🎬 **Beaucoup d'animations pour un rendu ultra ludique et amusant** : chaque transition, ajout de joueur et surtout l'ouverture du cadeau sont chorégraphiés avec **Motion** pour faire monter la tension et créer l'effet « wahou » à chaque tour.
- 👨‍👩‍👧‍👦 **Pensé pour tout le monde** : même si les codes visuels rappellent les applications enfantines, l'application est conçue pour des groupes d'amis, des familles, des équipes ou des soirées — petits et grands.
- 📱 **Conçu Mobile-First → Tablette → PC** : optimisé en priorité pour se passer le téléphone de main en main, tout en s'adaptant naturellement aux tablettes et aux grands écrans.

> Projet réalisé dans le cadre du module **R5.05 — Développement front** (BUT MMI 3).
> Déploiement continu configuré via GitHub Actions vers GitHub Pages : [`jeanjeanpaugnat.github.io/secret-santa`](https://jeanjeanpaugnat.github.io/secret-santa/)

---

## 📸 Aperçu des écrans clés

<table>
  <tr>
    <td align="center">
      <img src="./public/homepage.png" alt="Écran d'accueil Secret Santa" width="220" /><br />
      <strong>1. Accueil illustré</strong><br />
      <sub>Lancer ou reprendre une partie</sub>
    </td>
    <td align="center">
      <img src="./public/add-person.png" alt="Écran de gestion des participants" width="220" /><br />
      <strong>2. Participants</strong><br />
      <sub>Ajout, suppression et avatars uniques</sub>
    </td>
    <td align="center">
      <img src="./public/turn-person.png" alt="Écran de tour d'un joueur" width="220" /><br />
      <strong>3. Tour du joueur</strong><br />
      <sub>Mode <em>Pass &amp; Play</em> anti-spoiler</sub>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td align="center">
      <img src="./public/tap-to-open.png" alt="Écran interactif pour ouvrir le cadeau" width="220" /><br />
      <strong>4. Cadeau interactif</strong><br />
      <sub>Chute, rebond et mise en tension</sub>
    </td>
    <td align="center">
      <img src="./public/discover-person.png" alt="Écran de révélation du destinataire" width="220" /><br />
      <strong>5. Révélation animée</strong><br />
      <sub>Rayons, confettis et prénom lettre par lettre</sub>
    </td>
  </tr>
</table>

---

## 🚀 Fonctionnalités

- **Accueil & reprise de session** : accès rapide à une nouvelle partie ou reprise automatique de la session en cours (sauvegardée dans le `localStorage` sous la clé `secret-santa:v1`).
- **Gestion des participants** :
  - Ajout de prénoms via une modale dédiée (validation à la touche `Entrée` ou au bouton).
  - Validation stricte : interdiction des champs vides, longueur maximale de 30 caractères et interdiction des doublons insensible à la casse (`"Lucas"` = `"lucas"`, tout en distinguant les accents).
  - Attribution automatique et équilibrée parmi **6 avatars d'animaux festifs**.
  - Suppression dynamique d'un joueur et blocage du tirage en dessous de **3 participants**.
- **Algorithme de tirage équitable** :
  - Mélange de **Fisher-Yates** répété jusqu'à obtenir un **dérangement** complet (personne ne s'offre un cadeau à lui-même, chacun donne et reçoit exactement une fois).
  - Solution de repli garantie en cas de tirage statistiquement improbable.
- **Parcours anti-spoiler (_Pass & Play_)** :
  - Aucune paire n'est affichée en clair pendant le tirage.
  - Chaque joueur passe à son tour, touche son cadeau pour découvrir son destinataire, puis appuie sur _« C'est noté, je cache »_ avant de passer l'appareil au suivant.
- **Outils organisateur (en fin de tirage)** :
  - Page **Récapitulatif complet** protégée par une modale d'avertissement anti-spoiler.
  - Options pour **refaire le tirage** ou **modifier la liste des joueurs** (avec confirmation).
- **Accessibilité** : respect du paramètre système « réduire les animations » (`MotionConfig reducedMotion="user"`), focus clavier géré sur le cadeau (`Entrée` / `Espace`) et labels ARIA.

---

## 🎬 Animations & micro-interactions

Toutes les animations clés sont pilotées par **Motion (`motion/react`)** :

- **Transitions d'écrans** : `AnimatePresence` avec glissements fluides et effet ressort (`spring`).
- **Écran d'accueil** : zoom doux sur l'illustration, rebond du logo SVG et apparition progressive du bouton principal.
- **Boutons 3D _« Chunky »_** : ombre portée formant une tranche colorée qui se tasse au clic pour un retour tactile immédiat.
- **Séquence d'ouverture du cadeau** (`RevealDialog.tsx`), inspirée des ouvertures de coffres de jeux mobiles :
  1. **Chute & impact** : le cadeau tombe avec accélération, s'écrase (_squash & stretch_) et fait légèrement trembler l'écran.
  2. **Attente interactive** : le joueur touche le cadeau (ou valide au clavier).
  3. **Montée en tension** : tremblements croissants, grossissement et halo lumineux doré.
  4. **Ouverture & explosion** : flash blanc, apparition du cadeau ouvert, rayons de lumière oscillants en continu, gerbe de **34 rubans et étoiles** (`GiftBurst.tsx`) et révélation du prénom **lettre par lettre avec rebond**.
  5. **Sécurité** : le bouton de fermeture n'apparaît qu'une fois l'animation jouée pour éviter les clics accidentels.

---

## 🛠️ Technologies utilisées

| Technologie | Version | Rôle dans le projet |
| --- | --- | --- |
| **[React](https://react.dev/)** | `^19.3.1` | Interface utilisateur en Single Page Application (SPA) |
| **[TypeScript](https://www.typescriptlang.org/)** | `~7.0.2` | Typage statique et fiabilité du code |
| **[Vite](https://vite.dev/)** | `^8.4.0` | Serveur de développement et build de production |
| **[Tailwind CSS](https://tailwindcss.com/)** | `^4.3.5` | Styling utilitaire mobile-first et tokens de thème (`@theme` via `@tailwindcss/vite`) |
| **[Motion](https://motion.dev/)** (`motion/react`) | `^15.0.2` | Moteur d'animations (transitions, ressorts, séquence du cadeau, particules, `reducedMotion`) |
| **[Fontsource](https://fontsource.org/)** | `^5.3.1` | Polices auto-hébergées **Sour Gummy Variable** (titres ludiques) et **Inter Variable** (texte) |
| **[Vitest](https://vitest.dev/)** | `^5.1.2` | Tests unitaires de l'algorithme de tirage et de la validation des noms |
| **[Oxlint](https://oxc.rs/)** | `^1.94.0` | Linting rapide du code source |
| **GitHub Actions & Pages** | — | Build et déploiement automatiques à chaque push sur `main` |

---

## 📁 Structure du projet

```text
secret-santa/
├── public/                 # Favicon et captures d'écran utilisées dans ce README
├── src/
│   ├── assets/             # Illustrations, icônes SVG, planches de cadeaux et d'avatars
│   ├── components/
│   │   ├── draw/           # Boîte cadeau, explosion de particules, révélation, récapitulatif
│   │   ├── participants/   # Modale d'ajout et liste des joueurs
│   │   └── ui/             # Composants réutilisables (ChunkyButton, AnimalAvatar, Modal…)
│   ├── hooks/              # État global et persistance (useSecretSanta)
│   ├── lib/                # Algorithme de tirage, validation, avatars, localStorage + tests
│   ├── screens/            # HomeScreen, ParticipantsScreen, DrawScreen
│   ├── App.tsx             # Navigation entre écrans avec MotionConfig & AnimatePresence
│   ├── index.css           # Thème personnalisé Tailwind v4 et styles de base mobile-first
│   └── types.ts            # Types TypeScript de l'application
└── vite.config.ts          # Configuration Vite (base GitHub Pages + plugin Tailwind)
```

---

## 💻 Installation & commandes

### Prérequis

- **Node.js** 22+ recommandé (aligné avec le workflow GitHub Actions)
- **npm**

### Lancer en local

```bash
git clone https://github.com/JeanJeanPaugnat/secret-santa.git
cd secret-santa
npm install
npm run dev
```

### Scripts disponibles

| Commande | Action |
| --- | --- |
| `npm run dev` | Lance le serveur de développement Vite |
| `npm run build` | Vérifie les types TypeScript (`tsc -b`) et compile l'app dans `dist/` |
| `npm run preview` | Prévisualise localement le build de production |
| `npm run test` | Exécute les tests unitaires avec Vitest |
| `npm run lint` | Analyse le code avec Oxlint |
