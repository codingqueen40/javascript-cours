// 🧰 Ma trousse à outils — épisode 8

// Transforme des minutes en texte : 95 → "1 h 35 min"
function formaterDuree(minutes) {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const heures = Math.floor(minutes / 60);
  const reste = minutes % 60;
  return `${heures} h ${reste} min`;
}

// Calcule un pourcentage arrondi : (8, 34) → 24
const pourcentage = (fait, total) => Math.round((fait / total) * 100);

// Fait la moyenne de toutes les notes reçues : (12, 15, 9) → 12
function moyenne(...notes) {
  let somme = 0;
  for (const note of notes) {
    somme += note;
  }
  return somme / notes.length;
}

// Crée un compteur qui se souvient de son total
function creerCompteur() {
  let total = 0;
  return () => {
    total++;
    return total;
  };
}
