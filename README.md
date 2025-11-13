# MiReDo - Livre de chants numérique

Application de bureau multiplateforme (Electron + React) pour la lecture et la gestion de partitions musicales au format PDF.

## 🎵 Fonctionnalités

- ✅ Navigation par onglets (Bibliothèque, Recherche, Favoris, À propos)
- ✅ Recherche rapide par type et numéro
- ✅ Gestion des favoris avec sauvegarde automatique
- ✅ Thème clair/sombre personnalisable
- ✅ Interface avec 920+ chants répertoriés
- ✅ Raccourcis clavier pour navigation rapide
- 📄 Visionneuse PDF avancée (nécessite fichiers PDF - voir ci-dessous)

## 🚀 Installation et lancement

### Mode Web (prévisualisation dans Replit)
```bash
npm install
npm run dev
```
Accédez à http://localhost:5000

### Mode Desktop complet (local)
```bash
npm install
npm run dev:electron
```
Lance la fenêtre Electron avec l'application complète.

## 📂 Structure du projet

```
MiReDo/
├── electron/              # Processus Electron
│   ├── main.js           # Main process
│   └── preload.js        # Preload script
├── src/                  # Application React
│   ├── components/       # Composants UI
│   ├── hooks/            # Hooks personnalisés
│   ├── styles/           # Styles CSS
│   ├── App.jsx           # Composant racine
│   └── main.jsx          # Point d'entrée
├── data/                 # Base de données
│   └── chants_base.json  # 920+ chants
├── public/               # Assets publics
│   └── icons/            # Icônes musicales
└── assets/               # (À créer)
    └── pdfs/             # Fichiers PDF des partitions
```

## 📄 Configuration des fichiers PDF

**Important**: Pour utiliser la visionneuse PDF, vous devez ajouter les fichiers PDF des partitions:

1. Créez le dossier `assets/pdfs/` à la racine du projet
2. Ajoutez vos fichiers PDF nommés selon le schéma dans `chants_base.json` (ex: `1.pdf`, `2.pdf`, etc.)
3. Les PDFs seront automatiquement chargés dans la visionneuse

Structure attendue:
```
assets/
└── pdfs/
    ├── 1.pdf
    ├── 2.pdf
    ├── 3.pdf
    └── ...
```

## ⌨️ Raccourcis clavier

- `Ctrl + F` : Ouvrir la recherche
- `Ctrl + ↑/↓` : Page PDF suivante/précédente
- `Ctrl + ←/→` : Chant précédent/suivant
- `Ctrl + 0` : Réinitialiser le zoom

## 🎨 Thèmes

### Mode clair
- Fond ivoire (#FFF8E1)
- Accents or (#FFD54F) et brun (#8D6E63)

### Mode sombre
- Fond noir (#121212)
- Accents or profond (#D4AF37) et bleu (#90CAF9)

## 🔧 Technologies

- **Electron 28.0** - Framework desktop
- **React 18.2** - Interface utilisateur
- **Vite 5.0** - Build tool
- **TailwindCSS 3.4** - Styling
- **react-pdf 7.5** - Affichage PDF (nécessite fichiers PDF)

## 📝 Base de données

Le fichier `data/chants_base.json` contient les informations de 920+ chants:
- Type (FFPM, FF, AN, TS)
- Numéro
- Titre
- Référence PDF

## 🌐 Note sur l'environnement Replit

Cette application est conçue pour fonctionner comme **application de bureau**. Dans Replit:
- La version web React fonctionne en mode prévisualisation
- Electron ne peut pas s'exécuter (nécessite environnement graphique)
- Pour tester Electron, clonez le projet localement

## 🚀 Build pour production

```bash
npm run build
```

Pour créer des installateurs desktop, configurez electron-builder dans `package.json` et lancez:
```bash
npm install electron-builder --save-dev
# Puis configurez et buildez pour votre plateforme
```

## 📖 Documentation complète

Consultez `replit.md` pour plus de détails sur l'architecture et les fonctionnalités.

## 📄 Licence

MIT

---

Développé avec ❤️ pour les amoureux de la musique
