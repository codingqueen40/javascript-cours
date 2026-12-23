# Épisode 8 · Les fonctions

🇫🇷 [Français](#fr) · 🇬🇧 [English](#en)

<a id="fr"></a>

Deux projets dans cet épisode : **Planning de révision 📚** reçoit la solution de la mission de l'épisode 7 (le chapitre « Boucles », l'examen blanc
du dernier jour, et le rythme de repos en bonus), puis on code une 5ᵉ mini-app toute neuve, **Ma trousse à outils 🧰** :
ta première bibliothèque de fonctions, rangée dans son propre fichier, et une page qui s'en sert.
Code Streak, Budget malin et Quiz métier ne changent pas dans cet épisode.

```
episode-08/
├── index.html           → Code Streak, inchangé
├── style.css            → inchangé
├── script.js            → inchangé
├── demos-console.js     → toutes les démos de la console, dans l'ordre de la vidéo
├── budget-malin/        → inchangé
├── quiz-metier/         → inchangé
├── planning-revision/   → + « Boucles », l'examen blanc et la case « repos » (solution de la mission)
│   ├── index.html
│   └── script.js
└── trousse-outils/      → le nouveau projet (à ouvrir comme un dossier à part dans VS Code)
    ├── index.html       → 3 sections : le temps de code, la progression, les pomodoros
    ├── outils.js        → la bibliothèque : 4 fonctions, aucune ne touche à la page
    └── script.js        → la page : elle va chercher les éléments et appelle les outils
```

- Planning de révision : [`planning-revision/index.html`](planning-revision/index.html) · [`planning-revision/script.js`](planning-revision/script.js)
- Ma trousse à outils : [`trousse-outils/index.html`](trousse-outils/index.html) · [`trousse-outils/outils.js`](trousse-outils/outils.js) · [`trousse-outils/script.js`](trousse-outils/script.js)
- [`demos-console.js`](demos-console.js) : un aide-mémoire, à taper dans la console (pas à lancer comme un fichier)

## Ce qui a changé dans le Planning de révision depuis l'épisode 7

Dans **`script.js`**, un chapitre de plus à la fin du tableau. La boucle compte avec `chapitres.length` : elle s'adapte toute seule.

```js
const chapitres = ["Variables", "Types", "Opérateurs", "Conditions", "Boucles"];
```

Dans la boucle, **au-dessus** du test du repos, l'examen blanc du dernier jour :

```js
        if (jour === jours) {
            ligne.textContent = `Jour ${jour} : examen blanc 📝`;
            continue;
        }
```

- `jour`, sans s, c'est le jour du tour en cours ; `jours`, avec un s, c'est le nombre tapé dans la case ;
- le piège : JavaScript lit les `if` de haut en bas. Placé sous le test du repos, ton `if` n'est jamais atteint le jour 14
  (un multiple de 7) et le planning finit sur « repos ». Le cas le plus précis passe en premier.

Le bonus, dans **`index.html`**, une case juste au-dessus du bouton :

```html
        <p>
            <label for="repos">Un jour de repos tous les … jours :</label>
            <input id="repos" type="number" min="2" value="7">
        </p>
```

Et dans **`script.js`** : la case (avec les autres `const`), une deuxième garde sous la première, et `rythme` à la place du 7.

```js
const champRepos = document.querySelector("#repos");
```

```js
    const rythme = Number(champRepos.value);
    if (champRepos.value === "" || rythme < 2) {
        message.textContent = "Choisis un jour de repos tous les 2 jours minimum 😴";
        return;
    }
```

```js
        if (jour % rythme === 0) {
```

| Jours | Repos tous les | Résultat |
|---|---|---|
| 10 | 7 | Variables, Types, Opérateurs, Conditions, Boucles, Variables, `Jour 7 : repos 😴`, Types, Opérateurs, `Jour 10 : examen blanc 📝` |
| 14 | 7 | `Jour 7 : repos 😴` · `Jour 14 : examen blanc 📝` (et pas « repos ») |
| 10 | 3 | repos les jours 3, 6 et 9 · `Jour 10 : examen blanc 📝` |
| 10 | 1 | `Choisis un jour de repos tous les 2 jours minimum 😴` |

## Ma trousse à outils 🧰

Trois fichiers. `outils.js` est une **bibliothèque** : quatre fonctions qui ne connaissent pas la page.
`script.js` s'occupe de la page et appelle les outils.

| Outil | Ce qu'il fait | Exemple |
|---|---|---|
| `formaterDuree(minutes)` | transforme des minutes en texte | `95` → `"1 h 35 min"` · `45` → `"45 min"` |
| `pourcentage(fait, total)` | calcule un pourcentage arrondi | `(8, 34)` → `24` |
| `moyenne(...notes)` | fait la moyenne de toutes les notes reçues | `(12, 15, 9)` → `12` |
| `creerCompteur()` | fabrique un compteur qui se souvient de son total | `1`, `2`, `3`… |

