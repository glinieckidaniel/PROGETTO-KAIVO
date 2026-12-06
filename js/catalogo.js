const griglia = document.getElementById('griglia');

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

fetch('../data/prodotti.json')
  .then(risposta => risposta.json())
  .then(prodotti => mostraProdotti(prodotti));