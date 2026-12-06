(() => {
  const $ = (s) => document.querySelector(s);
  const form = $('.devis'), fen = $('.fenetre');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const alerte = $('.devis .alerte');
    let msg = '';
    if (!form.nom.value.trim()) msg = 'Indiquez votre nom.';
    else if (form.tel.value.replace(/\D/g, '').length < 9) msg = 'Indiquez un numéro de téléphone pour qu’on vous rappelle.';
    alerte.textContent = msg; alerte.hidden = !msg;
    if (msg) return;
    fen.hidden = false; $('.fenetre button').focus();
  });
  $('.fenetre button').addEventListener('click', () => { fen.hidden = true; });
  fen.addEventListener('click', (e) => { if (e.target === fen) fen.hidden = true; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fen.hidden = true; });
})();
