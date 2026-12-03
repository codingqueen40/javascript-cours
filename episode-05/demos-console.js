// =====================================================================
//  JavaScript 2026 · Épisode 5 — Les opérateurs : == ou === ?
//  Les démos de la CONSOLE, dans l'ordre de la vidéo.
//
//  ⚠️ Une seule console pour tout l'épisode : celle de la page Code Streak
//     ouverte DANS CHROME (copie l'adresse 127.0.0.1:… de l'aperçu Live Preview,
//     colle-la dans Chrome, puis Cmd + Option + J).
//  ⚠️ Une ligne à la fois, Entrée après chaque ligne. Ce qui suit les deux
//     barres obliques ( // ) est le résultat à voir : pas besoin de le taper.
// =====================================================================


// ---------- Le piège de l'accroche ----------
"" == 0                      // true 😱 (une case vide « pareille » que 0)


// ---------- Niveau 1 : calculer (et le piège du %) ----------
10 + 5                       // 15
10 - 5                       // 5
10 * 5                       // 50
10 / 4                       // 2.5  (avec un point, pas une virgule)
2 ** 3                       // 8    (2 puissance 3)

100 / 3                      // 33.333333333333336
Math.floor(100 / 3)          // 33   (arrondi vers le bas)
100 % 3                      // 1    ← le RESTE de la division, pas un pourcentage

Math.floor(17 / 7)           // 2    (2 semaines…)
17 % 7                       // 3    (…et 3 jours)

2 + 3 * 4                    // 14   (la multiplication passe avant)
(2 + 3) * 4                  // 20   (dans le doute : des parenthèses)


// ---------- Niveau 2 : les raccourcis += et ++ ----------
let tirelire = 100;          // undefined (en gris : pas une erreur)
tirelire += 50               // 150  (pareil que tirelire = tirelire + 50)
tirelire -= 30               // 120
tirelire *= 2                // 240

let compteur = 0;
compteur++                   // 0 🤨 (il renvoie l'ancienne valeur, PUIS il ajoute 1)
compteur                     // 1
// La règle : ++ toujours seul sur sa ligne.


// ---------- Niveau 3 : comparer, == ou === ? ----------
5 > 3                        // true
5 >= 5                       // true
"10" < "9"                   // true 😱 (deux textes : ordre du dictionnaire)

7 === 7                      // true
"7" === 7                    // false (même valeur, mais pas le même type)
"7" !== 7                    // true

// La porte d'à côté : == convertit avant de comparer
"7" == 7                     // true
"" == 0                      // true
null == undefined            // true
null === undefined           // false

// Mini-jeu « Le videur laisse entrer ? »
"bonjour" === "bonjour"      // true
"Ingrid" === "ingrid"        // false (la majuscule compte)


// ---------- Niveau 4 : ET, OU, NON ----------
const ilFaitBeau = true;
const journeeFinie = false;
ilFaitBeau && journeeFinie   // false (ET : il faut les deux)
ilFaitBeau || journeeFinie   // true  (OU : au moins un)
!ilFaitBeau                  // false (NON : l'inverse)

const reste = 80;
reste >= 0 && reste < 100    // true  (« c'est serré »)


// ---------- Niveau 5 : ?? et ?., les nouveaux de 2020 ----------
"Grey" || "Anonyme"          // 'Grey'
"" || "Anonyme"              // 'Anonyme'

let epargne = 0;
epargne || "non renseigné"   // 'non renseigné' 😱 (|| a jeté le 0)
epargne ?? "non renseigné"   // 0 ✅ (?? ne remplace que null et undefined)
null ?? "non renseigné"      // 'non renseigné'

// Mini-jeu « Garde ou remplace ? »
0 ?? 7                       // 0
null ?? 7                    // 7
"" ?? "Anonyme"              // ''   (une chaîne vide n'est pas « rien »)
5 || 10                      // 5

document.querySelector("#inexistant").textContent
// ❌ Uncaught TypeError: Cannot read properties of null (reading 'textContent')
document.querySelector("#inexistant")?.textContent
// undefined ✅ pas d'erreur

let score = 0;
score ??= 10                 // 0   (le 0 est gardé)
let bonus;
bonus ??= 10                 // 10  (bonus était vide)
