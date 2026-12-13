const form = document.getElementById('form-checkout');
const messaggio = document.getElementById('messaggio');
const conferma = document.getElementById('conferma');
const testoConferma = document.getElementById('testo-conferma');
const riepilogoOrdine = document.getElementById('riepilogo-ordine');

const totaleOrdine = document.getElementById('totale-ordine');
function mostraTotale() {
  totaleOrdine.textContent = formattaPrezzo(calcolaTotali(leggiCarrello()).totale)
}

mostraTotale();

form.addEventListener('submit', evento => {
  evento.preventDefault();
  messaggio.textContent = '';

  if (leggiCarrello().length === 0) {
    messaggio.textContent = 'Il carrello è vuoto: aggiungi almeno un prodotto.';
    return;
  }

  const campoNome = document.getElementById('nome');
  const campoEmail = document.getElementById('email');
  const campoIndirizzo = document.getElementById('indirizzo');
  const campoCap = document.getElementById('cap');
  const campoCitta = document.getElementById('citta');
  const campoPagamento = document.getElementById('pagamento');

  const nome = campoNome.value.trim();
  const email = campoEmail.value.trim();
  let giusto = true;

  if (!nome) {
    segnaErrore(campoNome, 'Errore! Scrivi nome e cognome');
    giusto = false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    segnaErrore(campoEmail, 'Errore! Email non valida');
    giusto = false;
  }

  if (!campoIndirizzo.value.trim()) {
    segnaErrore(campoIndirizzo, 'Errore! Scrivi l\'indirizzo');
    giusto = false;
  }

  if (!/^\d{5}$/.test(campoCap.value.trim())) {
    segnaErrore(campoCap, 'Errore! 5 cifre');
    giusto = false;
  }

  if (!campoCitta.value.trim()) {
    segnaErrore(campoCitta, 'Errore! Scrivi la città');
    giusto = false;
  }

  if (!campoPagamento.value) {
    segnaErrore(campoPagamento, 'Errore! Scegli il pagamento');
    giusto = false;
  }

  if (!giusto) {
    return;
  }

  const primoNome = nome.split(' ')[0];
  const nomeGiusto = primoNome.charAt(0).toUpperCase() + primoNome.slice(1);
  testoConferma.textContent = 'Grazie ' + nomeGiusto + '! Ti abbiamo mandato il riepilogo a ' + email + '.';

  const carrello = leggiCarrello();
  const totali = calcolaTotali(carrello);
  let righe = '';
  carrello.forEach(articolo => {
    righe += `
      <li>
        <span>${articolo.quantita} × ${articolo.nome} <small>${articolo.opzione}</small></span>
        <b>${formattaPrezzo(articolo.prezzo * articolo.quantita)}</b>
      </li>`;
  });

  riepilogoOrdine.innerHTML = `
    <ul>${righe}</ul>
    <p><span>Spedizione</span><b>${totali.spedizione === 0 ? 'Gratis' : formattaPrezzo(totali.spedizione)}</b></p>
    <p class="riga-totale"><span>Totale</span><b>${formattaPrezzo(totali.totale)}</b></p>
    <p class="dove">
      Spedito a ${campoIndirizzo.value.trim()}, ${campoCap.value.trim()} ${campoCitta.value.trim()}<br>
      Pagamento: ${campoPagamento.options[campoPagamento.selectedIndex].text}
    </p>`;

  conferma.showModal();
  form.reset();
  salvaCarrello([]);
  mostraTotale();
});
