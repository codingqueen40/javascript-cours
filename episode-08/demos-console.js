// =====================================================================
//  JavaScript 2026 · Épisode 8 — Les fonctions
//  Les démos de la CONSOLE, dans l'ordre de la vidéo.
//
//  ⚠️ Une seule console pour les niveaux 1 à 5 : celle de la page
//     Planning de révision ouverte DANS CHROME (copie l'adresse 127.0.0.1:…
//     de l'aperçu Live Preview, colle-la dans Chrome, puis ouvre la console).
//  ⚠️ Pour passer à la ligne SANS exécuter : Maj + Entrée. Entrée tout court
//     exécute le bloc. Flèche du haut : la console te redonne tes commandes.
//  ⚠️ Ce qui suit les deux barres obliques ( // ) est le résultat à voir :
//     pas besoin de le taper.
//  ⚠️ Nouveau : quand tu appelles une fonction sans console.log, la console
//     affiche ce que la fonction RENVOIE (entre guillemets si c'est un texte).
//     Dans un fichier, rien ne s'affiche tout seul.
//  ⌨️ Sur un Mac français : { } = Option + ( / Option + )
//     [ ] = Option + Maj + ( / Option + Maj + ) · % = Maj + ù
//     ` (backtick) = touche à gauche d'Entrée, puis Espace
// =====================================================================


// ---------- Le test de l'accroche ----------
function calculerTotal() {
  return
    12 + 30;
}
calculerTotal();
// undefined   😱 (l'explication arrive au niveau 2)


// ---------- Niveau 1 : ta première fonction ----------
function direBonjour() {
  console.log("Bonjour ! 👋");
}
// rien ne s'affiche : la recette est écrite, pas encore cuisinée

direBonjour();
// Bonjour ! 👋        (autant de fois que tu l'appelles)

direBonjour
// ƒ direBonjour() { … }   sans parenthèses : tu montres la recette, tu ne la cuisines pas

// Devine avant moi : l'appel est AU-DESSUS de la recette (dans la même entrée)
encourager();

function encourager() {
  console.log("Tu vas y arriver ! 💪");
}
// Tu vas y arriver ! 💪   ça marche : c'est le hissage (hoisting)

// 🔐 eval(texte) exécute un texte comme du code : jamais.


// ---------- Niveau 2 : paramètres et return ----------
function saluer(prenom) {
  console.log(`Bonjour ${prenom} ! 👋`);
}
saluer("Ingrid");
// Bonjour Ingrid ! 👋
saluer("Amina");
// Bonjour Amina ! 👋

const phrase = saluer("Ingrid");
// Bonjour Ingrid ! 👋
phrase
// undefined   la fonction a affiché le bonjour, elle ne l'a pas donné

// Avec return : console.log montre, return sert
function saluer(prenom) {
  return `Bonjour ${prenom} ! 👋`;
}
saluer("Ingrid");
// 'Bonjour Ingrid ! 👋'
const bienvenue = saluer("Amina");
bienvenue
// 'Bonjour Amina ! 👋'

function formaterDuree(minutes) {
  const heures = Math.floor(minutes / 60);
  const reste = minutes % 60;
  return `${heures} h ${reste} min`;
}
formaterDuree(95)
// '1 h 35 min'
formaterDuree(45)
// '0 h 45 min'   bof

// Le retour anticipé : return renvoie ET arrête la fonction
function formaterDuree(minutes) {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const heures = Math.floor(minutes / 60);
  const reste = minutes % 60;
  return `${heures} h ${reste} min`;
}
formaterDuree(45)
// '45 min'
formaterDuree(95)
// '1 h 35 min'

// Le mystère du début : ce que tu renvoies commence sur la ligne du return
function calculerTotal() {
  return 12 + 30;
}
calculerTotal()
// 42


// ---------- Niveau 3 : les fonctions fléchées ----------
const pourcentage = (fait, total) => Math.round((fait / total) * 100);
pourcentage(8, 34)
// 24
pourcentage(34, 8)
// 425   l'ordre des arguments compte

// Devine avant moi : l'appel est au-dessus de la fonction fléchée (dans la même entrée)
console.log(tripler(5));
const tripler = (nombre) => nombre * 3;
// Uncaught ReferenceError: tripler is not defined
// (dans un fichier : Cannot access 'tripler' before initialization)

const doubler = (nombre) => { nombre * 2 };
doubler(4)
// undefined   avec des accolades, return obligatoire

const doubler = (nombre) => nombre * 2;
doubler(4)
// 8
// (si « has already been declared » apparaît : recharge la page, puis retape la bonne version)


// ---------- Niveau 4 : valeurs par défaut et ...rest ----------
saluer()
// 'Bonjour undefined ! 👋'

function saluer(prenom = "toi") {
  return `Bonjour ${prenom} ! 👋`;
}
saluer()
// 'Bonjour toi ! 👋'
saluer("Ingrid")
// 'Bonjour Ingrid ! 👋'

function moyenne(note1, note2) {
  return (note1 + note2) / 2;
}
moyenne(12, 15, 9)
// 13.5   fausse… en silence : le 9 n'a pas de case

function moyenne(...notes) {
  let somme = 0;
  for (const note of notes) {
    somme += note;
  }
  return somme / notes.length;
}
moyenne(12, 15, 9)
// 12
moyenne(14, 16)
// 15
moyenne(8, 12, 16, 20)
// 14

somme
// Uncaught ReferenceError: somme is not defined   une variable locale reste dans sa fonction


// ---------- Niveau 5 : une fonction qui se souvient (closure) ----------
function creerCompteur() {
  let total = 0;
  return () => {
    total++;
    return total;
  };
}
const compterPomodoro = creerCompteur();
compterPomodoro()
// 1
compterPomodoro()
// 2
compterPomodoro()
// 3

const compterCafe = creerCompteur();
compterCafe()
// 1   chaque appel de creerCompteur() fabrique une NOUVELLE tirelire
compterPomodoro()
// 4

total
// Uncaught ReferenceError: total is not defined   la tirelire est privée