| Dans la page | Résultat |
|---|---|
| 95 minutes › Convertir | `Cette semaine : 1 h 35 min de code 💪` |
| 45 minutes › Convertir | `Cette semaine : 45 min de code 💪` |
| *(vide)* › Convertir | `Indique tes minutes de code ⏱️` |
| 8 épisodes › Calculer | la barre avance · `24 % de la série terminée 🚀` |
| 40 épisodes › Calculer | `Choisis un nombre entre 0 et 34 📺` |
| +1 pomodoro (3 clics) | `🍅 × 1 · 25 min de concentration` · `🍅 × 2 · 50 min de concentration` · `🍅 × 3 · 1 h 15 min de concentration` |

- **L'ordre des balises `<script>` compte** : `outils.js` d'abord, `script.js` ensuite. Dans l'autre sens,
  `creerCompteur is not defined` et plus rien ne marche : la trousse doit être chargée avant la page qui s'en sert ;
- `compterPomodoro` est créé **une seule fois**, en dehors du clic. Écrit dans le clic, il repartirait de zéro à chaque fois et resterait bloqué à 1 ;
- `formaterDuree` est utilisé à deux endroits (le temps de code et les pomodoros) : une correction dans l'outil répare les deux.

Pour le lancer : ouvre le dossier `trousse-outils` dans VS Code (Fichier › Ouvrir le dossier…), fais confiance au dossier,
puis clic droit sur `index.html` › **Show Preview**. Rien à installer.

## Les règles de l'épisode

- écrire = `function nom() { }` · appeler = `nom()`. Sans parenthèses, tu montres la recette, tu ne la cuisines pas ;
- un **paramètre**, c'est la case vide de la recette ; un **argument**, c'est la valeur envoyée à l'appel ;
- `console.log` montre, `return` sert. Et `return` arrête la fonction : c'est le retour anticipé ;
- ce que tu renvoies commence **sur la ligne du `return`** ;
- fonction fléchée : sans accolades, elle renvoie toute seule ; avec des accolades, `return` obligatoire. On l'écrit avant de l'appeler ;
- `prenom = "toi"` : la valeur par défaut, le plan B ; `...notes` : toutes les valeurs reçues, dans un tableau ;
- une variable créée dans une fonction reste dans sa fonction ; une **closure**, c'est une fonction avec sa tirelire privée ;
- 🔐 `eval(texte)` : jamais.

## 🎯 Ta mission de la semaine

Ajoute un 5ᵉ outil à ta trousse : `pluriel(nombre, mot)`. Il reçoit un nombre et un mot, et il renvoie le nombre avec le mot bien accordé.
Ensuite, prouve que ta bibliothèque voyage : copie `outils.js` dans le dossier `planning-revision`, ajoute sa balise `<script>` au bon endroit,
et remplace le ternaire `motJour` par ton nouvel outil. Teste avec 1 jour, puis 10 jours.
Indice : un ternaire dans une fonction fléchée, ça tient sur une seule ligne.

⭐ Bonus : avec 120 minutes, ta trousse affiche « 2 h 0 min ». Corrige `formaterDuree` pour afficher « 2 h » tout court.

Solution au début de l'épisode 9.

⬅️ [Tous les épisodes](../README.md#fr)

<a id="en"></a>

---

## 🇬🇧 English · Episode 8 — Functions

Two projects in this episode: **Planning de révision 📚** (*Revision planner*) gets the solution to episode 7's mission (the "Boucles" chapter,
the mock exam on the last day, and the rest rhythm as a bonus), then we code a brand-new 5th mini-app, **Ma trousse à outils 🧰** (*My toolbox*):
your first library of functions, in its own file, and a page that uses it.
Code Streak, Budget malin and Quiz métier don't change in this episode.

```
episode-08/
├── index.html           → Code Streak, unchanged
├── style.css            → unchanged
├── script.js            → unchanged
├── demos-console.js     → every console demo, in the order of the video
├── budget-malin/        → unchanged
├── quiz-metier/         → unchanged
├── planning-revision/   → + "Boucles", the mock exam and the "repos" field (solution to the mission)
│   ├── index.html
│   └── script.js
└── trousse-outils/      → the new project (open it as its own folder in VS Code)
    ├── index.html       → 3 sections: coding time, progress, pomodoros
    ├── outils.js        → the library: 4 functions, none of them touches the page
    └── script.js        → the page: it grabs the elements and calls the tools
```

