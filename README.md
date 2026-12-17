# Issé

https://kinjeky.github.io/isse/index.html

## IA utilisée

**Claude** (Anthropic), modèle **Claude Sonnet 5** (`claude-sonnet-5`), via l'extension **Claude Code** dans VS Code.

## Fichiers concernés

- `src/gsap.js`
- `src/chart.js`
- `src/contact.js`
- `src/main.js`
- `src/barba.js` (consulté, non modifié)
- `index.html`
- `jeu.html`
- `contact.html`
- `package.json` (ajout de la dépendance `chart.js`)


## Requêtes principales utilisées

- Animer les images du carrousel (Niveau-02/03) et la liste de lancement avec GSAP ScrollTrigger, en suivant le patron montré en cours.
- Corriger un carrousel qui faisait défiler toute la page verticalement au clic sur les flèches.
- Diagnostiquer et corriger un bug où ScrollTrigger ne se déclenchait plus après une navigation Barba (rafraîchissement différé + nettoyage des anciens triggers).
- `chart.js`  corriger un nom de fonction importé incorrectement, puis adapter les couleurs du graphique radar au thème clair/sombre.
- Intégrer les vraies clés/ID EmailJS (clé publique, Service ID, Template ID) et ajouter un champ « Nom » manquant au formulaire pour correspondre au gabarit EmailJS.
- Balises `<audio>` persistantes à travers les transitions Barba, puis ajuster le volume du son.
- Intégrer et faire fonctionner une animation SVG signature (GSAP DrawSVGPlugin + MotionPathPlugin), avec ajustements de taille et de position.
- Audit répété du projet par rapport à la grille de correction officielle du cours (liste de ce qui manque/est fait).
- Corriger les fautes de grammaire et d'orthographe dans les textes français du site (`jeu.html`, `index.html`) et un bogue de classe CSS (`justify center` → `justify-center`) dans `contact.html`.
- Vérifier que `npx vite build` fonctionne correctement et évaluer le poids des pages par rapport à la limite de 5 Mo.

