# MiReDo - Livre de chants numérique

## Vue d'ensemble

**MiReDo** est une application de bureau multiplateforme (Electron + React) pour la lecture, la recherche et la gestion de partitions musicales au format PDF. Elle sert de livre de chants numérique complet avec une interface moderne et intuitive.

## État actuel du projet

### ✅ Fonctionnalités implémentées

1. **Architecture Electron + React**
   - Main process Electron avec IPC sécurisé
   - Preload script pour l'isolation contextuelle
   - Interface React avec Vite

2. **Navigation par onglets**
   - Bibliothèque : Accès à tous les 920+ chants
   - Recherche : Recherche rapide par type et numéro
   - Favoris : Gestion des chants favoris
   - À propos : Information sur l'application

3. **Système de thèmes**
   - Mode clair (palette ivoire/brun/or)
   - Mode sombre (palette gris foncé/or/bleu)
   - Transition fluide entre les thèmes
   - Variables CSS personnalisées

4. **Composants principaux**
   - Library : Liste complète avec recherche et filtres
   - Search : Recherche par type (FFPM, FF, AN, TS) et numéro
   - Favorites : Affichage et gestion des favoris
   - About : Informations et raccourcis clavier
   - PdfViewer : Visionneuse avec modes de zoom et navigation

5. **Gestion des données**
   - Base de données JSON locale (chants_base.json)
   - Sauvegarde des préférences utilisateur
   - Gestion des favoris persistante

6. **Raccourcis clavier**
   - Ctrl+F : Recherche
   - Ctrl+↑/↓ : Navigation entre pages
   - Ctrl+←/→ : Navigation entre chants
   - Ctrl+0 : Réinitialiser le zoom

## Structure du projet

```
MiReDo/
├── electron/              # Processus principal Electron
│   ├── main.js           # Main process avec IPC
│   └── preload.js        # Script de préchargement
├── src/                  # Application React
│   ├── components/       # Composants UI
│   │   ├── Library.jsx
│   │   ├── Search.jsx
│   │   ├── Favorites.jsx
│   │   ├── About.jsx
│   │   └── PdfViewer.jsx
│   ├── hooks/            # Hooks personnalisés
│   │   └── useKeyboardShortcuts.js
│   ├── styles/           # Styles CSS
│   │   └── index.css
│   ├── App.jsx           # Composant racine
│   └── main.jsx          # Point d'entrée React
├── data/                 # Données
│   └── chants_base.json  # Base de données des chants
├── public/               # Assets publics
│   └── icons/            # Icônes musicales
└── package.json          # Configuration npm
```

## Prochaines étapes (pour déploiement local)

1. **PDF Viewer complet**
   - Intégrer react-pdf pour l'affichage réel des PDFs
   - Ajouter les fichiers PDF dans `assets/pdfs/`

2. **Build et packaging**
   - Utiliser electron-builder pour créer les installateurs
   - Windows (.exe), macOS (.dmg), Linux (.deb, .AppImage)

3. **Fonctionnalités avancées**
   - Navigation entre pages PDF
   - Zoom personnalisé
   - Impression des partitions
   - Listes de lecture personnalisées

## Note sur l'environnement Replit

Cette application est conçue comme une **application de bureau Electron**. Dans l'environnement Replit (cloud), seule la partie web React peut être prévisualisée car Electron nécessite un environnement graphique de bureau complet.

Pour tester l'application complète avec Electron :
1. Cloner le projet localement
2. Installer les dépendances : `npm install`
3. Lancer la version web uniquement : `npm run dev` (accessible sur http://localhost:5000)
4. Lancer la version desktop Electron : `npm run dev:electron` (ouvre la fenêtre Electron)
5. Build pour production : `npm run build` (nécessite configuration electron-builder)

## Technologies utilisées

- **Electron 28.0** - Framework desktop multiplateforme
- **React 18.2** - UI framework
- **Vite 5.0** - Build tool moderne
- **TailwindCSS 3.4** - Framework CSS utility-first
- **react-pdf 7.5** - Affichage PDF
- **concurrently** - Exécution parallèle des processus
- **wait-on** - Synchronisation des processus

## Palette de couleurs

### Thème clair
- Background: #FFF8E1 (ivoire)
- Primary: #FFD54F (or)
- Secondary: #8D6E63 (brun)
- Text: #3E2723 (brun foncé)

### Thème sombre
- Background: #121212 (noir profond)
- Primary: #D4AF37 (or profond)
- Secondary: #90CAF9 (bleu clair)
- Text: #E0E0E0 (gris clair)

## Contact et support

Application développée avec ❤️ pour les amoureux de la musique.
Version: 1.0.0
