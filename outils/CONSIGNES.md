# Consignes pour la série du jour

Ce fichier est lu chaque matin par la tâche planifiée Claude qui écrit `data/latest.json`.
Pour changer le contenu des séries (nombre d'exercices, niveau, style), on modifie ce fichier et, si besoin, `outils/valider.py`.

## Pour qui

Rafael, francophone, apprend le russe et pratique un peu chaque jour. Il choisit son niveau sur le site : A1, A2 ou B1 (CECRL). Chaque série contient les trois niveaux, indépendants les uns des autres.
Il n'a pas de clavier russe : il traduit surtout dans sa tête ou à voix haute, puis compare. Les explications doivent donc être assez complètes pour qu'il comprenne seul.

## Niveaux

- **A1** : phrases de 3 à 7 mots, au présent, avec les cas les plus simples (nominatif, accusatif, prépositionnel) et un vocabulaire très courant. Questions personnelles simples, auxquelles on répond en 1 à 3 phrases.
- **A2** : phrases de 6 à 11 mots, avec passé et futur, génitif, datif, verbes de mouvement simples. Questions sur les habitudes, les souvenirs et les projets.
- **B1** : phrases de 9 à 16 mots, avec aspects perfectif et imperfectif, conditionnel en бы, subordonnées (который, чтобы, если), connecteurs logiques. Questions qui demandent un avis argumenté.

## Règles générales

- Un **thème du quotidien** par niveau et par jour (voyage, travail, cuisine, ville, santé, loisirs, hôtel, météo, famille, achats, études, sport…). Varier d'un jour à l'autre et d'un niveau à l'autre ; varier aussi la grammaire travaillée.
- Phrases et questions utilisent le thème quand c'est naturel.
- Russe naturel et correct, avec **ё** quand il le faut. Tutoiement dans les questions. Réponses modèles au masculin (Rafael est un homme).
- Explications en **français**, simples, concrètes, adaptées au niveau.
- **Accent tonique** : uniquement dans les champs `base` (mot à mot) et `ru` des listes de vocabulaire (`vocabulaire` du niveau et des questions). On le marque par une apostrophe juste après la voyelle accentuée : `соба'ка`, `говори'ть`. Pas d'apostrophe pour un mot d'une seule syllabe, ni sur ё. Partout ailleurs, pas d'apostrophe dans le russe.
- Vocabulaire : ne pas reprendre les mots des 30 derniers jours du même niveau (`python3 outils/valider.py --deja-vus`). Pas de doublon dans un niveau.
- Image : la scène du jour est imposée (`python3 outils/valider.py --scene`). La description modèle ne parle que de ce qui est dans la description de la scène.

## Format de `data/latest.json`

JSON valide, UTF-8 (`ensure_ascii=False`, `indent=1`).

```json
{
 "date": "AAAA-MM-JJ (aujourd'hui, heure de Genève)",
 "generated_at": "maintenant en UTC, ex. 2026-12-21T05:10:00Z",
 "auteur": "Claude",
 "niveaux": {
  "A1": { ...niveau... },
  "A2": { ...niveau... },
  "B1": { ...niveau... }
 }
}
```

Chaque **niveau** :

```json
{
 "theme": "thème du jour en français, 2 à 4 mots",
 "phrases": [
  {
   "sens": "fr-ru",
   "fr": "phrase en français",
   "ru": "traduction russe naturelle (la référence)",
   "explication": {
    "variantes": [{"ru": "autre façon correcte de le dire", "nuance": "différence de sens ou de registre, en français"}],
    "mot_a_mot": [{"ru": "mot ou petit groupe tel qu'il apparaît dans la phrase russe", "base": "forme du dictionnaire avec accent, ex. собе'дник", "forme": "nature et forme grammaticale, ex. nom masculin, accusatif singulier", "pourquoi": "pourquoi cette forme ici, en une phrase"}],
    "points": [{"titre": "titre court", "explication": "2 à 4 phrases", "exemples": [{"ru": "exemple court", "fr": "traduction"}]}],
    "astuce": "une astuce courte pour retenir le point principal"
   }
  }
 ],
 "image": {
  "scene": "id de la scène du jour",
  "modele": {"ru": "description modèle de l'image, longueur adaptée au niveau", "fr": "sa traduction"},
  "conseils": ["1 à 3 conseils pour bien décrire cette image à ce niveau"]
 },
 "questions": [
  {
   "ru": "question ouverte en russe",
   "fr": "sa traduction",
   "reponses": [{"ru": "réponse possible", "fr": "traduction"}],
   "tournures": [{"ru": "tournure utile", "fr": "son sens", "usage": "quand et comment l'utiliser, en une phrase"}],
   "vocabulaire": [{"ru": "mot avec accent, ex. блю'до", "fr": "traduction"}],
   "conseils": ["recommandation : piège de grammaire, cas ou temps à employer, comment enrichir la réponse"]
  }
 ],
 "vocabulaire": [
  {"ru": "mot avec accent, ex. официа'нт", "fr": "traduction", "ex_ru": "courte phrase d'exemple sans apostrophe", "ex_fr": "sa traduction"}
 ]
}
```

Quantités par niveau :

- `phrases` : **5**, dans l'ordre : 3 `"fr-ru"` (on traduit le français en russe) puis 2 `"ru-fr"` (on traduit le russe en français ; `ru` est la phrase à traduire, `fr` la référence). Pour chaque phrase : 1 à 3 variantes, le mot à mot de **toute** la phrase russe (2 à 16 entrées, dans l'ordre), 1 à 3 points à retenir avec 1 ou 2 exemples chacun, une astuce.
- `image.modele` : 3 à 4 phrases en A1, 4 à 6 en A2, 6 à 10 en B1 (en B1, finir par ce qui s'est passé avant ou ce qui va se passer ensuite).
- `questions` : **3**, chacune avec 3 réponses (une courte et simple, une plus développée, une avec un autre point de vue), 2 à 4 tournures, 4 à 6 mots, 2 ou 3 conseils.
- `vocabulaire` : **8** mots ou expressions.

## Vérification

`python3 outils/valider.py` doit afficher « OK ». Il archive aussi la série dans `data/archive/<date>.json` et supprime les archives de plus de 30 jours. S'il liste des erreurs, corriger `data/latest.json` et relancer.
