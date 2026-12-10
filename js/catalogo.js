const griglia = document.getElementById('griglia');
const bottoni = document.querySelectorAll('.filtro');
const ricerca = document.getElementById('ricerca');
const ordine = document.getElementById('ordine');

let prodotti = [];
let categoria = 'Tutti';

function mostraProdotti(lista) {
  griglia.innerHTML = '';

  if (lista.length === 0) {
    griglia.innerHTML = '<p class="vuoto">Nessun prodotto trovato.</p>';
    return;
  }

  lista.forEach(prodotto => {
    const scheda = document.createElement('article');
    scheda.className = 'scheda';
    scheda.innerHTML = `
      <img src="${prodotto.immagine}" alt="${prodotto.nome}">
      <span class="scheda-categoria">${prodotto.categoria}</span>
      ${prodotto.disponibile ? '' : '<span class="esaurito">Non disponibile</span>'}
      <h3>${prodotto.nome}</h3>
      <p>${prodotto.descrizione}</p>
      <div class="scheda-fondo">
        <b>${prodotto.prezzo.toFixed(2).replace('.', ',')} €</b>
        <span>${prodotto.formato}</span>
      </div>
    `;
    griglia.appendChild(scheda);
  });
}

function aggiorna() {
  const testo = ricerca.value.trim().toLowerCase();
  const lista = prodotti
    .filter(prodotto => categoria === 'Tutti' || prodotto.categoria === categoria)
    .filter(prodotto => prodotto.nome.toLowerCase().includes(testo));

  if (ordine.value === 'crescente') {
    lista.sort((a, b) => a.prezzo - b.prezzo);
  }
  if (ordine.value === 'decrescente') {
    lista.sort((a, b) => b.prezzo - a.prezzo);
  }

  mostraProdotti(lista);
}

bottoni.forEach(bottone => {
  bottone.addEventListener('click', () => {
    bottoni.forEach(b => b.classList.remove('attivo'));
    bottone.classList.add('attivo');
    categoria = bottone.dataset.categoria;
    aggiorna();
  });
});

ricerca.addEventListener('input', aggiorna);
ordine.addEventListener('change', aggiorna);

fetch('../data/prodotti.json')
  .then(risposta => risposta.json())
  .then(dati => {
    prodotti = dati;
    aggiorna();
  });