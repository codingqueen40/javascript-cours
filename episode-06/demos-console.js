// =====================================================================
//  JavaScript 2026 · Épisode 6 — Les conditions : if, else, switch
//  Les démos de la CONSOLE, dans l'ordre de la vidéo.
//
//  ⚠️ Une seule console pour tout l'épisode : celle de la page Budget malin
//     ouverte DANS CHROME (copie l'adresse 127.0.0.1:… de l'aperçu Live Preview,
//     colle-la dans Chrome, puis ouvre la console).
//  ⚠️ Pour passer à la ligne SANS exécuter : Maj + Entrée. Entrée tout court
//     exécute le bloc. Flèche du haut : la console te redonne tes commandes.
//  ⚠️ Ce qui suit les deux barres obliques ( // ) est le résultat à voir :
//     pas besoin de le taper.
//  ⌨️ Sur un Mac français : { } = Option + ( / Option + ) · ? = Maj + virgule
//     : = touche deux-points · & = touche 1 · | = Option + Maj + L
// =====================================================================


// ---------- Le test de l'accroche ----------
if ("false") {
    console.log("C'est vrai ?!");
}
// C'est vrai ?!   😱 (le mot "false" entre guillemets est un texte non vide)


// ---------- Niveau 1 : if / else ----------
let pluie = true;

if (pluie) {
    console.log("Prends ton parapluie ☂️");
} else {
    console.log("Lunettes de soleil 😎");
}
// Prends ton parapluie ☂️

pluie = false;
// flèche du haut 2 fois, puis Entrée :
// Lunettes de soleil 😎

// L'erreur du = tout seul
let note = 3;

if (note = 5) {
    console.log("Note parfaite ! 🌟");
}
// Note parfaite ! 🌟   😱
note                         // 5  (le = a RANGÉ 5 dans note)

note = 3;
if (note === 5) {
    console.log("Note parfaite ! 🌟");
}
// (rien ne s'affiche : 3 n'est pas 5 ✅)


// ---------- Niveau 2 : else if, l'escalier ----------
let batterie = 10;

if (batterie < 20) {
    console.log("🔴 Branche ton téléphone !");
} else if (batterie < 50) {
    console.log("🟠 Pense à le charger ce soir");
} else {
    console.log("🟢 Tout va bien");
}
// 🔴 Branche ton téléphone !
// batterie = 35;  puis le même bloc → 🟠 Pense à le charger ce soir
// batterie = 80;  puis le même bloc → 🟢 Tout va bien

// L'escalier à l'envers (le bug silencieux)
batterie = 10;

if (batterie < 50) {
    console.log("🟠 Pense à le charger ce soir");
} else if (batterie < 20) {
    console.log("🔴 Branche ton téléphone !");
} else {
    console.log("🟢 Tout va bien");
}
// 🟠 Pense à le charger ce soir   ← la marche rouge n'est jamais atteinte


// ---------- Niveau 3 : truthy / falsy ----------
if (false) {
    console.log("C'est vrai ?!");
}
// (rien ne s'affiche : c'est le vrai booléen false)

Boolean(false)               // false
Boolean("false")             // true
Boolean("")                  // false
Boolean(0)                   // false
Boolean(42)                  // true

// Les 6 valeurs falsy : false · 0 · "" · null · undefined · NaN
// Tout le reste est truthy.

const heures = 0;

if (heures) {
    console.log("Merci pour ta réponse !");
} else {
    console.log("Tu n'as pas répondu 🤨");
}
// Tu n'as pas répondu 🤨   😱 (0 est falsy, pourtant c'est une réponse)

"0" === ""                   // false → elle a bien répondu ✅

// Mini-jeu « Ça passe ou ça bloque ? »
// if ("0")  → ça passe   (un texte qui n'est pas vide)
// if (0)    → ça bloque  (0 fait partie des 6 falsy)
// if (" ")  → ça passe   (un espace, c'est un caractère)
// if (-5)   → ça passe   (seul 0 est faux, pas les négatifs)
// if (NaN)  → ça bloque  (NaN fait partie des 6 falsy)
// if ("")   → ça bloque  (texte vide = faux)


// ---------- Niveau 4 : le ternaire ----------
// Version longue (6 lignes) :
//     let mot;
//     if (nbEnfants > 1) {
//         mot = "enfants";
//     } else {
//         mot = "enfant";
//     }

const nbEnfants = 3;
const mot = nbEnfants > 1 ? "enfants" : "enfant";
`J'ai ${nbEnfants} ${mot}`   // "J'ai 3 enfants"

// Mini-jeu « Gauche ou droite ? »
18 < 18 ? "Bonjour" : "Bonsoir"        // 'Bonsoir'      (droite)
5 > 1 ? "heures" : "heure"             // 'heures'       (gauche)
"" ? "Bienvenue" : "Anonyme"           // 'Anonyme'      (droite : texte vide = faux)
0 ? "Payer" : "Panier vide"            // 'Panier vide'  (droite : 0 = faux)
"0" ? "Payer" : "Panier vide"          // 'Payer'        (gauche : le texte "0" est vrai 😱)


// ---------- Niveau 5 : switch ----------
let touche = 2;

switch (touche) {
    case 1:
        console.log("☎️ Je vous passe la comptabilité");
        break;
    case 2:
        console.log("☎️ Je vous passe le support technique");
        break;
    case 3:
        console.log("☎️ Je vous passe les ressources humaines");
        break;
    default:
        console.log("☎️ Je n'ai pas compris votre demande");
}
// ☎️ Je vous passe le support technique

// Le stagiaire Sans-Break : supprime le break du case 2, puis Entrée
// ☎️ Je vous passe le support technique
// ☎️ Je vous passe les ressources humaines   ← la cascade (fall-through)

// La cascade voulue : deux touches, un seul service
//     case 0:
//     case 9:
//         console.log("☎️ Je vous passe une conseillère");
//         break;

// Le piège du texte : remets le break, puis
touche = "2";
// flèche du haut 2 fois pour rappeler le switch, puis Entrée :
// ☎️ Je n'ai pas compris votre demande   (switch compare avec ===, "2" n'est pas 2)
