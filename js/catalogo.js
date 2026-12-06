const griglia = document.getElementById('griglia');
const bottoni = document.querySelectorAll('.filtro');

let prodotti = [];
let categoria = 'Tutti';

function mostraProdotti(lista) {
  griglia.innerHTML = '';
  lista.forEach(prodotto => {
    const scheda = document.createElement('article');
    scheda.className = 'scheda';
    scheda.innerHTML = `
      <img src="${prodotto.immagine}" alt="${prodotto.nome}">
      <span class="scheda-categoria">${prodotto.categoria}</span>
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
  const lista = prodotti.filter(prodotto => categoria === 'Tutti' || prodotto.categoria === categoria);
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

fetch('../data/prodotti.json')
  .then(risposta => risposta.json())
  .then(dati => {
    prodotti = dati;
    aggiorna();
  });