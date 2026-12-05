// ===== commun.js : fonctions utilisées par toutes les pages =====

var page = document.body.getAttribute("data-page");

// ---------- 1. Favoris (sauvegardés dans le LocalStorage) ----------
function lireFavoris() {
  var texte = localStorage.getItem("pc_favs");
  if (texte === null) {
    return [];
  }
  return JSON.parse(texte);
}

function estFavori(id) {
  return lireFavoris().indexOf(id) !== -1;
}

function basculerFavori(id) {
  var favoris = lireFavoris();
  var position = favoris.indexOf(id);
  if (position === -1) {
    favoris.push(id);        // pas encore favori : on l'ajoute
  } else {
    favoris.splice(position, 1);   // déjà favori : on le retire
  }
  localStorage.setItem("pc_favs", JSON.stringify(favoris));
}

// ---------- 2. Photos ----------
// Si l'animal a un champ "photos" dans data.js, on l'utilise. Sinon, photo en ligne selon l'espèce.
function photo(animal, numero) {
  if (animal.photos) {
    return animal.photos[numero % animal.photos.length];
  }
  var mot = "dog";
  if (animal.espece === "Chat") mot = "cat";
  if (animal.espece === "Lapin") mot = "rabbit";
  return "https://loremflickr.com/640/480/" + mot + "?lock=" + (animal.id * 3 + numero);
}

// Image de secours si une photo en ligne ne se charge pas
function photoSecours() {
  var svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='#FBE3CF'/><g fill='#4A2C5A' opacity='.35'><ellipse cx='150' cy='120' rx='18' ry='24'/><ellipse cx='195' cy='95' rx='18' ry='26'/><ellipse cx='245' cy='95' rx='18' ry='26'/><ellipse cx='290' cy='120' rx='18' ry='24'/><path d='M220 140c-45 0-75 35-60 65 12 22 40 15 60 15s48 7 60-15c15-30-15-65-60-65z'/></g></svg>";
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

document.addEventListener("error", function (e) {
  if (e.target.tagName === "IMG" && e.target.src.indexOf("http") === 0) {
    e.target.src = photoSecours();
  }
}, true);

// ---------- 3. Petites fonctions utiles ----------
function trouverAnimal(id) {
  for (var i = 0; i < ANIMAUX.length; i++) {
    if (ANIMAUX[i].id === id) {
      return ANIMAUX[i];
    }
  }
  return null;
}

function texteAge(age) {
  if (age < 1) return "Moins d'un an";
  if (age === 1) return "1 an";
  return age + " ans";
}

function badgeStatut(animal) {
  if (animal.statut === "disponible") {
    return '<span class="badge ok">Disponible</span>';
  }
  return '<span class="badge ko">Adopté</span>';
}

// Construit le HTML d'une carte d'animal (utilisée dans accueil, catalogue et favoris)
function carteAnimal(animal) {
  var texteFav = estFavori(animal.id) ? "♥ Retirer" : "♡ Favori";
  return '<article class="carte">' +
    '<img src="' + photo(animal, 0) + '" alt="Photo de ' + animal.nom + '">' +
    '<div class="carte-corps">' +
      '<h3>' + animal.nom + ' ' + badgeStatut(animal) + '</h3>' +
      '<p class="meta">' + animal.espece + ' · ' + texteAge(animal.age) + ' · ' + animal.taille + ' · ' + animal.sexe + ' · ' + animal.lieu + '</p>' +
      '<div class="actions">' +
        '<a class="btn petit" href="fiche.html?id=' + animal.id + '">Voir la fiche</a>' +
        '<button class="btn petit sec fav" data-id="' + animal.id + '" aria-pressed="' + estFavori(animal.id) + '">' + texteFav + '</button>' +
      '</div>' +
    '</div></article>';
}

// ---------- 4. Menu mobile et lien de la page active ----------
var boutonMenu = document.querySelector(".burger");
boutonMenu.addEventListener("click", function () {
  var menu = document.getElementById("menu");
  menu.classList.toggle("ouvert");
  boutonMenu.setAttribute("aria-expanded", menu.classList.contains("ouvert"));
});

var liensMenu = document.querySelectorAll("#menu a");
for (var i = 0; i < liensMenu.length; i++) {
  if (liensMenu[i].getAttribute("data-p") === page) {
    liensMenu[i].setAttribute("aria-current", "page");
  }
}

// ---------- 5. Clic sur un bouton « Favori » (toutes les pages) ----------
document.addEventListener("click", function (e) {
  var bouton = e.target.closest(".fav");
  if (bouton === null) {
    return;
  }
  var id = Number(bouton.getAttribute("data-id"));
  basculerFavori(id);
  document.dispatchEvent(new Event("favchange"));   // la page « favoris » s'en sert pour se réafficher
  if (estFavori(id)) {
    bouton.textContent = "♥ Retirer";
    bouton.setAttribute("aria-pressed", "true");
  } else {
    bouton.textContent = "♡ Favori";
    bouton.setAttribute("aria-pressed", "false");
  }
});

// ---------- 6. Validation des formulaires ----------
function valeur(id) {
  return document.getElementById(id).value.trim();
}

// Affiche ou efface le message d'erreur d'un champ. Retourne true si le champ est valide.
function verifierChamp(id, estValide, message) {
  var champ = document.getElementById(id);
  var zoneErreur = document.getElementById("err-" + id);
  if (estValide) {
    zoneErreur.textContent = "";
    champ.setAttribute("aria-invalid", "false");
  } else {
    zoneErreur.textContent = message;
    champ.setAttribute("aria-invalid", "true");
  }
  return estValide;
}

function emailValide(texte) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(texte);
}

function telephoneValide(texte) {
  return /^(\+216\s?)?\d{2}\s?\d{3}\s?\d{3}$/.test(texte);   // 8 chiffres, ex. 20 123 456
}

function focusPremiereErreur() {
  var champ = document.querySelector("[aria-invalid=true]");
  if (champ !== null) {
    champ.focus();
  }
}
