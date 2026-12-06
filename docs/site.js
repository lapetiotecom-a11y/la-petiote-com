// Coordonnées utilisées par le formulaire de contact.
// Remplacez l'adresse ci-dessous par la vôtre.
var EMAIL_CONTACT = "contact@exemple.fr";

// Liens des icônes réseaux sociaux du pied de page (toutes les pages).
// Remplacez "#linkedin", "#instagram" et "#facebook" par les vraies adresses,
// par exemple "https://www.instagram.com/lapetiotecom/".
var RESEAUX = {
  linkedin: "#linkedin",
  instagram: "#instagram",
  facebook: "#facebook"
};

document.querySelectorAll("[data-reseau]").forEach(function (a) {
  var url = RESEAUX[a.getAttribute("data-reseau")];
  if (url) a.href = url;
});

// Menu déroulant « Les services » : survol sur ordinateur, clic/toucher partout, Échap pour fermer.
document.querySelectorAll(".menu-deroulant").forEach(function (menu) {
  var bouton = menu.querySelector(".menu-bouton");
  var parSurvol = false;
  var survol = window.matchMedia("(hover: hover)").matches;

  function ouvrir(etat) {
    menu.classList.toggle("ouvert", etat);
    bouton.setAttribute("aria-expanded", etat ? "true" : "false");
  }

  bouton.addEventListener("click", function () {
    if (parSurvol) { parSurvol = false; ouvrir(true); return; }
    ouvrir(!menu.classList.contains("ouvert"));
  });
  if (survol) {
    menu.addEventListener("mouseenter", function () {
      if (!menu.classList.contains("ouvert")) { parSurvol = true; ouvrir(true); }
    });
    menu.addEventListener("mouseleave", function () { parSurvol = false; ouvrir(false); });
  }
  menu.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("ouvert")) {
      ouvrir(false);
      bouton.focus();
    }
  });
  menu.addEventListener("focusout", function (e) {
    if (!menu.contains(e.relatedTarget)) ouvrir(false);
  });
  document.addEventListener("click", function (e) {
    if (!menu.contains(e.target)) ouvrir(false);
  });
});

// Galerie photos : on peut aussi la faire glisser à la souris.
document.querySelectorAll(".galerie").forEach(function (g) {
  var depart = null, scrollDepart = 0;
  g.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse") return;
    depart = e.clientX; scrollDepart = g.scrollLeft;
  });
  window.addEventListener("pointermove", function (e) {
    if (depart === null) return;
    var dx = e.clientX - depart;
    if (Math.abs(dx) > 3) g.classList.add("glisse");
    g.scrollLeft = scrollDepart - dx;
  });
  window.addEventListener("pointerup", function () {
    if (depart === null) return;
    depart = null;
    g.classList.remove("glisse"); // l'accroche (scroll-snap) reprend la main
  });
});

// Cartes « Vous vous reconnaissez si… » : un clic retourne la carte.
document.querySelectorAll("button.flip").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var on = btn.classList.toggle("is-on");
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  });
});

// Formulaire de contact : ouvre la messagerie du visiteur avec le message prérempli.
var form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements;
    var besoin = f.besoin && f.besoin.selectedIndex > 0 ? f.besoin.value : "";
    var sujet = "Demande de contact" + (besoin ? " — " + besoin : "");
    var corps =
      "Nom : " + f.nom.value + "\n" +
      "Entreprise : " + f.entreprise.value + "\n" +
      "E-mail : " + f.email.value + "\n" +
      "Téléphone : " + f.tel.value + "\n" +
      "Besoin : " + besoin + "\n\n" +
      f.message.value;
    window.location.href =
      "mailto:" + EMAIL_CONTACT +
      "?subject=" + encodeURIComponent(sujet) +
      "&body=" + encodeURIComponent(corps);
  });
}

// Liens « rendez-vous » : complète l'adresse e-mail.
document.querySelectorAll('a[href^="mailto:?"]').forEach(function (a) {
  a.href = a.href.replace("mailto:?", "mailto:" + EMAIL_CONTACT + "?");
});
