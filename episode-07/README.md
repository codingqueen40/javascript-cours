# Épisode 7 · Les boucles : for, while, for…of

🇫🇷 [Français](#fr) · 🇬🇧 [English](#en)

<a id="fr"></a>

Deux projets dans cet épisode : **Quiz métier tech 🔮** reçoit la solution de la mission de l'épisode 6 (une 5ᵉ réponse, et ton prénom en bonus),
puis on code une 4ᵉ mini-app toute neuve, **Planning de révision 📚** : tu lui dis dans combien de jours tu passes ton examen,
elle te prépare un planning jour par jour, avec un jour de repos par semaine.
Code Streak et Budget malin ne changent pas dans cet épisode.

```
episode-07/
├── index.html           → Code Streak, inchangé
├── style.css            → inchangé
├── script.js            → inchangé
├── demos-console.js     → toutes les démos de la console, dans l'ordre de la vidéo
├── budget-malin/        → inchangé
├── quiz-metier/         → + l'option « chiffres » et la case « Ton prénom » (solution de la mission)
│   ├── index.html
│   └── script.js
└── planning-revision/   → le nouveau projet (à ouvrir comme un dossier à part dans VS Code)
    ├── index.html       → 1 champ nombre, 1 bouton, 1 paragraphe pour le message, 1 liste <ul> vide
    └── script.js        → une garde, une boucle for, continue, createElement
```

- Quiz métier tech : [`quiz-metier/index.html`](quiz-metier/index.html) · [`quiz-metier/script.js`](quiz-metier/script.js)
- Planning de révision : [`planning-revision/index.html`](planning-revision/index.html) · [`planning-revision/script.js`](planning-revision/script.js)
- [`demos-console.js`](demos-console.js) : un aide-mémoire, à taper dans la console (pas à lancer comme un fichier)

## Ce qui a changé dans le Quiz métier depuis l'épisode 6

Dans **`index.html`**, une 5ᵉ option, juste sous celle de la `faille` :

```html
<option value="chiffres">Je regarde les chiffres et les statistiques 📊</option>
```

Et le bonus, un paragraphe juste sous le titre `<h1>` :

```html
<p>
    <label for="prenom">Ton prénom (facultatif) :</label>
    <input id="prenom" type="text">
</p>
```

Dans **`script.js`**, tout en haut, à la fin de la liste des `const` :

```js
const champPrenom = document.querySelector("#prenom");
```

Dans le `switch`, un nouveau `case` juste au-dessus du `default` :

```js
        case "chiffres":
            metier = "Data analyst 📊";
            break;
```

Et tout en bas, dans le bloc 4, juste sous la ligne `motHeure` :

```js
    const debut = champPrenom.value === "" ? "" : `${champPrenom.value}, `;
    resultat.textContent = `🔮 ${debut}${metier} · ${heures} ${motHeure} par semaine : ${rythme}`;
```

- sans le `break`, c'est le stagiaire Sans-Break : JavaScript tombe dans le `default` et ton quiz répond « Réponse inconnue 🤔 » ;
- tu as écrit le ternaire sans comparer (`champPrenom.value ? … : …`) ? Ça marche aussi : un texte vide est *falsy* ;
- petit piège : avec juste des espaces dans la case, elle n'est pas vide, et le quiz affiche des espaces suivis d'une virgule. On apprendra à les nettoyer à l'épisode 10 ;
- le prénom s'affiche avec `textContent` : c'est important pour la sécurité, on verra pourquoi plus tard.

| Prénom | Réflexe | Heures | Réponse |
|---|---|---|---|
| *(vide)* | chiffres | 5 | `🔮 Data analyst 📊 · 5 heures par semaine : rythme régulier 🚶, tu vas sentir les progrès.` |
| Ingrid | pirater | 4 | `🔮 Ingrid, Analyste cybersécurité 🔐 · 4 heures par semaine : rythme régulier 🚶, tu vas sentir les progrès.` |
| *(vide)* | pirater | 4 | `🔮 Analyste cybersécurité 🔐 · 4 heures par semaine : rythme régulier 🚶, tu vas sentir les progrès.` |

## Planning de révision 📚

Un champ, un bouton, un message et une liste. Un chapitre par jour, et les jours 7, 14, 21… sont des jours de repos.

| Jours | Message | Liste |
|---|---|---|
| *(vide)* | `Choisis un nombre de jours entre 1 et 60 📅` | vide |
| 1000 | `Choisis un nombre de jours entre 1 et 60 📅` | vide |
| 1 | `✅ Planning prêt : 1 jour, dont 0 de repos. Tu vas y arriver !` | `Jour 1 : Variables` |
| 10 | `✅ Planning prêt : 10 jours, dont 1 de repos. Tu vas y arriver !` | Variables, Types, Opérateurs, Conditions, Variables, Types, `Jour 7 : repos 😴`, Opérateurs, Conditions, Variables |
| 30 | `✅ Planning prêt : 30 jours, dont 4 de repos. Tu vas y arriver !` | 30 lignes |
| 60 | `✅ Planning prêt : 60 jours, dont 8 de repos. Tu vas y arriver !` | 60 lignes |

La fonction du clic se lit en 4 blocs, numérotés par des commentaires :

1. **On efface** : `planning.textContent = ""` vide la liste. Sans cette ligne, chaque clic ajouterait des jours à la suite des anciens.
2. **La garde** : case vide, moins de 1 ou plus de 60 → un message et `return`. C'est elle qui protège la boucle :
   le `max="60"` du champ est une indication, pas un mur (on peut taper 1000 au clavier, ou modifier la page avec la console).
3. **La boucle** : un `for` qui fait un tour par jour. `document.createElement("li")` fabrique une ligne, `planning.append(ligne)` l'accroche à la liste.
   Les multiples de 7 (`jour % 7 === 0`) sont des jours de repos : `continue` saute la suite du tour, donc le repos ne consomme pas de chapitre.
   Quand `indexChapitre` arrive à la longueur du tableau, on le remet à 0 : les chapitres repartent au début.
4. **Le message** : un ternaire pour « jour » ou « jours ».

Pour le lancer : ouvre le dossier `planning-revision` dans VS Code (Fichier › Ouvrir le dossier…), fais confiance au dossier,
puis clic droit sur `index.html` › **Show Preview**. Rien à installer.

## Les règles de l'épisode

- `for (départ; condition; après chaque tour)` : parfait quand tu connais le nombre de tours. Un compteur qui change, c'est `let` ;
- `while` : tant que c'est vrai, on recommence. Une ligne du bloc doit te rapprocher de la sortie, sinon c'est la **boucle infinie** ;
- `do…while` : toujours au moins un tour ;
- un tableau commence à l'index `0` et finit à `length - 1` : attention à l'erreur de un (*off-by-one*) ;
- `for…of` donne les **valeurs** d'un tableau ; `for…in` donne les **index**, en texte : on le garde pour les fiches (les objets) ;
- `break` sort de la boucle, `continue` saute au tour suivant ;
- `forEach`, `map`, `filter` : les méthodes de tableau (version découverte) ;
- 🔐 quand c'est l'utilisateur qui choisit le nombre de tours, on met toujours une limite.

## 🎯 Ta mission de la semaine

Dans `planning-revision/script.js`, ajoute le chapitre `"Boucles"` à la fin du tableau `chapitres` : le planning s'adapte tout seul.
Puis, le dernier jour du planning, au lieu d'un chapitre, affiche « examen blanc 📝 ».
Indice : réfléchis bien à l'endroit où tu places ta condition dans la boucle. Teste avec 14 jours :
le jour 14 est aussi un multiple de 7, et ton planning doit afficher l'examen blanc, pas le repos.

⭐ Bonus : ajoute une case « Un jour de repos tous les … jours », pour choisir toi-même ton rythme, au lieu du 7.

Solution au début de l'épisode 8.

⬅️ [Tous les épisodes](../README.md#fr)

<a id="en"></a>

---

## 🇬🇧 English · Episode 7 — Loops: for, while, for…of

Two projects in this episode: **Quiz métier tech 🔮** (*Tech job quiz*) gets the solution to episode 6's mission (a 5th answer, plus your first name as a bonus),
then we code a brand-new 4th mini-app, **Planning de révision 📚** (*Revision planner*): tell it how many days you have before your exam
and it builds a day-by-day plan, with one rest day per week.
Code Streak and Budget malin don't change in this episode.

```
episode-07/
├── index.html           → Code Streak, unchanged
├── style.css            → unchanged
├── script.js            → unchanged
├── demos-console.js     → every console demo, in the order of the video
├── budget-malin/        → unchanged
├── quiz-metier/         → + the "chiffres" option and the "Ton prénom" field (solution to the mission)
│   ├── index.html
│   └── script.js
└── planning-revision/   → the new project (open it as its own folder in VS Code)
    ├── index.html       → 1 number field, 1 button, 1 paragraph for the message, 1 empty <ul> list
    └── script.js        → a guard, a for loop, continue, createElement
```

`demos-console.js` is a cheat sheet to type in the console (not a file to run). Use **one console for the whole episode**:
the Quiz métier page opened **in Chrome** (copy the `127.0.0.1:…` address from the Live Preview, paste it in Chrome, then open the console).
To go to a new line **without running** the code: Shift + Enter. Enter alone runs the block.

### What changed in Quiz métier since episode 6

In **`index.html`**, a 5th option, right below the `faille` one:

```html
<option value="chiffres">Je regarde les chiffres et les statistiques 📊</option>
```

And the bonus, a paragraph right below the `<h1>` title:

```html
<p>
    <label for="prenom">Ton prénom (facultatif) :</label>
    <input id="prenom" type="text">
</p>
```

In **`script.js`**, at the very top, at the end of the list of `const`:

```js
const champPrenom = document.querySelector("#prenom");
```

Inside the `switch`, a new `case` right above the `default`:

```js
        case "chiffres":
            metier = "Data analyst 📊";
            break;
```

And at the very bottom, in block 4, right below the `motHeure` line:

```js
    const debut = champPrenom.value === "" ? "" : `${champPrenom.value}, `;
    resultat.textContent = `🔮 ${debut}${metier} · ${heures} ${motHeure} par semaine : ${rythme}`;
```

- without the `break`, JavaScript falls through into the `default` and your quiz answers "Réponse inconnue 🤔" (*Unknown answer*);
- you wrote the ternary without comparing (`champPrenom.value ? … : …`)? That works too: an empty text is *falsy*;
- small trap: with only spaces in the field, it isn't empty, and the quiz shows spaces followed by a comma. We'll learn to clean them up in episode 10;
- the first name is displayed with `textContent`: that matters for security, we'll see why later.

| First name | Reflex | Hours | Answer |
|---|---|---|---|
| *(empty)* | numbers | 5 | `🔮 Data analyst 📊 · 5 heures par semaine : rythme régulier 🚶, tu vas sentir les progrès.` |
| Ingrid | hack it | 4 | `🔮 Ingrid, Analyste cybersécurité 🔐 · 4 heures par semaine : rythme régulier 🚶, tu vas sentir les progrès.` |
| *(empty)* | hack it | 4 | `🔮 Analyste cybersécurité 🔐 · 4 heures par semaine : rythme régulier 🚶, tu vas sentir les progrès.` |

### Planning de révision 📚

One field, one button, one message and one list. One chapter per day, and days 7, 14, 21… are rest days.

| Days | Message | List |
|---|---|---|
| *(empty)* | `Choisis un nombre de jours entre 1 et 60 📅` (*Pick a number of days between 1 and 60*) | empty |
| 1000 | `Choisis un nombre de jours entre 1 et 60 📅` | empty |
| 1 | `✅ Planning prêt : 1 jour, dont 0 de repos. Tu vas y arriver !` (*Plan ready: 1 day, 0 of them rest. You'll make it!*) | `Jour 1 : Variables` |
| 10 | `✅ Planning prêt : 10 jours, dont 1 de repos. Tu vas y arriver !` | Variables, Types, Opérateurs, Conditions, Variables, Types, `Jour 7 : repos 😴` (*rest*), Opérateurs, Conditions, Variables |
| 30 | `✅ Planning prêt : 30 jours, dont 4 de repos. Tu vas y arriver !` | 30 lines |
| 60 | `✅ Planning prêt : 60 jours, dont 8 de repos. Tu vas y arriver !` | 60 lines |

The click function reads in 4 blocks, numbered by comments:

1. **Clear**: `planning.textContent = ""` empties the list. Without this line, every click would add days after the old ones.
2. **The guard**: empty field, less than 1 or more than 60 → a message and `return`. It is what protects the loop:
   the field's `max="60"` is a hint, not a wall (you can type 1000 on the keyboard, or change the page from the console).
3. **The loop**: a `for` that runs once per day. `document.createElement("li")` creates a line, `planning.append(ligne)` attaches it to the list.
   Multiples of 7 (`jour % 7 === 0`) are rest days: `continue` skips the rest of the turn, so a rest day doesn't use up a chapter.
   When `indexChapitre` reaches the length of the array, we set it back to 0: the chapters start over.
4. **The message**: a ternary for "jour" or "jours" (singular or plural).

To run it: open the `planning-revision` folder in VS Code (File › Open Folder…), trust the folder,
then right-click `index.html` › **Show Preview**. Nothing to install.

### The rules of the episode

- `for (start; condition; after each turn)`: perfect when you know the number of turns. A counter that changes is a `let`;
- `while`: as long as it's true, go again. One line of the block must bring you closer to the exit, otherwise it's an **infinite loop**;
- `do…while`: always at least one turn;
- an array starts at index `0` and ends at `length - 1`: watch out for the off-by-one error;
- `for…of` gives the **values** of an array; `for…in` gives the **indexes**, as text: keep it for objects;
- `break` leaves the loop, `continue` jumps to the next turn;
- `forEach`, `map`, `filter`: array methods (first look);
- 🔐 when the user chooses the number of turns, always set a limit.

### 🎯 This week's mission

In `planning-revision/script.js`, add the `"Boucles"` (*Loops*) chapter at the end of the `chapitres` array: the plan adapts by itself.
Then, on the last day of the plan, instead of a chapter, show "examen blanc 📝" (*mock exam*).
Hint: think carefully about where you place your condition in the loop. Test with 14 days:
day 14 is also a multiple of 7, and your plan must show the mock exam, not the rest day.

⭐ Bonus: add a field "Un jour de repos tous les … jours" (*One rest day every … days*), to choose your own pace instead of 7.

Solution at the start of episode 8.

⬅️ [All episodes](../README.md#en)
