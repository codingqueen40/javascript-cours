// Code Streak — épisode 5
let jours = 0;
let record = 0;

const boutonCode = document.querySelector("#btn-code");
const boutonReset = document.querySelector("#btn-reset");
const message = document.querySelector("#message");
const affichageRecord = document.querySelector("#record");
const champObjectif = document.querySelector("#objectif");

boutonCode.addEventListener("click", () => {
    const objectif = Number(champObjectif.value);

    if (champObjectif.value === "" || objectif <= 0) {
        message.textContent = "Choisis d'abord un objectif 🎯";
        return;
    }

    jours++;

    let nouveauRecord = false;
    if (jours > record) {
        record = jours;
        nouveauRecord = true;
    }

    const joursRestants = objectif - jours;

    if (joursRestants > 0) {
        message.textContent = `${jours} jour(s) 🔥 Plus que ${joursRestants} avant ton objectif !`;
    } else {
        message.textContent = `${jours} jours : objectif atteint 🏆`;
    }

    affichageRecord.textContent = `Record : ${record} jour(s)`;
    if (nouveauRecord) {
        affichageRecord.textContent += " 🎉 Nouveau record !";
    }
});

boutonReset.addEventListener("click", () => {
    jours = 0;
    message.textContent = "Pas grave, on repart ! 💪";
});
