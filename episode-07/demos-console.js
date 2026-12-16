// =====================================================================
//  JavaScript 2026 · Épisode 7 — Les boucles : for, while, for…of
//  Les démos de la CONSOLE, dans l'ordre de la vidéo.
//
//  ⚠️ Une seule console pour tout l'épisode : celle de la page Quiz métier
//     ouverte DANS CHROME (copie l'adresse 127.0.0.1:… de l'aperçu Live Preview,
//     colle-la dans Chrome, puis ouvre la console).
//  ⚠️ Pour passer à la ligne SANS exécuter : Maj + Entrée. Entrée tout court
//     exécute le bloc. Flèche du haut : la console te redonne tes commandes.
//  ⚠️ Ce qui suit les deux barres obliques ( // ) est le résultat à voir :
//     pas besoin de le taper.
//  ⌨️ Sur un Mac français : { } = Option + ( / Option + )
//     [ ] = Option + Maj + ( / Option + Maj + ) · % = Maj + ù
//     ` (backtick) = touche à gauche d'Entrée, puis Espace
// =====================================================================


// ---------- Le test de l'accroche ----------
for (const note in [12, 15, 9]) {
    console.log(note + 1);
}
// 01
// 11
// 21   😱 (l'explication arrive au niveau 5)


// ---------- Niveau 1 : for, quand tu connais le nombre de tours ----------
for (let repetition = 1; repetition <= 5; repetition++) {
    console.log(`Répétition ${repetition} 💪`);
}
// Répétition 1 💪 … Répétition 5 💪
// ① le départ (une seule fois) ; ② la condition ; ③ après chaque tour

// Flèche du haut, puis remplace 5 par 1000 : 1000 lignes, rien retapé.

// Le compte à rebours
for (let seconde = 3; seconde >= 1; seconde--) {
    console.log(seconde);
}
console.log("Go ! 🚀");
// 3
// 2
// 1
// Go ! 🚀   (le Go est APRÈS l'accolade : une seule fois, à la fin)

// const dans un for avec compteur : ça marche… un tour, puis ça plante
for (const repetition = 1; repetition <= 3; repetition++) {
    console.log(`Répétition ${repetition} 💪`);
}
// Répétition 1 💪
// Uncaught TypeError: Assignment to constant variable.
// → un compteur qui change, c'est let.


// ---------- Niveau 2 : while, tant que… ----------
let epargne = 0;
let mois = 0;

while (epargne < 1000) {
    mois++;
    epargne += 150;
    console.log(`Mois ${mois} : ${epargne} €`);
}
// Mois 1 : 150 € … Mois 7 : 1050 €
// (après 6 mois : 900 €, encore plus petit que 1000 → un tour de plus)

// do…while : d'abord le tour, ensuite la vérification
epargne = 1200;
mois = 0;

while (epargne < 1000) {
    mois++;
    epargne += 150;
    console.log(`Mois ${mois} : ${epargne} €`);
}
// rien : 1200 n'est pas plus petit que 1000, on n'entre pas dans la boucle

do {
    mois++;
    epargne += 150;
    console.log(`Mois ${mois} : ${epargne} €`);
} while (epargne < 1000);
// Mois 1 : 1350 €   (toujours au moins un tour)

// ⚠️ LE PIÈGE N°1 : la boucle infinie. NE TAPE PAS ce code, il fige ton onglet.
//
//     let epargne = 0;
//     while (epargne < 1000) {
//         console.log("J'épargne… 💸");
//     }
//
// Il manque « epargne += 150; » : 0 est toujours plus petit que 1000.
// Dans un while, une ligne du bloc doit te rapprocher de la sortie.
// Si ça t'arrive : ferme l'onglet, corrige ton code.


// ---------- Niveau 3 : les tableaux et for…of ----------
const chapitres = ["Variables", "Types", "Opérateurs", "Conditions"];

chapitres[0]
// 'Variables'   (on compte à partir de 0 : la position s'appelle l'index)

chapitres.length
// 4   (4 éléments, donc les index vont de 0 à 3)

// L'erreur de un (off-by-one) : <= fait un tour de trop
for (let i = 0; i <= chapitres.length; i++) {
    console.log(`📘 ${chapitres[i]}`);
}
// 📘 Variables
// 📘 Types
// 📘 Opérateurs
// 📘 Conditions
// 📘 undefined   ← la position 4 n'existe pas (et pas d'erreur rouge)

// La correction : < tout court
for (let i = 0; i < chapitres.length; i++) {
    console.log(`📘 ${chapitres[i]}`);
}

// Encore plus simple : for…of
for (const chapitre of chapitres) {
    console.log(`📘 ${chapitre}`);
}
// les 4 chapitres (const marche : chaque tour crée une nouvelle variable)

// for…of marche aussi avec un texte
for (const lettre of "JS") {
    console.log(lettre);
}
// J
// S


// ---------- Niveau 4 : break et continue ----------
for (const chapitre of chapitres) {
    console.log(`Je regarde : ${chapitre}`);
    if (chapitre === "Opérateurs") {
        console.log("Trouvé ! 🎯");
        break;
    }
}
// Je regarde : Variables
// Je regarde : Types
// Je regarde : Opérateurs
// Trouvé ! 🎯   (« Conditions », il ne l'a jamais regardé)

for (let jour = 1; jour <= 7; jour++) {
    if (jour % 3 === 0) {
        continue;
    }
    console.log(`Jour ${jour} : je révise 📖`);
}
// jours 1, 2, 4, 5, 7   (le 3 et le 6 ont sauté : les multiples de 3)


// ---------- Niveau 5 : of ou in ? ----------
const notes = [12, 15, 9];

for (const note in notes) {
    console.log(note + 1);
}
// 01
// 11
// 21   (for…in donne les INDEX, en texte : "0" + 1 → "01")

for (const note of notes) {
    console.log(note + 1);
}
// 13
// 16
// 10   (for…of donne les VALEURS)

// for…in, c'est pour parcourir une fiche (un objet, épisode 12)
const profil = { prenom: "Ingrid", episode: 7 };

for (const cle in profil) {
    console.log(`${cle} : ${profil[cle]}`);
}
// prenom : Ingrid
// episode : 7
// → un tableau : for…of · une fiche : for…in

// Les boucles des pros (version découverte, on approfondit à l'épisode 11)
chapitres.forEach((chapitre) => {
    console.log(`📗 ${chapitre}`);
});
// les 4 chapitres (pas de break possible dans un forEach)

const enMajuscules = chapitres.map((chapitre) => chapitre.toUpperCase());
enMajuscules
// (4) ['VARIABLES', 'TYPES', 'OPÉRATEURS', 'CONDITIONS']   (chapitres, lui, n'a pas changé)

const chapitresLongs = chapitres.filter((chapitre) => chapitre.length > 5);
chapitresLongs
// (3) ['Variables', 'Opérateurs', 'Conditions']   (« Types » : 5 lettres, ce n'est pas PLUS que 5)
