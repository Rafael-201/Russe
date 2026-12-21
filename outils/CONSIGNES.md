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

## Section « Bases » (grammaire)

Trois exercices par niveau, sur le même thème du jour quand c'est naturel :

- **Conjugaison au présent** : 3 verbes **imperfectifs** (un perfectif n'a pas de présent), jamais vus dans les 30 derniers jours pour ce niveau (`--deja-vus`, clé `verbes`). Les 6 formes dans l'ordre я, ты, он/она, мы, вы, они, **avec l'accent tonique** (apostrophe), car l'accent bouge souvent.
  - A1 : verbes réguliers très courants des deux conjugaisons (читать, говорить…) et un irrégulier fréquent (пить, есть, жить, хотеть…).
  - A2 : verbes à alternance (писать → пишу, любить → люблю, платить → плачу), accent mobile, irréguliers (мочь, идти, ехать, брать…).
  - B1 : pronominaux en -ся, verbes en -авать et en -овать/-евать, irréguliers moins fréquents (вставать, жечь, класть…).
- **Texte à trous** : un petit texte suivi (3 à 4 phrases en A1, 4 à 5 en A2, 4 à 6 en B1) avec exactement **6 trous** notés `{1}` à `{6}` dans l'ordre. Chaque trou donne la forme du dictionnaire (`base`, avec accent) ; l'élève doit la décliner ou la conjuguer. Mélanger cas (avec prépositions) et conjugaison. En A1 un mot seul par trou ; en B1, des groupes adjectif + nom et des pluriels.
- **Les six cas** : **6 phrases à traduire du français vers le russe**, une par cas, toujours dans l'ordre nominatif, génitif, datif, accusatif, instrumental, prépositionnel. `cle` est le mot (ou le groupe) au cas travaillé, recopié **exactement** tel qu'il est dans `ru` (il y est surligné) ; `base` est sa forme du dictionnaire avec accent. Varier les emplois d'un jour à l'autre (prépositions, négation, âge, nombres, verbes qui gouvernent un cas…). A1 : singulier, phrases courtes ; A2 : aussi des pluriels simples et les nombres ; B1 : groupes adjectif + nom, pluriels, prépositions moins courantes (благодаря, кроме, между, вместо…).

## Règles générales

- Un **thème du quotidien** par niveau et par jour (voyage, travail, cuisine, ville, santé, loisirs, hôtel, météo, famille, achats, études, sport…). Varier d'un jour à l'autre et d'un niveau à l'autre ; varier aussi la grammaire travaillée.
- Phrases et questions utilisent le thème quand c'est naturel.
- Russe naturel et correct, avec **ё** quand il le faut. Tutoiement dans les questions. Réponses modèles au masculin (Rafael est un homme).
- Explications en **français**, simples, concrètes, adaptées au niveau.
- **Accent tonique** : uniquement dans les champs `base` (mot à mot, trous et cas), `verbe` et `formes` (conjugaison) et `ru` des listes de vocabulaire (`vocabulaire` du niveau et des questions). On le marque par une apostrophe juste après la voyelle accentuée : `соба'ка`, `говори'ть`. Pas d'apostrophe pour un mot d'une seule syllabe, ni sur ё. Partout ailleurs, pas d'apostrophe dans le russe.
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
 "bases": {
  "conjugaison": [
   {"verbe": "infinitif avec accent, ex. писа'ть", "fr": "traduction", "type": "groupe en quelques mots, ex. 1re conjugaison · с → ш",
    "formes": ["пишу'", "пи'шешь", "пи'шет", "пи'шем", "пи'шете", "пи'шут"],
    "remarque": "comment se forme ce présent et le piège à retenir, 1 à 3 phrases",
    "exemple": {"ru": "phrase courte au présent, sans apostrophe", "fr": "traduction"}}
  ],
  "trous": {
   "titre": "titre court en français",
   "texte": "texte russe sans apostrophe, avec {1} … {6} à la place des mots à trouver",
   "fr": "traduction du texte complet",
   "trous": [{"base": "forme du dictionnaire avec accent, ex. кабине'т ou ру'сский язы'к", "indice": "indice court, ex. après в : où ?", "reponse": "la bonne forme, sans apostrophe", "pourquoi": "la règle en une phrase"}]
  },
  "cas": [
   {"cas": "nominatif | genitif | datif | accusatif | instrumental | prepositionnel", "fr": "phrase à traduire", "ru": "traduction de référence",
    "cle": "mot ou groupe au cas travaillé, tel qu'il est écrit dans ru", "base": "sa forme du dictionnaire avec accent",
    "pourquoi": "pourquoi ce cas ici, en une phrase", "regle": "les terminaisons à retenir pour ce cas"}
  ]
 },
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

- `bases` : **3** verbes, **1** texte à **6** trous, **6** phrases de cas (une par cas, dans l'ordre).
- `phrases` : **5**, dans l'ordre : 3 `"fr-ru"` (on traduit le français en russe) puis 2 `"ru-fr"` (on traduit le russe en français ; `ru` est la phrase à traduire, `fr` la référence). Pour chaque phrase : 1 à 3 variantes, le mot à mot de **toute** la phrase russe (2 à 16 entrées, dans l'ordre), 1 à 3 points à retenir avec 1 ou 2 exemples chacun, une astuce.
- `image.modele` : 3 à 4 phrases en A1, 4 à 6 en A2, 6 à 10 en B1 (en B1, finir par ce qui s'est passé avant ou ce qui va se passer ensuite).
- `questions` : **3**, chacune avec 3 réponses (une courte et simple, une plus développée, une avec un autre point de vue), 2 à 4 tournures, 4 à 6 mots, 2 ou 3 conseils.
- `vocabulaire` : **8** mots ou expressions.

## Vérification

`python3 outils/valider.py` doit afficher « OK ». Il archive aussi la série dans `data/archive/<date>.json` et supprime les archives de plus de 30 jours. S'il liste des erreurs, corriger `data/latest.json` et relancer.
