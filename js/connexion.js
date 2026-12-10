(function () {
  const { emailValide } = window.Utils;
  const form = document.querySelector("#connexion");
  const email = form.querySelector("#identifiant");
  const motDePasse = form.querySelector("#mot-de-passe");
  const message = form.querySelector(".form-msg");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailOk = emailValide(email.value);
    const motDePasseOk = motDePasse.value.length > 0;
    email.setAttribute("aria-invalid", String(!emailOk));
    motDePasse.setAttribute("aria-invalid", String(!motDePasseOk));
    const ok = emailOk && motDePasseOk;
    message.className = `form-msg ${ok ? "is-ok" : "is-error"}`;
    message.textContent = ok
      ? "Connexion simulée. L'authentification réelle sera branchée pendant le cours."
      : !emailOk
        ? "Saisissez une adresse e-mail valide, par exemple prenom@domaine.fr."
        : "Saisissez votre mot de passe.";
    if (ok) form.reset();
    else (emailOk ? motDePasse : email).focus();
  });
})();
