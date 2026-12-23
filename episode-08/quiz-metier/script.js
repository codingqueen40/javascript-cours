// Quiz métier tech — épisode 6
const champReflexe = document.querySelector("#reflexe");
const champHeures = document.querySelector("#heures");
const bouton = document.querySelector("#btn-resultat");
const resultat = document.querySelector("#resultat");
const champPrenom = document.querySelector("#prenom");

bouton.addEventListener("click", () => {
    // 1. Les gardes : s'il manque une réponse, on s'arrête tout de suite
    if (champReflexe.value === "") {
        resultat.textContent = "Choisis d'abord ton réflexe 👆";
        return;
    }

    const heures = Number(champHeures.value);
    if (champHeures.value === "" || heures < 0) {
        resultat.textContent = "Indique tes heures par semaine ⏰";
        return;
    }

    // 2. Le métier
    let metier;
    switch (champReflexe.value) {
        case "beau":
        case "simple":
            metier = "Développeuse front-end 🎨";
            break;
        case "coulisses":
            metier = "Développeuse back-end ⚙️";
            break;
        case "faille":
            metier = "Analyste cybersécurité 🔐";
            break;
        case "chiffres":
            metier = "Data analyst 📊";
            break;
        default:
            resultat.textContent = "Réponse inconnue 🤔";
            return;
    }

    // 3. Le rythme
    let rythme;
    if (heures < 3) {
        rythme = "rythme doux 🐢, l'important c'est la régularité.";
    } else if (heures < 10) {
        rythme = "rythme régulier 🚶, tu vas sentir les progrès.";
    } else {
        rythme = "rythme intensif 🚀, pense à souffler.";
    }

    // 4. Le résultat
    const motHeure = heures > 1 ? "heures" : "heure";
    const debut = champPrenom.value === "" ? "" : `${champPrenom.value}, `;
    resultat.textContent = `🔮 ${debut}${metier} · ${heures} ${motHeure} par semaine : ${rythme}`;
});
