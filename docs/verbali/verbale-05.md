# Verbale n. 5

**Data:** 13 dicembre 2026

## 1. Presenti

| Membro | Presente |
|---|---|
| Jaspreet Singh | Sì |
| Yaroslav Bilan | Sì |
| Daniel Gliniecki | Sì |

## 2. Attività concluse

- **Jaspreet Singh**: carrello salvato nel browser con numero nell'header, quantità e totali; totale nel checkout e carrello svuotato dopo l'ordine (PR #22 – #23).
- **Yaroslav Bilan**: disponibilità dei prodotti, finestra con i dettagli, scelta della macinatura e aggiunta al carrello (PR #24).
- **Daniel Gliniecki**: verbale 4, correzione della pagina carrello, stile del carrello, README con flusso di lavoro e funzionalità (PR #21, #25 – #27).
- Tutte le PR sono state approvate da un altro componente del gruppo. Cancellati i rami già uniti in `main`.

## 3. Stato dei compiti del Verbale n. 4

| Membro | Ramo | Stato |
|---|---|---|
| Yaroslav Bilan | `dettaglioprodotto` | Completato |
| Jaspreet Singh | `carrello` | Completato |
| Jaspreet Singh | `checkoutcarrello` | Completato |
| Daniel Gliniecki | `readme` | Completato |
| Daniel Gliniecki | `stilecarrello` | Completato |

## 4. Compiti entro lunedì 14 dicembre

| Membro | Ramo | Compito |
|---|---|---|
| Daniel Gliniecki | `stilehtml` | Foto e video, pulsanti, banner con foto, footer nuovo, prodotto non disponibile, campi sbagliati in rosso e finestra di conferma dell'ordine |
| Yaroslav Bilan | `home` | Home nuova: video, viaggio del caffè, categorie, prodotti preferiti dal JSON e abbonamenti |
| Jaspreet Singh | `chisiamocontatti` | Pagine Chi siamo e Contatti, con il team e il controllo del modulo contatti |

## 5. Criticità tecniche

- La pagina del carrello su `main` non mostrava i prodotti: un `div` non era chiuso e `catalogo.js` era caricato in pagine sbagliate. Risolto con la PR #25.

## 6. Prossimo briefing

Lunedì 14 dicembre 2026.
