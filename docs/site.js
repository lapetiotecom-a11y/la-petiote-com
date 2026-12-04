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
