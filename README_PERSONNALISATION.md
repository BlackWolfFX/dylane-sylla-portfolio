# 📖 Guide Complet : Comment Personnaliser ce Portfolio

Ce guide s'adresse particulièrement aux **débutants en programmation**. Il explique pas à pas comment modifier les textes, photos, compétences, projets, couleurs et comment mettre le site en ligne gratuitement.

---

## 📁 Architecture du Projet

```text
Portfolio/
│
├── index.html          # Page d'accueil principale
├── about.html          # Page "À propos" & biographie
├── skills.html         # Page des compétences & barres animées
├── education.html      # Page de formation (Sup'Info & modules)
├── projects.html       # Page des projets (BlackWolfFX, etc.)
├── services.html       # Page des services proposés
├── interests.html      # Page des passions (Trading, IA, etc.)
├── contact.html        # Page de contact avec validation JS
├── 404.html            # Page d'erreur 404 sur-mesure
│
├── css/
│   ├── style.css       # Palette White & Gold, typographies, boutons, cartes
│   ├── responsive.css  # Gestion des téléphones, tablettes et menu mobile
│   └── animations.css  # Préloader, curseur, machine à écrire et scroll
│
├── js/
│   ├── main.js         # Navigation, validation formulaire, back-to-top
│   ├── animation.js    # Animations au scroll, compteurs, typewriter
│   ├── particles.js    # Arrière-plan de particules dorées canvas
│   └── cursor.js       # Curseur personnalisé interactif
│
├── images/             # Vos photos et graphismes
│   ├── profile.jpg     # Votre photo de profil
│   ├── hero.png        # Illustration d'accueil
│   ├── blackwolffx.png # Image de démonstration de votre projet
│   ├── background.jpg  # Arrière-plan optionnel
│   └── logo.png        # Votre logo monogramme (DS)
│
├── cv/
│   └── cv.pdf          # Votre fichier de Curriculum Vitae (PDF)
│
└── README_PERSONNALISATION.md # Ce guide d'explications
```

---

## 1. 🖼️ Où remplacer votre photo et images ?

Toutes vos images sont stockées dans le dossier `images/`.

1. **Photo de Profil (`profile.jpg`)** :
   - Remplacez le fichier `images/profile.jpg` par votre propre photo au format JPG ou PNG.
   - Veillez à conserver le même nom de fichier `profile.jpg` ou mettez à jour la balise `<img src="images/votre-photo.jpg">` dans `index.html` et `about.html`.
2. **Logo Monogramme (`logo.png`)** :
   - Remplacez le fichier `images/logo.png` par votre propre logo transparent.
3. **Image du Projet (`blackwolffx.png`)** :
   - Remplacez l'image `images/blackwolffx.png` par la capture d'écran de votre propre projet.

---

## 2. ✍️ Où modifier votre nom et vos informations ?

Toutes les informations personnelles sont facilement repérables grâce à des commentaires HTML dans les fichiers :

- **Votre Nom ("Dylane Sylla")** :
  - Ouvrez les fichiers `.html` et recherchez `Dylane` ou `Sylla`.
  - Vous pouvez le remplacer dans la barre de navigation `<span class="brand-name">` et dans le footer.
- **Votre présentation et votre biographie** :
  - Rendez-vous dans `about.html` et recherchez la section `<!-- MODIFIER TEXTE DE PRESENTATION DYLANE SYLLA -->`.
- **Vos liens de réseaux sociaux (GitHub, LinkedIn, Twitter/X)** :
  - Dans les fichiers `.html`, recherchez la section `<div class="social-icons">`.
  - Remplacez les liens `href="https://github.com/BlackWolfFX"` par vos propres profils.

---

## 3. 📊 Où modifier ou ajouter des compétences ?

Ouvrez le fichier **`skills.html`** :

1. **Modifier le pourcentage d'une compétence existante** :
   - Repérez la compétence (ex: HTML5 ou JavaScript).
   - Changez le texte affiché : `<span style="font-weight: 700;">90%</span>`.
   - Changez la valeur de l'attribut : `<div class="skill-bar-fill" data-percentage="90%"></div>`.
