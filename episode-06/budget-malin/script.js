// Budget malin — épisode 5
const champRevenus = document.querySelector("#revenus");
const champDepenses = document.querySelector("#depenses");
const champCourses = document.querySelector("#courses");
const champPersonnes = document.querySelector("#personnes");
const bouton = document.querySelector("#btn-calcul");
const resultat = document.querySelector("#resultat");

bouton.addEventListener("click", () => {
    if (champRevenus.value === "") {
        resultat.textContent = "Indique d'abord tes revenus 💶";
        return;
    }

    const revenus = Number(champRevenus.value);
    const depenses = Number(champDepenses.value);
    const coursesDuMois = Math.round(Number(champCourses.value) * 52 / 12);

    const reste = revenus - depenses - coursesDuMois;
    const serre = reste >= 0 && reste < 100;

    if (reste < 0) {
        resultat.textContent = `🔴 Dans le rouge de ${-reste} € ce mois-ci.`;
    } else {
        resultat.textContent = `🟢 Reste à vivre : ${reste} €.`;
    }

    if (serre) {
        resultat.textContent += " ⚠️ C'est serré.";
    }

    const personnes = Number(champPersonnes.value);
    if (personnes > 0 && reste > 0) {
        const parPersonne = Math.floor(reste / personnes);
        resultat.textContent += ` Soit ${parPersonne} € par personne.`;
    }
});
