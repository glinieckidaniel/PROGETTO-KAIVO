const form = document.getElementById('form-checkout');
const messaggio = document.getElementById('messaggio');

const totaleOrdine = document.getElementById('totale-ordine');
function mostraTotale() {
  totaleOrdine.textContent = formattaPrezzo(calcolaTotali(leggiCarrello()).totale)
}

mostraTotale();

function mostra(testo, tipo) {
  messaggio.textContent = testo;
  messaggio.className = 'messaggio ' + tipo;
}

form.addEventListener('submit', evento => {
  evento.preventDefault();
  if (leggiCarrello().length === 0) {
    mostra('Il carrello è vuoto: aggiungi almeno un prodotto.', 'errore');
    return;
  }

  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const indirizzo = document.getElementById('indirizzo').value.trim();
  const cap = document.getElementById('cap').value.trim();
  const citta = document.getElementById('citta').value.trim();
  const pagamento = document.getElementById('pagamento').value;

  if (!nome || !indirizzo || !citta) {
    mostra('Compila tutti i campi.', 'errore');
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    mostra('Scrivi un indirizzo email valido.', 'errore');
    return;
  }

  if (!/^\d{5}$/.test(cap)) {
    mostra('Il CAP deve avere 5 cifre.', 'errore');
    return;
  }

  if (!pagamento) {
    mostra('Scegli un metodo di pagamento.', 'errore');
    return;
  }

  mostra('Ordine confermato! Grazie per aver scelto KAIVO.', 'ok');
  form.reset();
  salvaCarrello([]);
  mostraTotale();
});
