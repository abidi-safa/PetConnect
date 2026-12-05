
// ===== animaux.js : catalogue des animaux =====


// ==========================================
// 1. FILTRER LES ANIMAUX PAR AGE
// ==========================================

function ageCorrespond(age, choix) {

    if (choix === "bebe") {
        return age < 1;
    }

    else if (choix === "jeune") {
        return age >= 1 && age <= 3;
    }

    else if (choix === "adulte") {
        return age >= 4 && age <= 7;
    }

    else if (choix === "senior") {
        return age >= 8;
    }

    else {
        return true;
    }
}


// ==========================================
// 2. AFFICHER LES ANIMAUX
// ==========================================

function afficherAnimaux() {

    // Récupérer les valeurs des filtres

    var recherche = document.getElementById("q").value.toLowerCase();

    var espece = document.getElementById("espece").value;

    var age = document.getElementById("age").value;

    var taille = document.getElementById("taille").value;

    var dispo = document.getElementById("dispo").value;

    var tri = document.getElementById("tri").value;


    // Tableau qui contient les animaux correspondants

    var resultat = [];


    // Parcourir tous les animaux

    for (var i = 0; i < ANIMAUX.length; i++) {

        var animal = ANIMAUX[i];

        var garder = true;


        // Vérifier le nom

        if (recherche !== "" &&
            animal.nom.toLowerCase().indexOf(recherche) === -1) {

            garder = false;
        }


        // Vérifier l'espèce

        if (espece !== "" && animal.espece !== espece) {

            garder = false;
        }


        // Vérifier l'âge

        if (ageCorrespond(animal.age, age) === false) {

            garder = false;
        }


        // Vérifier la taille

        if (taille !== "" && animal.taille !== taille) {

            garder = false;
        }


        // Vérifier la disponibilité

        if (dispo !== "" && animal.statut !== dispo) {

            garder = false;
        }


        // Ajouter l'animal s'il respecte tous les filtres

        if (garder === true) {

            resultat.push(animal);
        }

    }


    // ==========================================
    // 3. TRIER LES ANIMAUX PAR AGE
    // ==========================================

    if (tri === "asc") {

        resultat.sort(function (a, b) {
            return a.age - b.age;
        });

    }

    else if (tri === "desc") {

        resultat.sort(function (a, b) {
            return b.age - a.age;
        });

    }


    // ==========================================
    // 4. AFFICHER LES CARTES
    // ==========================================

    var html = "";

    for (var j = 0; j < resultat.length; j++) {

        html = html + carteAnimal(resultat[j]);

    }

    document.getElementById("liste").innerHTML = html;


    // ==========================================
    // 5. AFFICHER LE NOMBRE DE RESULTATS
    // ==========================================

    if (resultat.length === 0) {

        document.getElementById("vide").hidden = false;

        document.getElementById("compteur").textContent = "";

    }

    else {

        document.getElementById("vide").hidden = true;

        document.getElementById("compteur").textContent =
            resultat.length + " animal(aux) trouvé(s)";

    }

}


// ==========================================
// 6. DETECTER LES CHANGEMENTS DES FILTRES
// ==========================================

var champs = ["q", "espece", "age", "taille", "dispo", "tri"];

for (var k = 0; k < champs.length; k++) {

    document.getElementById(champs[k]).addEventListener("input", function () {

        afficherAnimaux();

    });

}


// ==========================================
// 7. BOUTON REINITIALISER
// ==========================================

document.getElementById("reset").addEventListener("click", function () {

    setTimeout(function () {

        afficherAnimaux();

    }, 0);

});


// Afficher tous les animaux au début

afficherAnimaux();
