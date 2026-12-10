(function () {
  const { FORMATIONS } = window.CATALOGUE;
  const { formaterPrix, formaterDuree, totalPanier } = window.Utils;
  const { lire, ecrire, majCompteur, notifier } = window.Panier;
  const $ = (s) => document.querySelector(s);
  const liste = $("#panier-liste");

  const ligne = (f) => `
    <li class="cart-item" data-testid="ligne-panier">
      <div class="cover cover--${f.couleur}" aria-hidden="true">${f.sigle.replace(/</g, "&lt;")}</div>
      <div>
        <h3><a href="formation.html?id=${f.id}">${f.titre}</a></h3>
        <p>${f.niveau} · ${formaterDuree(f.heures)}</p>
      </div>
      <div class="cart-item__actions">
        <span class="price">${formaterPrix(f.prix)}</span>
        <button class="btn btn--plain btn--sm" type="button" data-remove="${f.id}">Retirer<span class="sr-only"> ${f.titre} du panier</span></button>
      </div>
    </li>`;

  function afficher() {
    const ids = lire();
    const formations = ids.map((id) => FORMATIONS.find((f) => f.id === id)).filter(Boolean);
    liste.innerHTML = formations.map(ligne).join("");
    $("#panier").hidden = formations.length === 0;
    $("#panier-vide").hidden = formations.length > 0;
    $("#panier-nombre").textContent = formations.length;
    $("#panier-total").textContent = formaterPrix(totalPanier(ids, FORMATIONS));
    majCompteur();
  }

  liste.addEventListener("click", (e) => {
    const bouton = e.target.closest("[data-remove]");
    if (!bouton) return;
    const formation = FORMATIONS.find((f) => f.id === bouton.dataset.remove);
    ecrire(lire().filter((id) => id !== bouton.dataset.remove));
    afficher();
    notifier(`« ${formation.titre} » retirée du panier.`);
    (liste.querySelector("[data-remove]") ?? $("#panier-vide .btn")).focus();
  });

  $("#commander").addEventListener("click", () => {
    notifier("Commande simulée : aucune formation n'est réellement vendue.");
  });

  window.addEventListener("storage", afficher);
  afficher();
})();
