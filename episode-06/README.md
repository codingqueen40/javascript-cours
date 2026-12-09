# Épisode 6 · Les conditions : if, else, switch

🇫🇷 [Français](#fr) · 🇬🇧 [English](#en)

<a id="fr"></a>

Deux projets dans cet épisode : **Budget malin 💶** reçoit la solution de la mission de l'épisode 5 (le reste à vivre par personne),
puis on code une 3ᵉ mini-app toute neuve, **Quiz métier tech 🔮**, qui te dit quel métier tech te ressemble et à quel rythme tu vas avancer.
Code Streak ne change pas dans cet épisode.

```
episode-06/
├── index.html         → Code Streak, inchangé
├── style.css          → inchangé
├── script.js          → inchangé
├── demos-console.js   → toutes les démos de la console, dans l'ordre de la vidéo
├── budget-malin/      → + le champ « Personnes dans le foyer » (solution de la mission)
│   ├── index.html
│   └── script.js
└── quiz-metier/       → le nouveau projet (à ouvrir comme un dossier à part dans VS Code)
    ├── index.html     → 1 menu déroulant <select>, 1 champ nombre, 1 bouton, 1 paragraphe pour la réponse
    └── script.js      → clauses de garde, switch, else if, ternaire
```

- Budget malin : [`budget-malin/index.html`](budget-malin/index.html) · [`budget-malin/script.js`](budget-malin/script.js)
- Quiz métier tech : [`quiz-metier/index.html`](quiz-metier/index.html) · [`quiz-metier/script.js`](quiz-metier/script.js)
- [`demos-console.js`](demos-console.js) : un aide-mémoire, à taper dans la console (pas à lancer comme un fichier)

## Ce qui a changé dans Budget malin depuis l'épisode 5

Dans **`index.html`**, un 4ᵉ paragraphe, juste sous celui des courses :

```html
<p>
    <label for="personnes">Personnes dans le foyer :</label>
    <input id="personnes" type="number" min="1">
</p>
```

Dans **`script.js`**, tout en haut, juste sous la ligne `champCourses` :

```js
const champPersonnes = document.querySelector("#personnes");
```

Et tout en bas de la fonction du clic, juste après l'accolade fermante du `if (serre)` :

```js
    const personnes = Number(champPersonnes.value);
    if (personnes > 0 && reste > 0) {
        const parPersonne = Math.floor(reste / personnes);
        resultat.textContent += ` Soit ${parPersonne} € par personne.`;
    }
```

- un champ vide devient `0` (`Number("")`) : avec 0 personne, on n'entre jamais dans le `if`, donc **pas de division par zéro** et pas d'`Infinity` ;
- `Math.floor` arrondit **vers le bas** : on ne promet pas des centimes qu'on n'a pas ;
- tu as écrit seulement `personnes > 0` ? Ça marche aussi. Seule différence : dans le rouge, tu verras un « par personne » négatif.

| Revenus | Dépenses fixes | Courses / semaine | Personnes | Réponse |
|---|---|---|---|---|
| 2400 | 1200 | 150 | *(vide)* | `🟢 Reste à vivre : 550 €.` |
| 2400 | 1200 | 150 | 0 | `🟢 Reste à vivre : 550 €.` |
| 2400 | 1200 | 150 | 3 | `🟢 Reste à vivre : 550 €. Soit 183 € par personne.` |

## Quiz métier tech 🔮

Deux questions (ton premier réflexe devant une nouvelle appli, tes heures par semaine pour apprendre), un bouton, une réponse.
C'est un jeu, pas un bilan de compétences 😉

| Réflexe | Heures | Réponse |
|---|---|---|
| *(rien de choisi)* | | `Choisis d'abord ton réflexe 👆` |
| pirater | *(vide)* | `Indique tes heures par semaine ⏰` |
| pirater | 4 | `🔮 Analyste cybersécurité 🔐 · 4 heures par semaine : rythme régulier 🚶, tu vas sentir les progrès.` |
| belle | 1 | `🔮 Développeuse front-end 🎨 · 1 heure par semaine : rythme doux 🐢, l'important c'est la régularité.` |
| simple à utiliser | 0 | `🔮 Développeuse front-end 🎨 · 0 heure par semaine : rythme doux 🐢, l'important c'est la régularité.` |
| comment elle marche derrière | 12 | `🔮 Développeuse back-end ⚙️ · 12 heures par semaine : rythme intensif 🚀, pense à souffler.` |

La fonction du clic se lit en 4 blocs, numérotés par des commentaires :

1. **Les gardes** : s'il manque une réponse, on affiche un message et on sort avec `return` (les *clauses de garde*).
   Pour savoir si la case des heures est vide, on teste le **texte** de la case (`champHeures.value === ""`), pas le nombre : `0` reste une vraie réponse.
2. **Le métier** : un `switch` sur la réponse du menu. `"beau"` et `"simple"` l'un sous l'autre : la cascade voulue. Le `default` refuse tout ce qui n'est pas prévu.
3. **Le rythme** : un escalier `if` / `else if` / `else`, de la condition la plus précise à la plus large.
4. **Le résultat** : un ternaire pour « heure » ou « heures », puis la phrase finale dans un littéral de gabarit.

Pour le lancer : ouvre le dossier `quiz-metier` dans VS Code (Fichier › Ouvrir le dossier…), fais confiance au dossier,
puis clic droit sur `index.html` › **Show Preview**. Rien à installer.

## Les règles de l'épisode

- `if` / `else` : un seul des deux blocs s'exécute. Dans les parenthèses, on compare avec `===` (un `=` tout seul, ça range) ;
- `else if` : la première condition vraie gagne, donc on écrit de la plus précise à la plus large ; le dernier `else` refuse ce que tu n'as pas prévu ;
- 6 valeurs *falsy* : `false`, `0`, `""`, `null`, `undefined`, `NaN`. Tout le reste est *truthy*, même le texte `"false"` ;
- le ternaire `condition ? si oui : sinon` sert à choisir une valeur ;
- `switch` : `case`, `break`, `default`, et il compare avec `===` ; sans `break`, c'est la cascade (*fall-through*) ;
- les clauses de garde : on vérifie au début de la fonction et on sort avec `return` si ça ne va pas.

## 🎯 Ta mission de la semaine

Dans `quiz-metier/index.html`, ajoute une 5ᵉ réponse au menu, juste sous l'option `faille` : par exemple « Je regarde les chiffres et les statistiques »,
avec la `value` `chiffres`. Puis, dans `script.js`, dans le `switch`, fais-lui afficher le métier « Data analyst 📊 ».
Indice : tant que tu n'as pas écrit son `case`, ton quiz répond « Réponse inconnue 🤔 ». Et méfie-toi du stagiaire Sans-Break !

⭐ Bonus : ajoute une case facultative « Ton prénom ». Si elle est remplie, le résultat commence par ton prénom ; sinon, rien ne change. Un ternaire suffit.

Solution au début de l'épisode 7.

⬅️ [Tous les épisodes](../README.md#fr)

<a id="en"></a>

---

## 🇬🇧 English · Episode 6 — Conditions: if, else, switch

Two projects in this episode: **Budget malin 💶** (*Smart budget*) gets the solution to episode 5's mission (what's left per person),
then we code a brand-new 3rd mini-app, **Quiz métier tech 🔮** (*Tech job quiz*), which tells you which tech job suits you and at what pace you'll move forward.
Code Streak doesn't change in this episode.

```
episode-06/
├── index.html         → Code Streak, unchanged
├── style.css          → unchanged
├── script.js          → unchanged
├── demos-console.js   → every console demo, in the order of the video
├── budget-malin/      → + the "Personnes dans le foyer" field (solution to the mission)
│   ├── index.html
│   └── script.js
└── quiz-metier/       → the new project (open it as its own folder in VS Code)
    ├── index.html     → 1 <select> dropdown, 1 number field, 1 button, 1 paragraph for the answer
    └── script.js      → guard clauses, switch, else if, ternary
```

`demos-console.js` is a cheat sheet to type in the console (not a file to run). Use **one console for the whole episode**:
the Budget malin page opened **in Chrome** (copy the `127.0.0.1:…` address from the Live Preview, paste it in Chrome, then open the console).
To go to a new line **without running** the code: Shift + Enter. Enter alone runs the block.

### What changed in Budget malin since episode 5

In **`index.html`**, a 4th paragraph, right below the groceries one:

```html
<p>
    <label for="personnes">Personnes dans le foyer :</label>
    <input id="personnes" type="number" min="1">
</p>
```

In **`script.js`**, at the very top, right below the `champCourses` line:

```js
const champPersonnes = document.querySelector("#personnes");
```

And at the very bottom of the click function, right after the closing brace of `if (serre)`:

```js
    const personnes = Number(champPersonnes.value);
    if (personnes > 0 && reste > 0) {
        const parPersonne = Math.floor(reste / personnes);
        resultat.textContent += ` Soit ${parPersonne} € par personne.`;
    }
```

- an empty field becomes `0` (`Number("")`): with 0 people we never enter the `if`, so **no division by zero** and no `Infinity`;
- `Math.floor` rounds **down**: we don't promise cents we don't have;
- you only wrote `personnes > 0`? That works too. The only difference: when you're in the red, you'll see a negative "per person" amount.

| Income | Fixed expenses | Groceries / week | People | Answer |
|---|---|---|---|---|
| 2400 | 1200 | 150 | *(empty)* | `🟢 Reste à vivre : 550 €.` |
| 2400 | 1200 | 150 | 0 | `🟢 Reste à vivre : 550 €.` |
| 2400 | 1200 | 150 | 3 | `🟢 Reste à vivre : 550 €. Soit 183 € par personne.` (*That's €183 per person.*) |

### Quiz métier tech 🔮

Two questions (your first reflex in front of a new app, your hours per week to learn), one button, one answer.
It's a game, not a career assessment 😉

| Reflex | Hours | Answer |
|---|---|---|
| *(nothing chosen)* | | `Choisis d'abord ton réflexe 👆` (*Pick your reflex first*) |
| hack it | *(empty)* | `Indique tes heures par semaine ⏰` (*Enter your hours per week*) |
| hack it | 4 | `🔮 Analyste cybersécurité 🔐 · 4 heures par semaine : rythme régulier 🚶, tu vas sentir les progrès.` (*Cybersecurity analyst · steady pace*) |
| is it pretty | 1 | `🔮 Développeuse front-end 🎨 · 1 heure par semaine : rythme doux 🐢, l'important c'est la régularité.` (*Front-end developer · gentle pace*) |
| is it easy to use | 0 | `🔮 Développeuse front-end 🎨 · 0 heure par semaine : rythme doux 🐢, l'important c'est la régularité.` |
| how it works behind the scenes | 12 | `🔮 Développeuse back-end ⚙️ · 12 heures par semaine : rythme intensif 🚀, pense à souffler.` (*Back-end developer · intensive pace, remember to breathe*) |

The click function reads in 4 blocks, numbered by comments:

1. **The guards**: if an answer is missing, we show a message and leave with `return` (*guard clauses*).
   To know whether the hours field is empty, we test the **text** of the field (`champHeures.value === ""`), not the number: `0` stays a real answer.
2. **The job** (*le métier*): a `switch` on the dropdown answer. `"beau"` and `"simple"` one under the other: an intended fall-through. The `default` refuses anything unexpected.
3. **The pace** (*le rythme*): an `if` / `else if` / `else` staircase, from the most specific condition to the broadest.
4. **The result**: a ternary for "heure" or "heures" (singular or plural), then the final sentence in a template literal.

To run it: open the `quiz-metier` folder in VS Code (File › Open Folder…), trust the folder,
then right-click `index.html` › **Show Preview**. Nothing to install.

### The rules of the episode

- `if` / `else`: only one of the two blocks runs. Inside the parentheses, compare with `===` (a single `=` stores);
- `else if`: the first true condition wins, so write from the most specific to the broadest; the last `else` refuses what you didn't plan for;
- 6 *falsy* values: `false`, `0`, `""`, `null`, `undefined`, `NaN`. Everything else is *truthy*, even the text `"false"`;
- the ternary `condition ? if yes : otherwise` is for choosing a value;
- `switch`: `case`, `break`, `default`, and it compares with `===`; without `break`, you get a fall-through;
- guard clauses: check at the top of the function and leave with `return` if something is wrong.

### 🎯 This week's mission

In `quiz-metier/index.html`, add a 5th answer to the dropdown, right below the `faille` option: for example "Je regarde les chiffres et les statistiques"
(*I look at the numbers and the statistics*), with the `value` `chiffres`. Then, in `script.js`, inside the `switch`, make it show the job "Data analyst 📊".
Hint: as long as you haven't written its `case`, your quiz answers "Réponse inconnue 🤔" (*Unknown answer*). And watch out for the intern, Sans-Break (*No-Break*)!

⭐ Bonus: add an optional "Ton prénom" (*Your first name*) field. If it's filled in, the result starts with your first name; otherwise, nothing changes. A ternary is enough.

Solution at the start of episode 7.

⬅️ [All episodes](../README.md#en)