`demos-console.js` is a cheat sheet to type in the console (not a file to run). Use **one console for levels 1 to 5**:
the Planning de révision page opened **in Chrome** (copy the `127.0.0.1:…` address from the Live Preview, paste it in Chrome, then open the console).
To go to a new line **without running** the code: Shift + Enter. Enter alone runs the block.
New in this episode: when you call a function without `console.log`, the console shows what the function **returns** (in quotes if it's text).
In a file, nothing shows up on its own.

### What changed in Planning de révision since episode 7

In **`script.js`**, one more chapter at the end of the array. The loop counts with `chapitres.length`, so it adapts on its own.

```js
const chapitres = ["Variables", "Types", "Opérateurs", "Conditions", "Boucles"];
```

Inside the loop, **above** the rest-day test, the mock exam on the last day:

```js
        if (jour === jours) {
            ligne.textContent = `Jour ${jour} : examen blanc 📝`;
            continue;
        }
```

- `jour` (no s) is the day of the current turn; `jours` (with an s) is the number typed in the field;
- the trap: JavaScript reads the `if`s from top to bottom. Placed below the rest-day test, your `if` is never reached on day 14
  (a multiple of 7) and the plan ends on "repos". The most specific case goes first.

The bonus, in **`index.html`**, a field right above the button:

```html
        <p>
            <label for="repos">Un jour de repos tous les … jours :</label>
            <input id="repos" type="number" min="2" value="7">
        </p>
```

And in **`script.js`**: the field (with the other `const`), a second guard below the first one, and `rythme` instead of 7.

```js
const champRepos = document.querySelector("#repos");
```

```js
    const rythme = Number(champRepos.value);
    if (champRepos.value === "" || rythme < 2) {
        message.textContent = "Choisis un jour de repos tous les 2 jours minimum 😴";
        return;
    }
```

```js
        if (jour % rythme === 0) {
```

| Days | Rest every | Result |
|---|---|---|
| 10 | 7 | Variables, Types, Opérateurs, Conditions, Boucles, Variables, `Jour 7 : repos 😴`, Types, Opérateurs, `Jour 10 : examen blanc 📝` |
| 14 | 7 | `Jour 7 : repos 😴` · `Jour 14 : examen blanc 📝` (not "repos") |
| 10 | 3 | rest on days 3, 6 and 9 · `Jour 10 : examen blanc 📝` |
| 10 | 1 | `Choisis un jour de repos tous les 2 jours minimum 😴` |

### Ma trousse à outils 🧰 (*My toolbox*)

Three files. `outils.js` is a **library**: four functions that know nothing about the page.
`script.js` handles the page and calls the tools.

| Tool | What it does | Example |
|---|---|---|
| `formaterDuree(minutes)` | turns minutes into text | `95` → `"1 h 35 min"` · `45` → `"45 min"` |
| `pourcentage(fait, total)` | computes a rounded percentage | `(8, 34)` → `24` |
| `moyenne(...notes)` | averages every grade it receives | `(12, 15, 9)` → `12` |
| `creerCompteur()` | builds a counter that remembers its total | `1`, `2`, `3`… |

| In the page | Result |
|---|---|
| 95 minutes › Convertir | `Cette semaine : 1 h 35 min de code 💪` |
| 45 minutes › Convertir | `Cette semaine : 45 min de code 💪` |
| *(empty)* › Convertir | `Indique tes minutes de code ⏱️` |
| 8 episodes › Calculer | the bar moves · `24 % de la série terminée 🚀` |
| 40 episodes › Calculer | `Choisis un nombre entre 0 et 34 📺` |
| +1 pomodoro (3 clicks) | `🍅 × 1 · 25 min de concentration` · `🍅 × 2 · 50 min de concentration` · `🍅 × 3 · 1 h 15 min de concentration` |

- **The order of the `<script>` tags matters**: `outils.js` first, `script.js` second. The other way round,
  `creerCompteur is not defined` and nothing works: the toolbox must be loaded before the page that uses it;
- `compterPomodoro` is created **once**, outside the click. Created inside the click, it would start from zero every time and stay stuck at 1;
- `formaterDuree` is used in two places (coding time and pomodoros): one fix in the tool repairs both.

To run it: open the `trousse-outils` folder in VS Code (File › Open Folder…), trust the folder,
then right-click `index.html` › **Show Preview**. Nothing to install.

### The rules of the episode

- write = `function name() { }` · call = `name()`. Without parentheses, you show the recipe, you don't cook it;
- a **parameter** is the empty slot in the recipe; an **argument** is the value sent in the call;
- `console.log` shows, `return` serves. And `return` stops the function: that's the early return;
- what you return starts **on the `return` line**;
- arrow function: without braces, it returns on its own; with braces, `return` is mandatory. Write it before you call it;
- `prenom = "toi"`: the default value, plan B; `...notes`: every value received, in an array;
- a variable created in a function stays in its function; a **closure** is a function with its private piggy bank;
- 🔐 `eval(text)`: never.

### 🎯 Your mission this week

Add a 5th tool to your toolbox: `pluriel(nombre, mot)`. It takes a number and a word, and returns the number with the word correctly pluralised.
Then prove that your library travels: copy `outils.js` into the `planning-revision` folder, add its `<script>` tag in the right place,
and replace the `motJour` ternary with your new tool. Test with 1 day, then 10 days.
Hint: a ternary inside an arrow function fits on a single line.

⭐ Bonus: with 120 minutes, your toolbox shows "2 h 0 min". Fix `formaterDuree` so it shows just "2 h".

Solution at the start of episode 9.

⬅️ [All episodes](../README.md#en)
