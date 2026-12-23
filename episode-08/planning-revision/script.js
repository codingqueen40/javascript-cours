// Planning de révision — épisode 7 + solution de la mission (épisode 8)
const champJours = document.querySelector("#jours");
const bouton = document.querySelector("#btn-planning");
const message = document.querySelector("#message");
const planning = document.querySelector("#planning");
const champRepos = document.querySelector("#repos");

const chapitres = ["Variables", "Types", "Opérateurs", "Conditions", "Boucles"];

bouton.addEventListener("click", () => {
    // 1. On efface l'ancien planning
    planning.textContent = "";

    // 2. La garde : entre 1 et 60 jours, pas plus
    const jours = Number(champJours.value);
    if (champJours.value === "" || jours < 1 || jours > 60) {
        message.textContent = "Choisis un nombre de jours entre 1 et 60 📅";
        return;
    }
    const rythme = Number(champRepos.value);
    if (champRepos.value === "" || rythme < 2) {
        message.textContent = "Choisis un jour de repos tous les 2 jours minimum 😴";
        return;
    }

    // 3. La boucle : un tour par jour
    let indexChapitre = 0;
    let joursRepos = 0;
    for (let jour = 1; jour <= jours; jour++) {
        const ligne = document.createElement("li");
        planning.append(ligne);

        if (jour === jours) {
            ligne.textContent = `Jour ${jour} : examen blanc 📝`;
            continue;
        }

        if (jour % rythme === 0) {
            ligne.textContent = `Jour ${jour} : repos 😴`;
            joursRepos++;
            continue;
        }

        ligne.textContent = `Jour ${jour} : ${chapitres[indexChapitre]}`;
        indexChapitre++;
        if (indexChapitre === chapitres.length) {
            indexChapitre = 0;
        }
    }

    // 4. Le message final
    const motJour = jours > 1 ? "jours" : "jour";
    message.textContent = `✅ Planning prêt : ${jours} ${motJour}, dont ${joursRepos} de repos. Tu vas y arriver !`;
});
