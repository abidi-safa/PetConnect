// 1. Récupérer les éléments HTML

var formulaire = document.getElementById("form-adoption");
var recap = document.getElementById("recap");

var donnees = {};

// Remplir la liste des animaux disponibles

var liste = '<option value="">Choisir un animal</option>';

for (var i = 0; i < ANIMAUX.length; i++) {

    var animal = ANIMAUX[i];

    if (animal.statut === "disponible") {

        liste += '<option value="' + animal.id + '">';
        liste += animal.nom + ' (' + animal.espece + ')';
        liste += '</option>';

    }

}

document.getElementById("animal").innerHTML = liste;


// Si l'utilisateur vient d'une fiche animal,
// on sélectionne automatiquement cet animal.

var parametres = new URLSearchParams(window.location.search);
var id = parametres.get("id");

if (id !== null) {
    document.getElementById("animal").value = id;
}


// ==========================================
// 3. Vérifier les informations du formulaire
// ==========================================

function formulaireValide() {

    var ok = true;

    if (!verifierChamp("animal", valeur("animal") !== "",
        "Choisissez un animal.")) {
        ok = false;
    }

    if (!verifierChamp("nom", valeur("nom").length >= 3,
        "Nom trop court.")) {
        ok = false;
    }

    if (!verifierChamp("email", emailValide(valeur("email")),
        "Email invalide.")) {
        ok = false;
    }

    if (!verifierChamp("tel", telephoneValide(valeur("tel")),
        "Téléphone invalide.")) {
        ok = false;
    }

    if (!verifierChamp("logement", valeur("logement") !== "",
        "Choisissez votre logement.")) {
        ok = false;
    }

    if (!verifierChamp("exp", valeur("exp") !== "",
        "Choisissez votre expérience.")) {
        ok = false;
    }

    if (!verifierChamp("motivation", valeur("motivation").length >= 30,
        "30 caractères minimum.")) {
        ok = false;
    }

    if (!verifierChamp("engage",
        document.getElementById("engage").checked,
        "Vous devez accepter l'engagement.")) {
        ok = false;
    }

    if (ok === false) {
        focusPremiereErreur();
    }

    return ok;
}


// ==========================================
// 4. Afficher le récapitulatif
// ==========================================

formulaire.addEventListener("submit", function(e) {

    e.preventDefault();

    if (formulaireValide() === false) {
        return;
    }

    // Récupérer les informations saisies

    donnees.animal = Number(valeur("animal"));
    donnees.nom = valeur("nom");
    donnees.email = valeur("email");
    donnees.tel = valeur("tel");
    donnees.logement = valeur("logement");
    donnees.experience = valeur("exp");
    donnees.motivation = valeur("motivation");


    // Préparer le récapitulatif

    var animalChoisi = trouverAnimal(donnees.animal);

    document.getElementById("recap-liste").innerHTML =

        "<dt>Animal</dt><dd>" + animalChoisi.nom + "</dd>" +

        "<dt>Nom</dt><dd>" + donnees.nom + "</dd>" +

        "<dt>Email</dt><dd>" + donnees.email + "</dd>" +

        "<dt>Téléphone</dt><dd>" + donnees.tel + "</dd>" +

        "<dt>Logement</dt><dd>" + donnees.logement + "</dd>" +

        "<dt>Expérience</dt><dd>" + donnees.experience + "</dd>" +

        "<dt>Motivation</dt><dd>" + donnees.motivation + "</dd>";


    // Cacher le formulaire et afficher le récapitulatif

    formulaire.hidden = true;
    recap.hidden = false;

});


// ==========================================
// 5. Bouton Modifier
// ==========================================

document.getElementById("modifier").addEventListener("click", function() {

    recap.hidden = true;
    formulaire.hidden = false;

});


// ==========================================
// 6. Enregistrer la demande
// ==========================================

document.getElementById("enregistrer").addEventListener("click", function() {

    // Générer une référence

    var reference = "PC-" + Date.now();


    // Ajouter la référence aux données

    donnees.reference = reference;


    // Récupérer les anciennes demandes

    var demandes = JSON.parse(localStorage.getItem("pc_demandes") || "[]");


    // Ajouter la nouvelle demande

    demandes.push(donnees);


    // Sauvegarder dans le navigateur

    localStorage.setItem("pc_demandes", JSON.stringify(demandes));


    // Afficher la confirmation

    recap.hidden = true;

    document.getElementById("reference").textContent = reference;

    document.getElementById("confirmation").hidden = false;

});
