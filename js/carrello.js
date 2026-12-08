const lista = document.getElementById('lista');
function mostraCarrello() {
    const carrello = leggiCarrello();
    lista.innerHTML = '';
    if (carrello.length === 0) {
        lista.innerHTML = '<p class="vuoto">Il tuo carrello è vuoto. <a href="catalogo.html">Vai al catalogo</a ></p > ';
        return;
    }
    carrello.forEach((articolo, indice) => {
        const riga = document.createElement('div');
        riga.className = 'articolo';
        riga.innerHTML = `
      <img src="${articolo.immagine}" alt="${articolo.nome}">
      <div class="articolo-info">
        <h3>${articolo.nome}</h3>
        <span>${articolo.opzione}</span>
      </div>
      <div class="quantita">
        <button data-azione="meno" data-indice="${indice}">−</button>
        <span>${articolo.quantita}</span>
        <button data-azione="piu" data-indice="${indice}">+</button>
      </div>
      <b>${formattaPrezzo(articolo.prezzo * articolo.quantita)}</b>
      <button class="rimuovi" data-azione="rimuovi" data-indice="${indice}">Rimuovi</button>
    `;
        lista.appendChild(riga);
    });
}
lista.addEventListener('click', evento => {
    const bottone = evento.target.closest('button');
    if (!bottone) {
        return;
    }
    const carrello = leggiCarrello();
    const indice = Number(bottone.dataset.indice);
    const azione = bottone.dataset.azione;
    if (azione === 'piu') {
        carrello[indice].quantita++;
    }
    if (azione === 'meno') {
        carrello[indice].quantita--;
    }
    if (azione === 'rimuovi' || carrello[indice].quantita === 0) {
        carrello.splice(indice, 1);
    }
    salvaCarrello(carrello);
    mostraCarrello();
});
mostraCarrello();