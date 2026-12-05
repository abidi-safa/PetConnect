
var parametres = new URLSearchParams(window.location.search);
var id = Number(parametres.get("id"));

var animal = trouverAnimal(id);

var zone = document.getElementById("fiche");

if (animal === null) {

    zone.innerHTML =
        '<p class="vide">' +
        'Animal introuvable. ' +
        '<a href="animaux.html">Retour au catalogue</a>' +
        '</p>';

} else {

    afficherFiche();

}


function afficherFiche() {

    document.title = animal.nom + " – PetConnect";

    var boutonAdoption;

    if (animal.statut === "disponible") {

        boutonAdoption =
            '<a class="btn" href="adoption.html?id=' +
            animal.id +
            '">Demander l\'adoption</a>';

    } else {

        boutonAdoption =
            '<button class="btn" disabled>Déjà adopté</button>';

    }


    var texteFav = estFavori(animal.id)
        ? "♥ Retirer"
        : "♡ Favori";


    var miniatures = "";

    for (var v = 0; v < 3; v++) {

        miniatures +=
            '<button type="button" data-v="' + v +
            '" aria-label="Photo ' + (v + 1) + '">' +

            '<img src="' + photo(animal, v) + '" alt="">' +

            '</button>';

    }


    zone.innerHTML =

        '<div class="fiche-grille">' +

            '<div class="galerie">' +

                '<img id="photo-principale" src="' +
                photo(animal, 0) +
                '" alt="Photo de ' + animal.nom + '">' +

                '<div class="miniatures">' +
                    miniatures +
                '</div>' +

            '</div>' +

            '<div class="profil">' +

                '<h1>' + animal.nom + ' ' +
                badgeStatut(animal) +
                '</h1>' +

                '<dl>' +

                    '<dt>Espèce</dt>' +
                    '<dd>' + animal.espece +
                    ' (' + animal.race + ')</dd>' +

                    '<dt>Âge</dt>' +
                    '<dd>' + texteAge(animal.age) + '</dd>' +

                    '<dt>Taille</dt>' +
                    '<dd>' + animal.taille + '</dd>' +

                    '<dt>Sexe</dt>' +
                    '<dd>' + animal.sexe + '</dd>' +

                    '<dt>Localisation</dt>' +
                    '<dd>' + animal.lieu + '</dd>' +

                '</dl>' +

                '<h2>Tempérament</h2>' +
                '<p>' + animal.temperament + '</p>' +

                '<h2>Besoins particuliers</h2>' +
                '<p>' + animal.besoins + '</p>' +

                '<div class="actions">' +

                    boutonAdoption +

                    '<button class="btn sec fav" ' +
                    'data-id="' + animal.id + '" ' +
                    'aria-pressed="' + estFavori(animal.id) + '">' +
                    texteFav +
                    '</button>' +

                '</div>' +

            '</div>' +

        '</div>' +

        '<section class="procedure">' +

            '<h2>Comment se passe l\'adoption ?</h2>' +

            '<p>' +
            'Vous remplissez la demande, l\'association étudie ' +
            'votre dossier, puis vous rencontrez l\'animal avant ' +
            'de signer l\'engagement d\'adoption. ' +
            '(Procédure fictive pour ce projet.)' +
            '</p>' +

        '</section>';


    var boutons = document.querySelectorAll(".miniatures button");

    for (var i = 0; i < boutons.length; i++) {

        boutons[i].addEventListener("click", function () {

            var numero = Number(this.getAttribute("data-v"));

            document.getElementById("photo-principale").src =
                photo(animal, numero);

        });

    }

}
