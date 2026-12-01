# Diritto Pubblico – app di ripasso (esame 15 dicembre 2026)

Web app per ripassare Diritto pubblico su iPad. È un unico file: **`index.html`**. Funziona offline, senza bisogno di installare nulla.

## Cosa contiene
- **Oggi**: conto alla rovescia, checklist del giorno, attività da recuperare, stato delle 40 domande d'esame.
- **Piano**: una checklist per ogni giorno dal 2 al 15 dicembre.
- **Capitoli (15)**: scheda con i punti essenziali, mappa concettuale, riassunto completo, domande d'esame collegate, quiz.
- **Domande (40)**: le domande dei file "domande 1" e "domande 2", ognuna con risposta lampo, parole chiave, un trucco per ricordarla, la risposta completa (con gli aggiornamenti) e la lettura ad alta voce.
- **Ripasso**: le domande sbagliate restano finché non le indovini 3 volte di fila. In più: ripasso intelligente a ripetizione dilazionata, simulazione d'esame con voto stimato, numeri chiave e backup dei progressi.
- Circa 260 quiz a risposta multipla, la maggior parte legati alle domande d'esame (⭐).

## Come usarla su iPad
1. **Link di Claude (consigliato)**: apri il link dell'artifact in Safari. I progressi si sincronizzano nel tuo spazio privato e c'è la correzione delle risposte scritte fatta da Claude. Con *Condividi → Aggiungi alla schermata Home* la trovi come un'app.
2. **File locale**: apri `index.html` con un'app che sa aprire file HTML. In questo caso i progressi restano solo su quel dispositivo; dal menu Ripasso puoi esportarli e importarli.

## Sviluppo
- `src/`: contenuti (`content_*.js`), app (`app.js`, `style.css`, `index.html`)
- `sources/`: testo estratto dai riassunti e dalle risposte
- `python3 tools/build_sources.py`: rigenera `src/generated.js` a partire da `sources/`
- `python3 tools/build.py`: genera `index.html`
