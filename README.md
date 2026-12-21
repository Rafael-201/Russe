# Russe au quotidien

Mon cahier de russe : une nouvelle série d'exercices chaque matin, pour les niveaux A1, A2 et B1.
Publié sur GitHub Pages à l'adresse `https://rafael-201.github.io/Russe/`, et ouvert depuis le cahier posé sur le bureau du Centre de contrôle.

- **Bases** : 3 verbes à conjuguer au présent (on touche chaque case pour vérifier), un texte à 6 trous (mots à décliner ou conjuguer), et 6 phrases à traduire en russe, une pour chacun des six cas, avec le mot au bon cas surligné et la règle.
- **Traduction** : 5 phrases (3 du français vers le russe, 2 du russe vers le français), avec la réponse et une correction détaillée (autres façons de le dire, mot à mot, points à retenir, astuce).
- **Image** : une scène illustrée à décrire, avec des mots utiles et une description modèle.
- **Questions** : 3 questions ouvertes, avec des réponses possibles, des tournures, du vocabulaire et des recommandations.
- **Vocabulaire** : 8 mots avec l'accent tonique, des cartes à retourner et un quiz. Les mots ratés restent dans « Mots à revoir » (gardés dans le navigateur).
- Un clavier russe à l'écran (bouton « Клавиатура ») permet d'écrire en cyrillique sans rien installer.

## Comment la série arrive

Chaque matin vers 6 h (heure de Genève), une tâche planifiée Claude écrit `data/latest.json` en suivant `outils/CONSIGNES.md`, le vérifie avec `outils/valider.py`, l'archive dans `data/archive/` (30 jours gardés) et le publie. Si un matin la tâche ne passe pas, le site affiche la série précédente avec sa date.

## Fichiers

```
index.html, style.css, app.js   la page (les 8 dessins de la section Image sont dans app.js)
assets/                         l'image de la salle de classe (en tête) et sa version floutée (fond)
data/latest.json                la série du jour, écrite chaque matin par Claude
data/scenes.json                les 8 scènes : titre, description, mots utiles
data/archive/                   les séries des 30 derniers jours (non publiées)
outils/CONSIGNES.md             ce que doit contenir une série (niveaux, format, règles)
outils/valider.py               vérification avant publication
.github/workflows/pages.yml     publication à chaque envoi sur main
```

Pour changer le contenu des séries (nombre d'exercices, difficulté, style), modifier `outils/CONSIGNES.md` et, si besoin, les quantités vérifiées dans `outils/valider.py`.
