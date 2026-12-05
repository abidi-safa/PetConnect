


function afficherFavoris() {

    var html = "";
    var nombre = 0;

    // Parcourir tous les animaux
    for (var i = 0; i < ANIMAUX.length; i++) {

        // Vérifier si l'animal est dans les favoris
        if (estFavori(ANIMAUX[i].id)) {

            // Ajouter sa carte HTML
            html = html + carteAnimal(ANIMAUX[i]);

            nombre = nombre + 1;
        }
    }

    // Afficher les cartes
    document.getElementById("liste").innerHTML = html;

    // Afficher le message si aucun favori
    if (nombre === 0) {
        document.getElementById("vide").hidden = false;
    } else {
        document.getElementById("vide").hidden = true;
    }
}


// Appeler la fonction pour afficher les favoris
afficherFavoris();


// Actualiser la liste lorsqu'un favori est modifié
document.addEventListener("favchange", function () {
    afficherFavoris();
});


// ==========================================
// 2. QUESTIONS FRÉQUENTES (FAQ)
// ==========================================

// Récupérer tous les boutons des questions
var questions = document.querySelectorAll(".faq-q");

// Parcourir les questions
for (var i = 0; i < questions.length; i++) {

    // Ajouter un événement au clic
    questions[i].addEventListener("click", function () {

        // Récupérer l'identifiant de la réponse
        var id = this.getAttribute("aria-controls");

        // Récupérer la réponse correspondante
        var reponse = document.getElementById(id);

        // Vérifier si la réponse est cachée
        if (reponse.hidden === true) {

            // Afficher la réponse
            reponse.hidden = false;

            this.setAttribute("aria-expanded", "true");

        } else {

            // Cacher la réponse
            reponse.hidden = true;

            this.setAttribute("aria-expanded", "false");

        }

    });
}


// ==========================================
// 3. FORMULAIRE DE CONTACT
// ==========================================

// Récupérer le formulaire
var formContact = document.getElementById("form-contact");

// Détecter l'envoi du formulaire
formContact.addEventListener("submit", function (e) {

    // Empêcher le rechargement de la page
    e.preventDefault();

    var ok = true;


    // Vérifier le nom
    if (verifierChamp(
        "nom",
        valeur("nom").length >= 3,
        "Saisissez votre nom (3 caractères minimum)."
    ) === false) {

        ok = false;
    }


    // Vérifier l'email
    if (verifierChamp(
        "email",
        emailValide(valeur("email")),
        "Adresse email invalide (exemple : nom@mail.com)."
    ) === false) {

        ok = false;
    }


    // Vérifier le sujet
    if (verifierChamp(
        "sujet",
        valeur("sujet").length >= 3,
        "Indiquez un sujet."
    ) === false) {

        ok = false;
    }


    // Vérifier le message
    if (verifierChamp(
        "message",
        valeur("message").length >= 15,
        "Votre message doit contenir au moins 15 caractères."
    ) === false) {

        ok = false;
    }


    // Vérifier le résultat
    if (ok === false) {

        // Placer le curseur sur la première erreur
        focusPremiereErreur();

    } else {

        // Masquer le formulaire
        formContact.hidden = true;

        // Afficher le message de confirmation
        document.getElementById("contact-ok").hidden = false;

    }

});
