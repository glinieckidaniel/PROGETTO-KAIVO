const form = document.getElementById('form-checkout');
const messaggio = document.getElementById('messaggio');

form.addEventListener('submit', evento => {
  evento.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const indirizzo = document.getElementById('indirizzo').value.trim();
  const cap = document.getElementById('cap').value.trim();
  const citta = document.getElementById('citta').value.trim();

  if (!nome || !indirizzo || !citta) {
    messaggio.textContent = 'Compila tutti i campi.';
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    messaggio.textContent = 'Scrivi un indirizzo email valido.';
    return;
  }

  if (!/^\d{5}$/.test(cap)) {
    messaggio.textContent = 'Il CAP deve avere 5 cifre.';
    return;
  }

  messaggio.textContent = '';
});