2. **Ajouter une nouvelle compétence** :
   - Dupliquez simplement un bloc entier `<div class="glass-card skill-card ...">...</div>`.
   - Modifiez le nom de la technologie et choisissez l'icône appropriée sur [FontAwesome Icons](https://fontawesome.com/icons).

---

## 4. 🚀 Où ajouter de nouveaux projets ?

Ouvrez le fichier **`projects.html`** :

1. Repérez la section `<!-- PROJET EXEMPLE 2 (A PERSONNALISER) -->`.
2. Modifiez le titre, la description, les badges de technologies (`<span>PHP</span>`) et les liens vers le code source GitHub (`href="https://github.com/votre-compte/votre-projet"`).
3. Pour ajouter un 4ème ou 5ème projet, copiez/collez un bloc `<div class="glass-card ...">`.

---

## 5. 🎨 Où modifier les couleurs du site (Theme White & Gold) ?

Toutes les couleurs sont centralisées au début du fichier **`css/style.css`** sous la règle `:root` :

```css
:root {
    /* 🎨 PALETTE DE COULEURS */
    --gold-primary: #D4AF37;       /* Or principal */
    --gold-light: #F3E5AB;         /* Or clair */
    --gold-dark: #AA7C11;          /* Or sombre */
    --bg-main: #FFFFFF;            /* Fond blanc principal */
    --text-primary: #1A1A1A;       /* Couleur des titres et textes principaux */
}
```

*Astuce* : Si vous souhaitez tester un thème Bleu & Argent, il vous suffit de remplacer `#D4AF37` par une nuance de bleu (ex: `#1E90FF`). Tout le site s'adaptera automatiquement !

---

## 6. 📄 Où remplacer votre CV PDF ?

1. Déposez votre fichier CV au format PDF dans le dossier `cv/`.
2. Nommez-le `cv.pdf`.
3. Les boutons "Télécharger CV" pointent automatiquement vers `cv/cv.pdf`.

---

## 7. ➕ Où et comment ajouter de nouvelles pages ?

1. Créez un nouveau fichier `.html` dans la racine (exemple : `certifications.html`).
2. Copiez la structure de `about.html` ou `services.html`.
3. Ajoutez le lien vers votre nouvelle page dans le menu de tous vos fichiers HTML :
   `<li><a href="certifications.html" class="nav-link">Certifications</a></li>`.

---

## 💻 Comment tester le site localement sur votre ordinateur ?

Aucune installation de serveur lourd n'est requise car le site est codé en **HTML, CSS et JavaScript Vanilla**.

- **Méthode 1 (Directe)** : Double-cliquez directement sur le fichier `index.html` pour l'ouvrir dans votre navigateur (Chrome, Edge, Firefox, Safari).
- **Méthode 2 (Recommandée pour VS Code)** :
  1. Ouvrez le dossier `Portfolio` dans **Visual Studio Code**.
  2. Installez l'extension **Live Server**.
  3. Faites un clic droit sur `index.html` -> **Open with Live Server**.

---

## 🌐 Comment publier gratuitement votre portfolio sur Internet ?

### Option A : Hébergement gratuit sur Netlify (Le plus simple & le plus rapide)

1. Rendez-vous sur [netlify.com](https://www.netlify.com) et créez un compte gratuit.
2. Cliquez sur **Add new site** -> **Deploy manually**.
3. Glissez-déposez l'intégralité de votre dossier `Portfolio` dans la zone prévue.
4. En 5 secondes, votre site est en ligne avec un lien sécurisé HTTPS !

### Option B : Hébergement gratuit sur GitHub Pages

1. Créez un compte sur [GitHub.com](https://github.com).
2. Créez un nouveau dépôt public nommé `portfolio` ou `nom.github.io`.
3. Téléversez l'ensemble de vos fichiers (`index.html`, `css/`, `js/`, `images/`, etc.).
4. Allez dans **Settings** -> **Pages** -> sous **Branch**, sélectionnez `main` puis cliquez sur **Save**.
5. Votre site sera accessible gratuitement à l'adresse : `https://blackwolffx.github.io/Portfolio/`.

---

✨ *Bravo ! Votre portfolio White & Gold digne d'un développeur professionnel est prêt à impressionner vos recruteurs et visiteurs.*
