const form = document.getElementById('form-checkout');
const messaggio = document.getElementById('messaggio');

form.addEventListener('submit', evento => {
  evento.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const indirizzo = document.getElementById('indirizzo').value.trim();
  const citta = document.getElementById('citta').value.trim();

  if (!nome || !indirizzo || !citta) {
    messaggio.textContent = 'Compila tutti i campi.';
    return;
  }

  messaggio.textContent = '';
});
