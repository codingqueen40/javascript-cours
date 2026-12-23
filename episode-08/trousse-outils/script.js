// La page de ma trousse — épisode 8
const champMinutes = document.querySelector("#minutes");
const boutonDuree = document.querySelector("#btn-duree");
const duree = document.querySelector("#duree");

const champEpisodes = document.querySelector("#episodes");
const boutonProgression = document.querySelector("#btn-progression");
const barre = document.querySelector("#barre");
const progression = document.querySelector("#progression");

const boutonPomodoro = document.querySelector("#btn-pomodoro");
const pomodoros = document.querySelector("#pomodoros");
const compterPomodoro = creerCompteur();

// 1. Le temps de code
boutonDuree.addEventListener("click", () => {
  const minutes = Number(champMinutes.value);
  if (champMinutes.value === "" || minutes < 0) {
    duree.textContent = "Indique tes minutes de code ⏱️";
    return;
  }
  duree.textContent = `Cette semaine : ${formaterDuree(minutes)} de code 💪`;
});

// 2. La progression dans la série
boutonProgression.addEventListener("click", () => {
  const episodes = Number(champEpisodes.value);
  if (champEpisodes.value === "" || episodes < 0 || episodes > 34) {
    progression.textContent = "Choisis un nombre entre 0 et 34 📺";
    return;
  }
  const resultat = pourcentage(episodes, 34);
  barre.value = resultat;
  progression.textContent = `${resultat} % de la série terminée 🚀`;
});

// 3. Les pomodoros du jour
boutonPomodoro.addEventListener("click", () => {
  const nombre = compterPomodoro();
  pomodoros.textContent = `🍅 × ${nombre} · ${formaterDuree(nombre * 25)} de concentration`;
});
