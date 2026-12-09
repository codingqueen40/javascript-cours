# Épisode 5 · Les opérateurs : == ou === ?

🇫🇷 [Français](#fr) · 🇬🇧 [English](#en)

<a id="fr"></a>

Deux projets dans cet épisode : **Code Streak** reçoit la solution de la mission de l'épisode 4 (et son premier `jours++`),
puis on code une 2ᵉ mini-app toute neuve, **Budget malin 💶**, qui calcule ton « reste à vivre » du mois avec tous les opérateurs de l'épisode.

```
episode-05/
├── index.html         → Code Streak, inchangé
├── style.css          → inchangé
├── script.js          → + la validation de l'objectif (=== et ||), jours++
├── demos-console.js   → toutes les démos de la console, dans l'ordre de la vidéo
└── budget-malin/      → le nouveau projet (à ouvrir comme un dossier à part dans VS Code)
    ├── index.html     → 3 champs, 1 bouton, 1 paragraphe pour la réponse
    └── script.js      → le calcul : ===, Number(), * et /, Math.round(), &&, -reste, +=
```

- Code Streak : [`index.html`](index.html) · [`style.css`](style.css) · [`script.js`](script.js)
- Budget malin : [`budget-malin/index.html`](budget-malin/index.html) · [`budget-malin/script.js`](budget-malin/script.js)
- [`demos-console.js`](demos-console.js) : un aide-mémoire, à taper dans la console (pas à lancer comme un fichier)

## Ce qui a changé dans Code Streak depuis l'épisode 4

Dans **`script.js`**, dans la fonction du clic :

```js
boutonCode.addEventListener("click", () => {
    const objectif = Number(champObjectif.value);

    if (champObjectif.value === "" || objectif <= 0) {
        message.textContent = "Choisis d'abord un objectif 🎯";
        return;
    }

    jours++;
    // … la suite ne change pas
```

- la ligne `const objectif = Number(champObjectif.value);` **remonte tout en haut** du clic (et on **supprime** l'ancienne, plus bas) ;
- le `if` bloque un objectif **vide, à 0 ou négatif** : `return` sort de la fonction, rien n'est compté ;
- `jours = jours + 1;` devient `jours++;` (toujours seul sur sa ligne).

🆘 « Identifier 'objectif' has already been declared » ? Tu as oublié de supprimer l'ancienne ligne `const objectif` plus bas dans le clic.

> 🔐 Cette vérification dans le navigateur, c'est du confort, pas de la sécurité : n'importe qui peut la contourner avec la console.
> Le jour où tu auras un serveur, tu referas les mêmes vérifications côté serveur.

## Budget malin 💶

Tu indiques tes revenus du mois, tes dépenses fixes et tes courses **par semaine** : l'app calcule ce qu'il te reste.

| Revenus | Dépenses fixes | Courses / semaine | Réponse |
|---|---|---|---|
| *(vide)* | | | `Indique d'abord tes revenus 💶` |
| 1800 | 1200 | 150 | `🔴 Dans le rouge de 50 € ce mois-ci.` |
| 1900 | 1200 | 150 | `🟢 Reste à vivre : 50 €. ⚠️ C'est serré.` |
| 2400 | 1200 | 150 | `🟢 Reste à vivre : 550 €.` |

L'astuce : `courses * 52 / 12` (52 semaines dans l'année, 12 mois) au lieu de `× 4`, qui oublierait 4 semaines de courses par an.

Pour la lancer : ouvre le dossier `budget-malin` dans VS Code (Fichier › Ouvrir le dossier…), fais confiance au dossier,
puis clic droit sur `index.html` › **Show Preview**. Rien à installer, tes chiffres restent sur ton ordinateur.

## Les règles de l'épisode

- `%` donne le **reste** de la division, pas un pourcentage ;
- un seul `=` **range** ; `+=` et `++` sont des raccourcis, et `++` va seul sur sa ligne ;
- pour comparer : `===` **partout** (`==` convertit avant de comparer) ;
- `&&` il faut les deux · `||` au moins un · `!` l'inverse ;
- `??` garde le `0` (il ne remplace que `null` et `undefined`) · `?.` évite l'erreur quand quelque chose peut manquer.

## 🎯 Ta mission de la semaine

Ajoute un 4ᵉ champ à Budget malin dans `index.html` : « Personnes dans le foyer ». Puis, dans `script.js`, dans la fonction du clic,
affiche **en plus** le reste à vivre **par personne**. Attention au piège : champ vide ou à `0`, tu divises par zéro… et JavaScript
répond `Infinity`. Si le nombre de personnes est **vide, ou plus petit ou égal à 0**, n'affiche pas le « par personne ».
Solution au début de l'épisode 6 : [episode-06/budget-malin](../episode-06/budget-malin/).

⬅️ [Tous les épisodes](../README.md#fr)

<a id="en"></a>

---

## 🇬🇧 English · Episode 5 — Operators: == or ===?

Two projects in this episode: **Code Streak** gets the solution to episode 4's mission (and its first `jours++`),
then we code a brand-new 2nd mini-app, **Budget malin 💶** (*Smart budget*), which works out what you have left to live on this month, using every operator of the episode.

```
episode-05/
├── index.html         → Code Streak, unchanged
├── style.css          → unchanged
├── script.js          → + goal validation (=== and ||), jours++
├── demos-console.js   → every console demo, in the order of the video
└── budget-malin/      → the new project (open it as its own folder in VS Code)
    ├── index.html     → 3 fields, 1 button, 1 paragraph for the answer
    └── script.js      → the maths: ===, Number(), * and /, Math.round(), &&, -reste, +=
```

`demos-console.js` is a cheat sheet to type in the console (not a file to run). Use **one console for the whole episode**:
the Code Streak page opened **in Chrome** (copy the `127.0.0.1:…` address from the Live Preview, paste it in Chrome,
then Cmd + Option + J). Type one line at a time and press **Enter** after each line.

### What changed in Code Streak since episode 4

In **`script.js`**, inside the click function:

```js
boutonCode.addEventListener("click", () => {
    const objectif = Number(champObjectif.value);

    if (champObjectif.value === "" || objectif <= 0) {
        message.textContent = "Choisis d'abord un objectif 🎯";
        return;
    }

    jours++;
    // … the rest doesn't change
```

- the line `const objectif = Number(champObjectif.value);` **moves to the very top** of the click (and the old one, further down, is **deleted**);
- the `if` blocks a goal that is **empty, 0 or negative**: `return` leaves the function, nothing is counted
  ("Choisis d'abord un objectif 🎯" = *Pick a goal first*);
- `jours = jours + 1;` becomes `jours++;` (always alone on its line).

🆘 "Identifier 'objectif' has already been declared"? You forgot to delete the old `const objectif` line further down in the click.

> 🔐 This check in the browser is for comfort, not security: anyone can bypass it with the console.
> The day you have a server, you'll run the same checks again on the server side.

### Budget malin 💶

You enter your monthly income (*revenus*), your fixed expenses (*dépenses fixes*) and your groceries **per week** (*courses par semaine*):
the app works out what you have left (*reste à vivre*).

| Income | Fixed expenses | Groceries / week | Answer |
|---|---|---|---|
| *(empty)* | | | `Indique d'abord tes revenus 💶` (*Enter your income first*) |
| 1800 | 1200 | 150 | `🔴 Dans le rouge de 50 € ce mois-ci.` (*€50 in the red this month*) |
| 1900 | 1200 | 150 | `🟢 Reste à vivre : 50 €. ⚠️ C'est serré.` (*€50 left. It's tight.*) |
| 2400 | 1200 | 150 | `🟢 Reste à vivre : 550 €.` |

The trick: `courses * 52 / 12` (52 weeks in a year, 12 months) instead of `× 4`, which would forget 4 weeks of groceries a year.

To run it: open the `budget-malin` folder in VS Code (File › Open Folder…), trust the folder,
then right-click `index.html` › **Show Preview**. Nothing to install, your numbers stay on your computer.

### The rules of the episode

- `%` gives the **remainder** of the division, not a percentage;
- a single `=` **stores**; `+=` and `++` are shortcuts, and `++` goes alone on its line;
- to compare: `===` **everywhere** (`==` converts before comparing);
- `&&` needs both · `||` needs at least one · `!` flips it;
- `??` keeps the `0` (it only replaces `null` and `undefined`) · `?.` avoids the error when something may be missing.

### 🎯 This week's mission

Add a 4th field to Budget malin in `index.html`: "Personnes dans le foyer" (*People in the household*). Then, in `script.js`, inside the click function,
**also** show what's left **per person**. Watch out for the trap: with an empty field or `0`, you divide by zero… and JavaScript
answers `Infinity`. If the number of people is **empty, or less than or equal to 0**, don't show the "per person" part.
Solution at the start of episode 6: [episode-06/budget-malin](../episode-06/budget-malin/).

⬅️ [All episodes](../README.md#en)
