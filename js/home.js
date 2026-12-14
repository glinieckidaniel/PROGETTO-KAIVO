const evidenza = document.getElementById('evidenza');
const scelti = ['miscelacasa', 'robustaintensa', 'bustinesingole', 'moka'];

fetch('../data/prodotti.json')
  .then(risposta => risposta.json())
  .then(prodotti => {
    prodotti
      .filter(prodotto => scelti.includes(prodotto.id))
      .forEach(prodotto => {
        evidenza.innerHTML += `
          <a class="prodotto" href="catalogo.html?cat=${prodotto.categoria}">
            <img src="${prodotto.immagine}" alt="${prodotto.nome}">
            <span class="occhiello">${prodotto.categoria}</span>
            <h3>${prodotto.nome}</h3>
            <b>${formattaPrezzo(prodotto.prezzo)}</b>
          </a>
        `;
      });
  });