# Diritto Pubblico – app di ripasso (esame 15 dicembre 2026)

Web app per ripassare Diritto pubblico su iPad. È un unico file: **`index.html`**. Funziona offline, senza bisogno di installare nulla.

## Cosa contiene
- **Oggi**: conto alla rovescia, checklist del giorno, attività da recuperare, stato delle 40 domande d'esame.
- **Piano**: una checklist per ogni giorno dal 2 al 15 dicembre.
- **Capitoli (15)**: scheda con i punti essenziali, mappa concettuale, riassunto completo, domande d'esame collegate, quiz.
- **Domande (40)**: le domande dei file "domande 1" e "domande 2", ognuna con risposta lampo, parole chiave, un trucco per ricordarla, la risposta completa (con gli aggiornamenti) e la lettura ad alta voce.
- **Ripasso**: le domande sbagliate restano finché non le indovini 3 volte di fila. In più: ripasso intelligente a ripetizione dilazionata, simulazione d'esame con voto stimato, numeri chiave e backup dei progressi.
- Circa 260 quiz a risposta multipla, la maggior parte legati alle domande d'esame (⭐).

## Come installarla su iPad (web app)
L'app è una PWA: una volta pubblicata con GitHub Pages si installa come un'app vera, si apre a tutto schermo e funziona anche senza internet.

1. **Pubblicazione (una sola volta)**: su GitHub apri il repository, poi **Settings → Pages**. In "Build and deployment" scegli *Deploy from a branch*, seleziona il branch `claude/charming-bell-umuttf` (o `main`, dopo il merge) e la cartella `/ (root)`, poi premi **Save**. Dopo 1–2 minuti l'app è online su `https://armandoferraro.github.io/diritto-pubblico/`.
   - Con un account GitHub gratuito, Pages funziona solo se il repository è **pubblico** (Settings → General → Change visibility). In quel caso anche il contenuto del repository diventa visibile a tutti.
2. **Installazione**: apri l'indirizzo in **Safari** sull'iPad, tocca **Condividi → Aggiungi alla schermata Home**.
3. Da quel momento apri l'app dall'icona "Diritto Pubblico". I progressi restano salvati sull'iPad, dentro l'app. Per sicurezza fai ogni tanto **Ripasso → Esporta backup**.

## Sviluppo
- `src/`: contenuti (`content_*.js`), app (`app.js`, `style.css`, `index.html`)
- `sources/`: testo estratto dai riassunti e dalle risposte
- `python3 tools/build_sources.py`: rigenera `src/generated.js` a partire da `sources/`
- `python3 tools/build.py`: genera `index.html` e `sw.js` (service worker con versione nuova a ogni build)
- `node tools/make_icons.js`: rigenera le icone in `icons/`
