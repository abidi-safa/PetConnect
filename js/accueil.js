var disponibles = [];
var adoptes = [];

for (var i = 0; i < ANIMAUX.length; i++) {
    if (ANIMAUX[i].statut === "disponible") {
        disponibles.push(ANIMAUX[i]);

    } else {
        adoptes.push(ANIMAUX[i]);
    }
}

/*Cette instruction crée un nouveau tableau appelé diapo */
var diapo = disponibles.slice(0, 4);

var position = 0;
var minuteur;


function afficherDiapo(numero) {
    if (diapo.length === 0) {
        document.getElementById("slide-leg").textContent =
            "Aucun animal disponible pour le moment.";

        return;
    }
    // Revenir à la dernière photo si on dépasse le début
    if (numero < 0) {
        numero = diapo.length - 1;
    }
    // Revenir à la première photo si on dépasse la fin
    if (numero >= diapo.length) {
        numero = 0;
    }
    position = numero;

    var animal = diapo[position];

    var image = document.getElementById("slide-img");

    image.src = photo(animal, 0);

    image.alt = "Photo de " + animal.nom;

    // Afficher la légende
    document.getElementById("slide-leg").textContent =
        animal.nom + " · " + animal.espece + " · " + animal.lieu;

}
function lancerDefilement() {
    clearInterval(minuteur);

    // Changer de photo toutes les 4 secondes
    if (diapo.length > 1) {
        minuteur = setInterval(function () {

            afficherDiapo(position + 1);

        }, 4000);
    }

}




document.getElementById("prev").addEventListener("click", function () {

    afficherDiapo(position - 1);

    lancerDefilement();

});


// Bouton : photo suivante
document.getElementById("next").addEventListener("click", function () {

    afficherDiapo(position + 1);

    lancerDefilement();

});


afficherDiapo(0);
lancerDefilement();

var vedettes = disponibles.slice(4, 7);

var html = "";


for (var j = 0; j < vedettes.length; j++) {
    html += carteAnimal(vedettes[j]);

}


document.getElementById("vedettes").innerHTML = html;


document.getElementById("n-dispo").textContent =
    disponibles.length;


document.getElementById("n-adop").textContent =
    adoptes.length;
