function leggiCarrello() {
return JSON.parse(localStorage.getItem('carrello')) || [];
}
function salvaCarrello(carrello) {
localStorage.setItem('carrello', JSON.stringify(carrello));
aggiornaBadge();
}
function aggiornaBadge() {
  const quantita = leggiCarrello().reduce((somma, articolo) => somma + articolo.quantita, 0);
  document.getElementById('badge').textContent = quantita;
}
function aggiungiAlCarrello(prodotto, opzione) {
  const carrello = leggiCarrello();
  const presente = carrello.find(articolo => articolo.id === prodotto.id && articolo.opzione === 
opzione);
  if (presente) {
    presente.quantita++;
  } else {
    carrello.push({
      id: prodotto.id,
      nome: prodotto.nome,
      prezzo: prodotto.prezzo,
      immagine: prodotto.immagine,
      opzione: opzione,
      quantita: 1
    });
  }
  salvaCarrello(carrello);
}
function formattaPrezzo(numero) {
  return numero.toFixed(2).replace('.', ',') + ' €';
}
function calcolaTotali(carrello) {
  const subtotale = carrello.reduce((somma, articolo) => somma + articolo.prezzo * 
articolo.quantita, 0);
  const spedizione = subtotale === 0 || subtotale >= 50 ? 0 : 4.9;
  return { subtotale, spedizione, totale: subtotale + spedizione };
}
aggiornaBadge();

function segnaErrore(campo, testo) {
  campo.classList.add('sbagliato');
  if (campo.tagName === 'SELECT') {
    campo.options[0].textContent = testo;
  } else {
    campo.value = '';
    campo.placeholder = testo;
  }
}

function togliErrore(campo) {
  campo.classList.remove('sbagliato');
  if (campo.tagName === 'SELECT') {
    campo.options[0].textContent = 'Scegli';
  } else {
    campo.placeholder = '';
  }
}

document.addEventListener('input', evento => {
  if (evento.target.classList.contains('sbagliato')) {
    togliErrore(evento.target);
  }
});

document.addEventListener('reset', evento => {
  evento.target.querySelectorAll('.sbagliato').forEach(togliErrore);
});
