(function () {
  const { validerContact } = window.Utils;
  const form = document.querySelector("#contact");
  const message = form.querySelector("#contact-msg");
  const champs = ["nom", "email", "message"];

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const valeurs = Object.fromEntries(champs.map((c) => [c, form.elements[c].value]));
    const erreurs = validerContact(valeurs);
    for (const c of champs) {
      form.elements[c].setAttribute("aria-invalid", String(Boolean(erreurs[c])));
      form.querySelector(`#${c}-erreur`).textContent = erreurs[c] ?? "";
    }
    const premiere = champs.find((c) => erreurs[c]);
    message.className = `form-msg ${premiere ? "is-error" : "is-ok"}`;
    message.textContent = premiere
      ? "Corrigez les champs signalés pour envoyer votre message."
      : `Merci ${valeurs.nom.trim()}, votre message a bien été envoyé (envoi simulé).`;
    if (premiere) form.elements[premiere].focus();
    else form.reset();
  });
})();
