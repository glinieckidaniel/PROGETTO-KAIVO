const griglia = document.getElementById('griglia');
const bottoni = document.querySelectorAll('.filtro');
const ricerca = document.getElementById('ricerca');
const ordine = document.getElementById('ordine');

let prodotti = [];
let categoria = new URLSearchParams(location.search).get('cat') || 'Tutti';
bottoni.forEach(bottone => {
  bottone.classList.toggle('attivo', bottone.dataset.categoria === categoria);
});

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
    scheda.addEventListener('click', () => apriModale(prodotto));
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

const velo = document.getElementById('velo');
const modale = document.getElementById('modale');

function apriModale(prodotto) {
  const opzioni = prodotto.opzioni.map(opzione => `<option>${opzione}</option>`).join('');
  modale.innerHTML = `
    <button class="chiudi" id="chiudi">×</button>
    <img src="${prodotto.immagine}" alt="${prodotto.nome}">
    <div class="modale-info">
      <span class="scheda-categoria">${prodotto.categoria}</span>
      <h2>${prodotto.nome}</h2>
      <p>${prodotto.descrizione}</p>
      <p>Formato: ${prodotto.formato}</p>
      ${opzioni ? `<label for="opzione">Macinatura</label><select id="opzione">${opzioni}</select>` : ''}
      <b>${formattaPrezzo(prodotto.prezzo)}</b>
      <button class="bt" id="aggiungi" ${prodotto.disponibile ? '' : 'disabled'}>
        ${prodotto.disponibile ? 'Aggiungi al carrello' : 'Non disponibile'}
      </button>
      <p class="aggiunto" id="aggiunto"></p>
    </div>
  `;
  velo.classList.add('aperto');
  document.getElementById('chiudi').addEventListener('click', chiudiModale);
    document.getElementById('aggiungi').addEventListener('click', () => {
    const scelta = document.getElementById('opzione');
    aggiungiAlCarrello(prodotto, scelta ? scelta.value : '');
    document.getElementById('aggiunto').textContent = 'Aggiunto al carrello!';
  });
}

function chiudiModale() {
  velo.classList.remove('aperto');
}

velo.addEventListener('click', evento => {
  if (evento.target === velo) {
    chiudiModale();
  }
});

document.addEventListener('keydown', evento => {
  if (evento.key === 'Escape') {
    chiudiModale();
  }
});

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