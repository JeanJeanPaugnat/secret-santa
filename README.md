# 🎁 Secret Santa

Application web ludique pour organiser un **Secret Santa** sur un seul appareil partagé (**mode _Pass & Play_**).

Inspirée des applications mobiles éducatives et ludiques pour enfants (comme **Duolingo**), l'interface mise sur des visuels colorés, des avatars d'animaux festifs, des boutons en relief et de nombreuses animations (**Motion**) pour rendre le tirage amusant et vivant — **à destination de tout le monde**, entre amis, en famille ou entre collègues. Le tout pensé **mobile-first → tablette → PC**.

Démo : [jeanjeanpaugnat.github.io/secret-santa](https://jeanjeanpaugnat.github.io/secret-santa/)

## 📸 Aperçu des écrans clés

<table>
  <tr>
    <td align="center">
      <img src="./public/homepage.png" alt="Écran d'accueil" width="180" /><br />
      <strong>Accueil</strong><br />
      <sub>Landing page</sub>
    </td>
    <td align="center">
      <img src="./public/add-person.png" alt="Gestion des participants" width="180" /><br />
      <strong>Participants</strong><br />
      <sub>Ajout &amp; avatars</sub>
    </td>
    <td align="center">
      <img src="./public/turn-person.png" alt="Tour du joueur" width="180" /><br />
      <strong>Tour du joueur</strong><br />
      <sub>Anti-spoiler</sub>
    </td>
    <td align="center">
      <img src="./public/tap-to-open.png" alt="Cadeau interactif" width="180" /><br />
      <strong>Ouverture</strong><br />
      <sub>Cadeau animé</sub>
    </td>
    <td align="center">
      <img src="./public/discover-person.png" alt="Révélation du destinataire" width="180" /><br />
      <strong>Révélation</strong><br />
      <sub>Rayons &amp; confettis</sub>
    </td>
  </tr>
</table>

## 🛠️ Technologies utilisées

- **React 19** & **TypeScript** — interface SPA typée
- **Vite 8** — serveur de dev et build
- **Tailwind CSS v4** (`@tailwindcss/vite`) — styling utilitaire mobile-first et thème personnalisé
- **Motion** (`motion/react`) — transitions d'écrans, ressorts, séquence d'ouverture du cadeau et confettis
- **Fontsource** — polices _Sour Gummy Variable_ et _Inter Variable_
- **Vitest** & **Oxlint** — tests unitaires et linting
- **GitHub Actions / Pages** — déploiement automatique

## 📁 Structure du projet

```text
secret-santa/
├── public/                 # Favicon et captures d'écran du README
├── src/
│   ├── assets/             # Illustrations, icônes SVG et planches d'avatars/cadeaux
│   ├── components/
│   │   ├── draw/           # Boîte cadeau, particules, révélation, récapitulatif
│   │   ├── participants/   # Modale d'ajout et liste des joueurs
│   │   └── ui/             # Composants réutilisables (ChunkyButton, AnimalAvatar, Modal…)
│   ├── hooks/              # État global et persistance (useSecretSanta)
│   ├── lib/                # Algorithme de tirage, validation, avatars, localStorage + tests
│   ├── screens/            # HomeScreen, ParticipantsScreen, DrawScreen
│   ├── App.tsx             # Navigation animée (MotionConfig & AnimatePresence)
│   └── index.css           # Tokens Tailwind v4 et styles de base
└── vite.config.ts
```

## 💻 Lancer en local

```bash
npm install
npm run dev
```

Autres scripts : `npm run build`, `npm run preview`, `npm run test`, `npm run lint`.
