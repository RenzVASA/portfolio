# 🗂️ Portfolio — RenzVASA

Portfolio personnel de développeur web & électronicien.

## 📁 Structure du dossier

```
portfolio/
├── index.html          ← Page principale
├── assets/
│   ├── style.css       ← Tous les styles
│   ├── script.js       ← Animations et interactions
│   └── images/         ← Tes photos / captures de projets (à remplir)
│       ├── ambi-light.jpg
│       ├── maisondeste.jpg
│       └── portfolio.jpg
└── README.md           ← Ce fichier
```

## 🚀 Lancer le portfolio

Ouvre simplement `index.html` dans un navigateur.
Pas besoin de serveur, pas de dépendances.

## ✏️ Personnaliser

### Changer ton email
Dans `index.html`, ligne du bouton Email :
```html
<a href="mailto:ton@email.com" ...>
```
→ Remplace `ton@email.com` par ton vrai email.

### Modifier le hero tag
```html
<div class="hero-tag">Disponible pour stage / alternance</div>
```

### Ajouter un projet
Copie ce bloc dans la section `#projets` :
```html
<div class="project-card reveal">
  <div class="project-top">
    <span class="project-icon">⚡</span>
    <div class="project-links">
      <a href="LIEN_GITHUB" target="_blank" rel="noopener">↗ GitHub</a>
    </div>
  </div>
  <div class="project-title">Nom du projet</div>
  <p class="project-desc">Description courte du projet.</p>
  <div class="project-tags">
    <span class="project-tag">Tag1</span>
    <span class="project-tag green">Tag2</span>
  </div>
</div>
```

### Modifier les % de compétences
Dans `index.html`, change la valeur `--w:XX%` :
```html
<div class="comp-fill" style="--w:80%"></div>
```

## 🐛 Bugs corrigés (v2)

| Bug | Description | Fix |
|-----|-------------|-----|
| z-index noise | Le bruit overlay bloquait tous les clics (z-index: 9999) | Abaissé à 1, pointer-events: none |
| Burger menu | Pas d'animation de fermeture, aria-expanded absent | Animation + aria-expanded + clic extérieur |
| featured card | Span 2 colonnes même en mobile (débordement) | Annulé via media query @max-width: 900px |
| comp-fill | Style inline `width` conflictait avec `transform: scaleX` | CSS variable `--w` + classe `.animated` |
| style="" inline | Trop de styles inline durs à maintenir | Classes CSS dédiées (accent2, accent3) |
| Email Cloudflare | Lien email obfusqué par Cloudflare dans le HTML livré | Remis propre : href="mailto:..." |
| section #projets | Style max-width en attribut HTML | Classe CSS `.section-wide` |
| sections max-width | #hero limité à 1100px par héritage | max-width:100% sur #hero |

## 🎨 Couleurs (CSS variables)

| Variable | Valeur | Usage |
|----------|--------|-------|
| `--accent` | `#00e5ff` | Cyan — éléments principaux |
| `--accent2` | `#39ff7e` | Vert — électronique / hardware |
| `--accent3` | `#ff3d71` | Rouge/rose — git / autres |
| `--bg` | `#080c10` | Fond principal |
| `--card` | `#111820` | Fond des cartes |
