# Conception de l'application **MiReDo** (Electron + React Multiplateforme avec gestion avancée de lecture PDF)

## 1. Présentation générale
**MiReDo** est une application multiplateforme développée avec **Electron** et **React**, compatible avec **Windows**, **macOS** et **Linux**. Elle permet la lecture, la recherche et la gestion de partitions musicales au format PDF, en servant de livre de chants numérique complet et esthétique.

L’interface moderne est décorée de **symboles musicaux** (notes, clés de sol, portées) et structurée en **onglets** :
- **Bibliothèque** : accès complet à tous les chants.
- **Recherche** : recherche par numéro ou type.
- **Favoris** : chants enregistrés.
- **À propos** : informations générales.

MiReDo offre une **expérience utilisateur fluide**, un **design clair/sombre** harmonisé et une **visionneuse PDF avancée** avec gestion des modes d’affichage et navigation entre partitions.

---

## 2. Objectifs fonctionnels
### 2.1 Fonctionnalités principales
- Lecture et affichage de partitions PDF locales.
- Recherche rapide par type et numéro.
- Navigation par onglets : Bibliothèque, Recherche, Favoris, À propos.
- Filtrage par catégorie de chant : FFPM, FF, AN, TS.(FFPM, Fihirana Fanampiny, Antema, Tsanta)
- Mode clair / sombre personnalisable.
- Gestion des favoris.
- Lecture **hors-ligne** complète.

### 2.2 Fonctionnalités avancées de lecture PDF
- **Modes de zoom personnalisés** :
  - **Page entière** : affiche la page complète avec marges équilibrées.
  - **Deux pages côte à côte** : si la partition comporte plusieurs pages, elles s’affichent par paires (gauche/droite), imitant un livre ouvert.
  - **Plein largeur** : la page remplit la largeur de la fenêtre, utile pour les grands écrans ou présentations.
- **Navigation inter-partitions** :
  - Lorsqu’un PDF est ouvert, l’utilisateur peut passer au **chant précédent** ou **suivant** directement depuis la visionneuse.
  - Cette navigation se base sur l’ordre défini dans la base de données (`chants_base.json` / `.db`).
- **Contrôles flottants** :
  - Zoom + / -
  - Page suivante / précédente
  - Plein écran 🎼
  - Boutons ⬅️ / ➡️ pour naviguer entre partitions voisines.

---

## 3. Architecture logicielle
### 3.1 Technologies retenues
- **Framework principal** : Electron (intégration native multiplateforme)
- **Frontend** : React (interface dynamique et composantielle)
- **Affichage PDF** : react-pdf (pdf.js)
- **Base de données** : SQLite ou JSON local (chants_base.json / chants_base.db)
- **Styling** : TailwindCSS + variables CSS (gestion des thèmes)
- **Packaging** : electron-builder (builds Windows, macOS, Linux)

### 3.2 Schéma d’architecture
```
+----------------------------------+
| Interface React (Renderer)      |
|----------------------------------|
| - Navigation par onglets         |
| - Lecture PDF avec modes Zoom    |
| - Navigation inter-partitions    |
| - Thèmes clair/sombre            |
+-----------------+----------------+
                  |
                  | IPC sécurisé (Electron)
                  v
+----------------------------------+
| Electron Main Process            |
|----------------------------------|
| - Gestion fichiers PDF           |
| - Lecture base JSON/SQLite       |
| - Sauvegarde préférences         |
+-----------------+----------------+
                  |
                  v
+----------------------------------+
| Système hôte (Windows/macOS/Linux)|
| - Fichiers PDF                   |
| - Config utilisateur             |
+----------------------------------+
```

---

## 4. Interface utilisateur (UI)
### 4.1 Barre de navigation principale
- Logo **MiReDo** (clé de sol stylisée)
- Onglets : Bibliothèque | Recherche | Favoris | À propos
- Sélecteur de thème (☀️ / 🌙)

### 4.2 Écrans des onglets
#### **Recherche**
- Sélection du type de partition (FFPM, FF, AN, TS) avec compteur.
- Champ de saisie du numéro de chant.
- Bouton de recherche.
- Résultat ouvrant le PDF directement.

#### **Bibliothèque**
- Liste complète des chants.
- Barre de recherche (titre / numéro).
- Filtres de type (FFPM, FF, AN, TS).
- Cartes avec : icône 🎵, titre, numéro, et bouton ♥️.

#### **Favoris**
- Liste des chants marqués.
- Option de suppression depuis la vue.

#### **À propos**
- Description de MiReDo, version, crédits, et contact.

### 4.3 Visionneuse PDF
- Zone centrale : affichage du PDF.
- **Modes de zoom** :
  1. **Page entière** — ajuste la page à la hauteur de la fenêtre.
  2. **Deux pages côte à côte** — affiche deux pages simultanément.
  3. **Plein largeur** — adapte la largeur de la page à la fenêtre.
- **Navigation inter-chant** :
  - Boutons ⬅️ / ➡️ pour naviguer vers le chant précédent ou suivant.
  - Affichage du titre du chant en cours en haut de la visionneuse.
- **Commandes flottantes** : Zoom, page suivante/précédente, plein écran.

---

## 5. Identité visuelle
- **Logo** : clé de sol stylisée intégrée au mot « MiReDo ».
- **Palette de couleurs** :
  - Thème clair : #FFF8E1 (ivoire), #8D6E63 (brun), #FFD54F (or).
  - Thème sombre : #121212, #1E1E1E, #D4AF37 (or profond), #90CAF9 (bleu clair).
- **Typographie** : Roboto Slab / Open Sans.
- **Icônes décoratives** : 🎵 🎶 🎼 🎹 pour les boutons et transitions.

---

## 6. Données et stockage
- **Base** : chants_base.json ou chants_base.db.
- **Préférences locales** : thème, mode de zoom par défaut, favoris, dernier chant ouvert.
- **Emplacement** :
  - Windows : `%AppData%/MiReDo`
  - macOS : `~/Library/Application Support/MiReDo`
  - Linux : `~/.config/MiReDo`

---

## 7. Compatibilité et sécurité
- Application **offline-first**.
- Accès fichiers restreint via IPC Electron.
- Support complet :
  - Windows 10/11
  - macOS Ventura+
  - Linux (Ubuntu, Fedora, Arch)

---

## 8. Expérience utilisateur (UX)
- Navigation fluide entre onglets et partitions.
- Transition animée entre les modes de zoom.
- Icônes musicales décoratives en arrière-plan.
- Raccourcis clavier :
  - Ctrl+F → recherche
  - Ctrl+↑ / ↓ → page suivante / précédente
  - Ctrl+← / → → chant précédent / suivant
  - Ctrl+0 → réinitialiser le zoom

---

## 9. Structure du projet
```
MiReDo/
├── assets/          # PDFs et icônes
├── data/            # chants_base.json / .db
├── electron/        # main.js, preload.js
├── src/             # React app
│   ├── components/  # Library, Search, Favorites, About, PdfViewer
│   ├── pages/       # Pages principales (onglets)
│   ├── hooks/       # Zoom, navigation PDF, thèmes
│   ├── themes/      # dark.css / light.css
│   └── App.jsx
├── public/          # logo, favicon
└── package.json
```

---

## 10. Conclusion
**MiReDo** associe la puissance d’**Electron** et la flexibilité de **React** pour offrir une expérience complète de lecture musicale. Grâce à la **visionneuse PDF avancée** intégrant plusieurs modes de zoom et la **navigation inter-chant**, l’utilisateur bénéficie d’une immersion fluide, intuitive et musicale, sur **Windows**, **macOS** et **Linux**.

