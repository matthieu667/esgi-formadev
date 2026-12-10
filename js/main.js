/* Comportements communs : menu, panier, notifications, pages à créer. */
(function () {
  const CLE_PANIER = "formadev-panier";
  let memoire = [];

  function lirePanier() {
    try {
      const valeur = JSON.parse(localStorage.getItem(CLE_PANIER));
      return Array.isArray(valeur) ? valeur : memoire;
    } catch { return memoire; }
  }

  function ecrirePanier(panier) {
    memoire = panier;
    try { localStorage.setItem(CLE_PANIER, JSON.stringify(panier)); } catch { /* stockage indisponible */ }
  }

  let minuteur;
  function notifier(message) {
    const zone = document.querySelector(".toast");
    zone.textContent = message;
    zone.classList.add("is-visible");
    clearTimeout(minuteur);
    minuteur = setTimeout(() => zone.classList.remove("is-visible"), 4000);
  }

  function majCompteur() {
    const n = lirePanier().length;
    document.querySelectorAll("[data-cart-count]").forEach((el) => (el.textContent = n));
  }

  function ajouterAuPanier(id) {
    const formation = window.CATALOGUE.FORMATIONS.find((f) => f.id === id);
    if (!formation) return;
    const panier = lirePanier();
    if (panier.includes(id)) return notifier("Cette formation est déjà dans votre panier.");
    ecrirePanier([...panier, id]);
    majCompteur();
    notifier(`« ${formation.titre} » ajoutée au panier.`);
  }

  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  function fermerMenu() {
    nav.classList.remove("is-open");
    menu.setAttribute("aria-expanded", "false");
  }
  menu.addEventListener("click", () => {
    const ouvert = nav.classList.toggle("is-open");
    menu.setAttribute("aria-expanded", String(ouvert));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { fermerMenu(); menu.focus(); }
  });

  document.addEventListener("click", (e) => {
    const ajout = e.target.closest("[data-add]");
    if (ajout) ajouterAuPanier(ajout.dataset.add);

    const aCreer = e.target.closest("[data-todo]");
    if (aCreer) {
      e.preventDefault();
      notifier(`Page « ${aCreer.dataset.todo} » : à créer pendant le cours.`);
    }
    if (e.target.closest(".nav a")) fermerMenu();
  });

  window.addEventListener("storage", majCompteur);
  majCompteur();
  window.Panier = { lire: lirePanier, ecrire: ecrirePanier, majCompteur, notifier };
})();
