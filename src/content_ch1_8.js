// Contenuti capitoli 1-8.
// Formato quiz: [domanda, [GIUSTA, sbagliata, sbagliata, sbagliata], spiegazione, n. domanda d'esame collegata]
// (la risposta giusta è sempre la prima: l'app mescola le opzioni)
// Formato aperte: [domanda, risposta attesa, n. domanda d'esame collegata]
// Mappa: [titolo, [[ramo, [foglie...]], ...]]
window.CH = window.CH || [];

window.CH.push({
  id: 1,
  title: "Ordinamento giuridico e diritto costituzionale",
  short: "Ordinamento giuridico",
  exam: [32, 33],
  key: [
    "<b>Ubi societas ibi ius</b>: ogni organizzazione sociale ha regole; il loro insieme forma un <b>ordinamento giuridico</b>.",
    "Le regole giuridiche appartengono al <b>dover essere</b> (linguaggio prescrittivo); si distinguono da quelle morali/religiose perché servono alla sopravvivenza e allo sviluppo dell'organizzazione sociale e tutelano anche <b>diritti</b>, non solo doveri.",
    "Rapporto giuridico: regola comune (<b>diritto oggettivo</b>) eteronoma o autonoma → situazioni <b>favorevoli</b> (diritti soggettivi) e <b>sfavorevoli</b> (obblighi).",
    "<b>Pluralità degli ordinamenti</b>: non esiste solo l'ordinamento statale.",
    "<b>Normativisti</b> (Kelsen): l'organizzazione <i>ha</i> un ordinamento (insieme di norme). <b>Istituzionalisti</b> (Santi Romano, Hauriou): l'organizzazione <i>è</i> un ordinamento.",
    "L'ordinamento tende a essere un <b>sistema</b>: unitario, coerente (niente antinomie), completo (niente lacune).",
    "<b>Disposizione</b> = testo scritto; <b>norma</b> = significato ricavato con l'interpretazione. Da una disposizione possono nascere più norme.",
    "Costituzione <b>scritta/non scritta</b>; se scritta, <b>flessibile</b> (si modifica con legge ordinaria, es. Statuto albertino) o <b>rigida</b> (procedimento aggravato, es. Costituzione italiana, art. 138).",
    "<b>Mortati</b>: costituzione <b>materiale</b> (fini e valori delle forze politiche prevalenti) vs costituzione <b>formale</b> (il documento).",
    "Organi <b>costituzionali</b> (necessari, identificano l'ordinamento: Parlamento, Governo, PdR, Corte cost.) vs organi di <b>rilevanza costituzionale</b> (previsti ma non indispensabili: CNEL, Consiglio di Stato, Corte dei conti, CSM).",
    "Diritto <b>pubblico</b> (interessi generali) vs diritto <b>privato</b> (rapporti tra singoli): confini mobili."
  ],
  map: ["Ordinamento giuridico", [
    ["Regole giuridiche", ["Dover essere (prescrittive)", "Diritto oggettivo → diritti e obblighi", "Eteronome / autonome"]],
    ["Teorie", ["Normativista – Kelsen: l'organizzazione HA un ordinamento", "Istituzionalista – S. Romano: l'organizzazione È un ordinamento", "Pluralità degli ordinamenti"]],
    ["Sistema", ["Unità", "Coerenza → antinomie", "Completezza → lacune", "Disposizione ≠ norma"]],
    ["Costituzione", ["Scritta / non scritta", "Flessibile / rigida", "Materiale / formale (Mortati)", "Organi costituzionali / di rilevanza cost."]]
  ]],
  mcq: [
    ["Che cosa significa il brocardo «ubi societas ibi ius»?", ["Dove c'è una società organizzata c'è un ordinamento giuridico", "Il diritto esiste solo dove c'è uno Stato", "Solo la legge scritta è diritto", "La società viene prima della Costituzione"], "Ogni organizzazione sociale ha bisogno di regole: il loro insieme è un ordinamento giuridico (anche non statale)."],
    ["Secondo le teorie istituzionaliste (Santi Romano):", ["L'organizzazione sociale È un ordinamento e le norme scaturiscono da essa", "L'ordinamento è solo l'insieme delle norme vigenti", "Esiste un unico ordinamento: quello statale", "Il diritto coincide con la morale"], "Per i normativisti (Kelsen) l'organizzazione HA un ordinamento; per gli istituzionalisti lo È."],
    ["La distinzione tra disposizione e norma è:", ["La disposizione è il testo, la norma è il significato ricavato interpretandolo", "La disposizione è costituzionale, la norma è ordinaria", "La disposizione è generale, la norma è speciale", "Sono sinonimi"], "Da una sola disposizione possono derivare più norme a seconda dell'interpretazione."],
    ["Una costituzione è «rigida» quando:", ["Può essere modificata solo con un procedimento aggravato", "Non può mai essere modificata", "È scritta in un unico documento", "È stata approvata dal popolo con referendum"], "La rigidità dipende dal procedimento di revisione (art. 138). Lo Statuto albertino era flessibile."],
    ["La «costituzione materiale» secondo Mortati è:", ["L'insieme dei fini e valori su cui convergono le forze politiche prevalenti", "Il testo scritto della Costituzione", "L'insieme delle leggi costituzionali", "Le consuetudini costituzionali inglesi"], "La costituzione formale è invece il documento che raccoglie quei principi."],
    ["Quale di questi è un organo di rilevanza costituzionale (non costituzionale)?", ["Il CNEL", "Il Governo", "La Corte costituzionale", "Il Presidente della Repubblica"], "Gli organi costituzionali sono necessari e identificano la forma di governo; CNEL, Consiglio di Stato, Corte dei conti, CSM sono di rilevanza costituzionale."],
    ["Un ordinamento «completo» è un ordinamento:", ["Privo di lacune", "Privo di antinomie", "Con una costituzione scritta", "Riconosciuto da altri Stati"], "Coerenza = assenza di antinomie (contraddizioni); completezza = assenza di lacune."],
    ["Le regole giuridiche, rispetto a quelle morali:", ["Riguardano le azioni rilevanti per la convivenza e tutelano anche diritti", "Riguardano soprattutto le intenzioni", "Impongono solo doveri", "Mirano alla perfezione individuale"], "Le regole non giuridiche puntano alla perfezione individuale e guardano alle intenzioni."]
  ],
  open: [
    ["Che cos'è un ordinamento giuridico? Confronta teorie normativiste e istituzionaliste.", "Insieme di regole che disciplinano un'organizzazione sociale (ubi societas ibi ius). Kelsen: l'ordinamento è l'insieme delle norme, l'organizzazione 'ha' un ordinamento. Santi Romano/Hauriou: l'organizzazione 'è' un ordinamento, le norme nascono dall'istituzione. Pluralità degli ordinamenti."],
    ["Distingui costituzione rigida e flessibile, formale e materiale.", "Rigida: modificabile solo con procedimento aggravato (art. 138), garantita dal controllo di costituzionalità; flessibile: modificabile con legge ordinaria (Statuto albertino). Formale = documento; materiale (Mortati) = fini e valori delle forze politiche dominanti."]
  ]
});

window.CH.push({
  id: 2,
  title: "Lo Stato",
  short: "Lo Stato",
  exam: [38, 22],
  key: [
    "Lo Stato è una particolare forma di ordinamento giuridico; quello moderno nasce in Europa tra XVI e XVII secolo.",
    "Caratteri: <b>politicità</b> (fini generali) e <b>sovranità</b> (interna: nessuno sopra; esterna: indipendenza). <b>Monopolio della forza legittima</b>.",
    "Elementi costitutivi: <b>popolo</b> (legato dalla cittadinanza), <b>territorio</b>, <b>governo sovrano</b>. Oggi la sovranità è limitata da globalizzazione, diritto internazionale, UE (art. 11).",
    "Teorie: <b>Hobbes</b> (stato di natura = guerra, sovrano forte), <b>Locke</b> (contratto per tutelare vita, libertà, proprietà → liberalismo), <b>Hegel</b> (Stato etico superiore agli individui), <b>Marx/Lenin</b> (Stato strumento della classe dominante).",
    "Forme di Stato (rapporto governanti–governati): <b>assoluto</b> → <b>liberale</b> (borghesia, suffragio ristretto, Stato di diritto) → <b>liberaldemocratico / sociale</b> (suffragio universale, partiti, diritti sociali). Alternative: fascista, socialista, confessionale.",
    "La Repubblica italiana è uno <b>Stato democratico-sociale</b>, <b>regionale</b> (non federale): \"una e indivisibile\" ma riconosce le autonomie (art. 5).",
    "Forma di <b>Stato</b> ≠ forma di <b>governo</b>: la prima riguarda il rapporto Stato–cittadini, la seconda la distribuzione del potere tra gli organi."
  ],
  map: ["Lo Stato", [
    ["Elementi", ["Popolo (cittadinanza)", "Territorio", "Sovranità / governo"]],
    ["Teorie", ["Hobbes – sovrano forte", "Locke – contratto, liberalismo", "Hegel – Stato etico", "Marx – strumento di classe"]],
    ["Forme di Stato", ["Assoluto", "Liberale (Stato di diritto)", "Democratico-sociale (welfare)", "Totalitario / socialista / confessionale"]],
    ["Italia", ["Democratico-sociale", "Regionale, non federale (art. 5)", "Sovranità limitata (art. 11)"]]
  ]],
  mcq: [
    ["Quali sono gli elementi costitutivi dello Stato?", ["Popolo, territorio, sovranità", "Popolo, Parlamento, Costituzione", "Territorio, lingua, religione", "Governo, magistratura, esercito"], "Popolo (legato dalla cittadinanza), territorio, governo sovrano."],
    ["Lo Stato liberale è caratterizzato da:", ["Suffragio ristretto, tutela di libertà e proprietà, Stato di diritto", "Suffragio universale e diritti sociali", "Potere concentrato nel sovrano per diritto divino", "Partito unico"], "Il suffragio universale e i diritti sociali sono tipici dello Stato liberaldemocratico/sociale del Novecento."],
    ["Quale autore teorizza un contratto sociale per tutelare vita, libertà e proprietà?", ["Locke", "Hobbes", "Hegel", "Marx"], "Hobbes giustifica un sovrano assoluto per uscire dalla guerra di tutti contro tutti."],
    ["Lo «Stato etico» è associato a:", ["Hegel", "Locke", "Montesquieu", "Rousseau"], "Per Hegel lo Stato è superiore agli individui; l'idea è stata ripresa dai regimi totalitari."],
    ["La forma di Stato riguarda:", ["Il rapporto tra governanti e governati e i fini dello Stato", "La distribuzione del potere tra Parlamento e Governo", "Il sistema elettorale", "Il numero delle Camere"], "La distribuzione del potere tra organi è la forma di governo."],
    ["L'Italia è uno Stato:", ["Regionale", "Federale", "Confederale", "Unitario accentrato senza autonomie"], "La Repubblica è una e indivisibile ma riconosce e promuove le autonomie (art. 5): le Regioni sono autonome, non sovrane.", 34],
    ["Il «welfare state» corrisponde a:", ["Lo Stato sociale che interviene per garantire il benessere dei cittadini", "Lo Stato assoluto", "Lo Stato liberale ottocentesco", "Lo Stato confessionale"], "Si fonda anche sull'uguaglianza sostanziale (art. 3, c. 2).", 39]
  ],
  open: [
    ["Quali sono le forme di Stato e a quale appartiene l'Italia?", "Assoluto, liberale (Stato di diritto, suffragio ristretto), democratico-sociale (suffragio universale, partiti, diritti sociali); alternative autoritarie: fascista, socialista. L'Italia è uno Stato democratico-sociale, pluralista, regionale."]
  ]
});

window.CH.push({
  id: 3,
  title: "L'ordinamento internazionale",
  short: "Diritto internazionale",
  exam: [29],
  key: [
    "Il diritto internazionale regola i rapporti tra Stati; nasce convenzionalmente con la <b>pace di Vestfalia (1648)</b>. Manca un'autorità superiore agli Stati.",
    "Norme <b>consuetudinarie</b> (obbligano tutti gli Stati) e <b>pattizie</b> (trattati: obbligano solo gli Stati contraenti).",
    "Teorie: <b>monista</b> (unico ordinamento) vs <b>dualista</b> (ordinamenti separati, seguita dalla Corte cost. italiana).",
    "Trattati: negoziati dal Governo, firmati (plenipotenziario/Ministro degli esteri), <b>ratificati dal PdR</b>, previa <b>autorizzazione con legge</b> delle Camere per i trattati politici, arbitrali, che comportano oneri finanziari, variazioni del territorio o modifiche di leggi (<b>art. 80</b>).",
    "Adattamento: <b>procedimento ordinario</b> (legge che riscrive le norme), <b>ordine di esecuzione</b> (\"piena ed intera esecuzione è data al trattato...\"), <b>adattamento automatico</b> per le consuetudini (<b>art. 10</b>: rango sub-costituzionale).",
    "I trattati eseguiti con legge vincolano il legislatore tramite l'<b>art. 117, c. 1</b> (\"obblighi internazionali\"): es. la <b>CEDU</b> è <b>norma interposta</b> (sentt. 348–349/2007).",
    "Tutela internazionale dei diritti: Dichiarazione universale (1948), Convenzioni di Ginevra, <b>CEDU</b> (Corte di Strasburgo, ricorso individuale), Corte penale internazionale."
  ],
  map: ["Ordinamento internazionale", [
    ["Fonti", ["Consuetudini → tutti gli Stati", "Trattati → solo contraenti"]],
    ["Trattati in Italia", ["Negoziato e firma: Governo", "Autorizzazione con legge (art. 80)", "Ratifica: PdR"]],
    ["Adattamento", ["Ordinario", "Ordine di esecuzione", "Automatico: art. 10 (consuetudini)", "Art. 117 c.1: obblighi internazionali"]],
    ["Diritti umani", ["Dichiarazione universale 1948", "CEDU – Corte di Strasburgo", "Corte penale internazionale"]]
  ]],
  mcq: [
    ["Le norme internazionali consuetudinarie entrano nell'ordinamento italiano:", ["Automaticamente, in base all'art. 10 Cost.", "Solo con legge costituzionale", "Con ordine di esecuzione", "Con decreto del Presidente del Consiglio"], "L'art. 10 prevede l'adattamento automatico alle norme di diritto internazionale generalmente riconosciute."],
    ["Chi ratifica i trattati internazionali?", ["Il Presidente della Repubblica", "Il Ministro degli esteri", "Il Parlamento in seduta comune", "La Corte costituzionale"], "Il PdR ratifica, previa autorizzazione delle Camere con legge nei casi dell'art. 80.", 15],
    ["Le norme pattizie obbligano:", ["Solo gli Stati che hanno aderito al trattato", "Tutti gli Stati", "Solo gli Stati dell'ONU", "Solo gli Stati UE"], "Le consuetudini obbligano invece tutti gli Stati."],
    ["La CEDU, nel nostro ordinamento, è considerata:", ["Norma interposta, parametro di costituzionalità tramite l'art. 117, c. 1", "Fonte di rango costituzionale", "Un regolamento UE", "Una semplice raccomandazione"], "Sentenze 348 e 349 del 2007: la legge contraria alla CEDU viola l'art. 117, c. 1."],
    ["La Corte costituzionale italiana segue, nei rapporti tra ordinamenti, la teoria:", ["Dualista", "Monista", "Federalista", "Contrattualista"], "Ordinamenti distinti (vale anche, come 'separati ma coordinati', per l'UE).", 29],
    ["Su quali trattati serve l'autorizzazione con legge delle Camere (art. 80)?", ["Trattati politici, che comportano oneri finanziari o modifiche di leggi o variazioni del territorio", "Tutti i trattati senza eccezioni", "Solo i trattati con l'UE", "Nessuno: decide solo il Governo"], "La legge di autorizzazione alla ratifica è coperta da riserva di assemblea ed è esclusa dal referendum abrogativo.", 40]
  ],
  open: [
    ["Come si adatta l'ordinamento italiano al diritto internazionale?", "Consuetudini: adattamento automatico (art. 10). Trattati: ordine di esecuzione con legge (spesso insieme all'autorizzazione alla ratifica, art. 80) o procedimento ordinario. Limite per il legislatore: art. 117 c.1 (obblighi internazionali), es. CEDU come norma interposta."]
  ]
});

window.CH.push({
  id: 4,
  title: "L'ordinamento dell'Unione europea e le sue fonti",
  short: "Unione europea",
  exam: [4, 30, 29, 11],
  key: [
    "Tappe: CECA (1951), CEE ed Euratom (Trattati di Roma 1957), Atto unico (1986), <b>Maastricht (1992)</b> nasce l'UE, Amsterdam, Nizza, <b>Lisbona (2007, in vigore 2009)</b>: TUE + TFUE; la <b>Carta di Nizza</b> ha lo stesso valore dei Trattati.",
    "Istituzioni: <b>Consiglio europeo</b> (capi di Stato/Governo, indirizzo), <b>Consiglio dell'UE</b> (ministri, legislativo con il PE), <b>Parlamento europeo</b> (eletto a suffragio diretto; 76 eletti in Italia), <b>Commissione</b> (iniziativa legislativa, \"custode dei Trattati\"), <b>Corte di giustizia</b> (rinvio pregiudiziale, procedura d'infrazione), BCE, Corte dei conti.",
    "Competenze: <b>principio di attribuzione</b>; competenze <b>esclusive</b>, <b>concorrenti</b>, <b>di sostegno</b>. Esercizio secondo <b>sussidiarietà</b> e <b>proporzionalità</b> (art. 5 TUE).",
    "Fonti <b>originarie</b>: Trattati (TUE, TFUE) + Carta dei diritti. Fonti <b>derivate</b>: regolamenti, direttive, decisioni (vincolanti); raccomandazioni e pareri (non vincolanti).",
    "<b>Regolamento</b>: portata generale, obbligatorio in tutti i suoi elementi, <b>direttamente applicabile</b>. <b>Direttiva</b>: vincola gli Stati al <b>risultato</b>, va <b>recepita</b>; se non recepita e chiara, precisa, incondizionata → effetto diretto (self-executing).",
    "Atti <b>legislativi</b> (procedura legislativa ordinaria: Commissione propone, PE e Consiglio decidono alla pari), <b>delegati</b> e <b>di esecuzione</b>.",
    "Recepimento in Italia: legge 234/2012 → <b>legge di delegazione europea</b> + <b>legge europea</b> (prima: legge comunitaria annuale \"La Pergola\", 1989).",
    "Rapporti con il diritto interno: <b>primato</b> e <b>non applicazione</b> della legge interna contrastante (Granital 1984), salvo <b>controlimiti</b>. Basi costituzionali: <b>art. 11</b> e <b>art. 117, c. 1</b>."
  ],
  map: ["Unione europea", [
    ["Istituzioni", ["Consiglio europeo – indirizzo", "Consiglio UE – ministri", "Parlamento europeo – eletto", "Commissione – iniziativa", "Corte di giustizia"]],
    ["Fonti originarie", ["TUE + TFUE (Lisbona)", "Carta dei diritti fondamentali"]],
    ["Fonti derivate", ["Regolamento – direttamente applicabile", "Direttiva – risultato, va recepita", "Decisione – vincola i destinatari", "Raccomandazioni e pareri – non vincolanti"]],
    ["Principi", ["Attribuzione", "Sussidiarietà", "Proporzionalità", "Primato"]],
    ["Italia", ["Art. 11 – limitazioni di sovranità", "Art. 117 c.1", "L. 234/2012: delegazione europea + legge europea", "Non applicazione / controlimiti"]]
  ]],
  mcq: [
    ["Il regolamento UE è:", ["Obbligatorio in tutti i suoi elementi e direttamente applicabile in tutti gli Stati", "Vincolante solo nel risultato da raggiungere", "Non vincolante", "Vincolante solo per i destinatari indicati"], "La direttiva vincola nel risultato; la decisione vincola i destinatari; raccomandazioni e pareri non vincolano.", 30],
    ["La direttiva UE:", ["Vincola lo Stato quanto al risultato, lasciando la scelta di forma e mezzi", "È direttamente applicabile senza recepimento in ogni caso", "Ha valore solo politico", "Si applica solo alle Regioni"], "Di regola va recepita entro un termine con un atto interno.", 4],
    ["Una direttiva non recepita nel termine può avere effetti diretti se:", ["È sufficientemente chiara, precisa e incondizionata", "Lo decide il Presidente della Repubblica", "Il Parlamento la approva con maggioranza assoluta", "Mai"], "È la direttiva 'self-executing' (auto-applicativa): il giudice la applica non applicando la norma interna contrastante.", 4],
    ["Una direttiva recepita in Italia assume il rango:", ["Dell'atto interno che la recepisce", "Costituzionale", "Sempre di regolamento", "Sempre di legge ordinaria"], "Legge, decreto legislativo o regolamento: dipende dall'atto di recepimento.", 4],
    ["Dopo la legge 234/2012 il recepimento avviene con:", ["Legge di delegazione europea e legge europea", "Legge comunitaria annuale", "Decreto-legge annuale", "Regolamento parlamentare"], "La legge comunitaria (La Pergola, 1989) è stata sostituita da due leggi annuali.", 4],
    ["Quali sono le fonti originarie dell'UE?", ["I Trattati (TUE e TFUE) e la Carta dei diritti fondamentali", "Regolamenti e direttive", "Le sentenze della Corte di giustizia", "Le leggi europee nazionali"], "Le fonti derivate sono gli atti adottati dalle istituzioni sulla base dei Trattati.", 30],
    ["Chi ha il potere di iniziativa legislativa nell'UE?", ["La Commissione europea", "Il Parlamento europeo", "Il Consiglio europeo", "La Corte di giustizia"], "Nella procedura legislativa ordinaria la Commissione propone; Parlamento e Consiglio decidono su un piano di parità.", 30],
    ["Il principio di sussidiarietà a livello UE (art. 5 TUE) significa che l'Unione interviene:", ["Nelle materie non esclusive solo se gli obiettivi non possono essere raggiunti sufficientemente dagli Stati", "In tutte le materie in cui lo ritiene opportuno", "Solo nelle materie esclusive", "Solo su richiesta della Corte di giustizia"], "I parlamenti nazionali vigilano sul rispetto della sussidiarietà.", 11],
    ["Le raccomandazioni e i pareri UE sono:", ["Atti non vincolanti", "Atti vincolanti per gli Stati", "Atti direttamente applicabili", "Fonti originarie"], "Hanno valore di indirizzo politico.", 30],
    ["Quale trattato ha istituito l'Unione europea (1992)?", ["Maastricht", "Roma", "Lisbona", "Nizza"], "Roma 1957: CEE ed Euratom. Lisbona 2007: TUE + TFUE."],
    ["Quale articolo della Costituzione consente le limitazioni di sovranità a favore dell'UE?", ["Art. 11", "Art. 7", "Art. 10", "Art. 139"], "Dal 2001 anche l'art. 117, c. 1 richiama i vincoli dell'ordinamento comunitario.", 29],
    ["Gli atti delegati UE sono adottati:", ["Dalla Commissione, su delega di un atto legislativo, per integrare o modificare elementi non essenziali", "Dal Parlamento europeo da solo", "Dai Parlamenti nazionali", "Dalla Corte di giustizia"], "Gli atti di esecuzione servono invece a garantire condizioni uniformi di attuazione.", 30],
    ["In caso di mancato recepimento di una direttiva, la Commissione può:", ["Avviare la procedura d'infrazione davanti alla Corte di giustizia", "Annullare la legge italiana", "Sciogliere il Parlamento nazionale", "Nulla"], "Lo Stato è responsabile anche per l'inadempimento delle Regioni: da qui il potere sostitutivo (art. 117 c.5, art. 120).", 4]
  ],
  open: [
    ["Che cos'è una direttiva? Differenza con il regolamento.", "Fonte derivata UE che vincola gli Stati nel risultato entro un termine, lasciando forma e mezzi; va recepita (rango dell'atto di recepimento). Regolamento: portata generale, obbligatorio in tutti gli elementi, direttamente applicabile. Direttive self-executing; ruolo Regioni e potere sostitutivo; procedura d'infrazione; l. 234/2012.", 4],
    ["Quali sono le fonti derivate del diritto UE?", "Regolamenti, direttive, decisioni (vincolanti), raccomandazioni e pareri (non vincolanti); atti legislativi, delegati, di esecuzione; principi generali (CEDU, tradizioni costituzionali comuni), accordi internazionali dell'UE.", 30]
  ]
});

window.CH.push({
  id: 5,
  title: "Le fonti del diritto",
  short: "Fonti del diritto",
  exam: [33, 10, 12, 16, 23, 1, 13],
  key: [
    "<b>Fonti di produzione</b> (producono norme) vs <b>fonti sulla produzione</b> (stabiliscono chi e come produce norme: es. la Costituzione) vs <b>fonti di cognizione</b> (fanno conoscere: Gazzetta Ufficiale).",
    "<b>Fonti-atto</b> (atti volontari: legge, decreti, regolamenti) vs <b>fonti-fatto</b> (consuetudine: <i>diuturnitas/longa repetitio</i> + <i>opinio iuris ac necessitatis</i>; ammesse secundum e praeter legem, mai contra legem).",
    "Sistema delle fonti <b>primarie chiuso</b> (solo quelle previste dalla Costituzione), secondarie più aperto.",
    "<b>Forza di legge</b>: attiva (innovare/abrogare) e passiva (resistere all'abrogazione da fonti inferiori).",
    "<b>Gerarchia</b>: Costituzione e leggi costituzionali → fonti primarie (legge, d.lgs., d.l., leggi regionali, regolamenti parlamentari) → fonti secondarie (regolamenti) → consuetudini.",
    "Criteri per le antinomie: <b>cronologico</b> (abrogazione), <b>gerarchico</b> (invalidità/annullamento), <b>competenza</b>, <b>specialità</b>.",
    "Leggi costituzionali (art. 138): <b>doppia deliberazione</b> a distanza di almeno <b>3 mesi</b>, seconda a <b>maggioranza assoluta</b>; referendum se richiesto (entro 3 mesi) da 1/5 di una Camera, 500.000 elettori o 5 Consigli regionali, escluso se approvata con i <b>2/3</b>. Limite assoluto: <b>forma repubblicana</b> (art. 139) e principi supremi.",
    "<b>Decreto legislativo</b> (art. 76): delega con oggetto definito, principi e criteri direttivi, tempo limitato. <b>Decreto-legge</b> (art. 77): casi straordinari di necessità e urgenza, presentato il giorno stesso, conversione entro <b>60 giorni</b> altrimenti decade <b>ex tunc</b>; vietata la reiterazione (sent. 360/1996).",
    "<b>Riserva di legge</b> (assoluta, relativa, rinforzata), <b>principio di legalità</b>, <b>regolamenti del Governo</b> (art. 17 l. 400/1988: esecutivi, attuativi, indipendenti, organizzativi, delegificazione)."
  ],
  map: ["Fonti del diritto", [
    ["Classificazioni", ["Produzione / sulla produzione / cognizione", "Fonti-atto / fonti-fatto (consuetudine)", "Forza di legge attiva e passiva"]],
    ["Gerarchia", ["Costituzione, leggi cost. (art. 138)", "Primarie: legge, d.lgs., d.l., leggi reg., reg. parlamentari", "Secondarie: regolamenti", "Consuetudini"]],
    ["Antinomie", ["Cronologico → abrogazione", "Gerarchico → annullamento", "Competenza", "Specialità"]],
    ["Atti del Governo", ["D.lgs. (art. 76) – delega", "D.l. (art. 77) – 60 gg", "Regolamenti (l. 400/1988)"]],
    ["Garanzie", ["Riserva di legge", "Principio di legalità", "Preferenza della legge"]]
  ]],
  mcq: [
    ["Gli elementi della consuetudine sono:", ["Ripetizione costante del comportamento e convinzione della sua obbligatorietà (opinio iuris)", "Approvazione parlamentare e promulgazione", "Scrittura e pubblicazione", "Accordo delle parti e forma scritta"], "Diuturnitas (longa repetitio) + opinio iuris ac necessitatis. Ammesse secundum e praeter legem, non contra legem."],
    ["La Gazzetta Ufficiale è una fonte:", ["Di cognizione", "Di produzione", "Sulla produzione", "Fatto"], "Le fonti di cognizione servono a far conoscere le norme, non a produrle."],
    ["La forza di legge «passiva» indica:", ["La capacità di resistere all'abrogazione da parte di fonti inferiori", "La capacità di abrogare norme precedenti", "Il potere del Parlamento di delegare", "L'efficacia retroattiva"], "Attiva = capacità di innovare/abrogare; passiva = resistenza."],
    ["Il criterio cronologico (lex posterior) si applica tra:", ["Fonti dello stesso rango", "Costituzione e legge", "Legge e regolamento", "Legge statale e regolamento UE"], "Tra fonti di rango diverso vale il criterio gerarchico; tra fonti con competenze separate il criterio di competenza.", 33],
    ["Se un regolamento contrasta con una legge:", ["È illegittimo: il giudice ordinario lo disapplica, il giudice amministrativo lo annulla", "Prevale se è successivo", "Decide la Corte costituzionale", "La legge viene abrogata"], "La Corte costituzionale giudica solo leggi e atti con forza di legge.", 23],
    ["«Lex posterior generalis non derogat priori speciali» significa:", ["La legge generale successiva non deroga alla legge speciale precedente", "La legge successiva abroga sempre la precedente", "La legge speciale successiva non deroga alla generale", "La legge generale prevale sempre"], "Criterio di specialità.", 33],
    ["La legge costituzionale non è sottoposta a referendum se:", ["È approvata nella seconda votazione da ciascuna Camera con i 2/3 dei componenti", "È approvata a maggioranza assoluta", "Lo decide il Presidente della Repubblica", "Riguarda le Regioni"], "Il referendum costituzionale (confermativo) può essere chiesto entro 3 mesi da 1/5 dei membri di una Camera, 500.000 elettori o 5 Consigli regionali; non c'è quorum.", 40],
    ["Qual è l'unico limite espresso alla revisione costituzionale?", ["La forma repubblicana (art. 139)", "Il bicameralismo", "Il numero dei parlamentari", "Il sistema elettorale"], "La Corte (sent. 1146/1988) aggiunge i principi supremi dell'ordinamento come limite implicito.", 38],
    ["La legge delega (art. 76) deve indicare:", ["Oggetto definito, principi e criteri direttivi, tempo limitato", "Solo la materia", "Solo il termine", "Necessità e urgenza"], "Se il decreto legislativo li viola c'è eccesso di delega (violazione dell'art. 76, la legge delega è norma interposta).", 10],
    ["Un decreto-legge non convertito entro 60 giorni:", ["Perde efficacia sin dall'inizio (ex tunc)", "Diventa legge automaticamente", "Resta in vigore come regolamento", "Perde efficacia solo per il futuro"], "Le Camere possono regolare con legge i rapporti sorti sulla base del decreto non convertito.", 10],
    ["Il decreto-legge deve essere presentato alle Camere:", ["Il giorno stesso della sua adozione", "Entro 5 giorni", "Entro 60 giorni", "Entro 10 giorni"], "Le Camere, anche se sciolte, si riuniscono entro 5 giorni; la conversione deve avvenire entro 60 giorni.", 10],
    ["La reiterazione dei decreti-legge:", ["È stata dichiarata illegittima dalla Corte costituzionale (sent. 360/1996)", "È sempre ammessa", "È prevista dall'art. 77", "È ammessa solo tre volte"], "Ammessi nuovi decreti sullo stesso oggetto solo con presupposti o contenuti nuovi.", 10],
    ["Il difetto dei presupposti di necessità e urgenza di un decreto-legge:", ["Non è sanato dalla legge di conversione, che ne è viziata", "È sanato dalla conversione", "Non può mai essere controllato", "Lo controlla solo il Presidente del Senato"], "Lo ha chiarito la Corte (sent. 29/1995 e 171/2007).", 10],
    ["Una riserva di legge assoluta si ha, per esempio, per:", ["La libertà personale (art. 13) e reati e pene (art. 25)", "Le prestazioni patrimoniali (art. 23)", "L'organizzazione dei pubblici uffici (art. 97)", "I rapporti con le confessioni acattoliche (art. 8)"], "Art. 23 e 97 sono riserve relative; art. 8 è riserva rinforzata per procedimento.", 12],
    ["La riserva di legge «rinforzata per contenuto» si ha quando:", ["La Costituzione indica i fini per cui la legge può limitare il diritto (es. art. 16)", "La legge deve seguire un procedimento particolare", "Il regolamento può disciplinare il dettaglio", "Serve una legge costituzionale"], "Art. 16: circolazione limitabile solo per motivi di sanità o sicurezza.", 12],
    ["I regolamenti di delegificazione:", ["Sono autorizzati da una legge che indica le norme legislative abrogate con la loro entrata in vigore", "Possono intervenire nelle materie con riserva assoluta", "Sono adottati dal Parlamento", "Non richiedono il parere del Consiglio di Stato"], "Art. 17, c. 2, l. 400/1988.", 23],
    ["I regolamenti governativi sono adottati con:", ["Deliberazione del Consiglio dei ministri, parere del Consiglio di Stato, d.P.R., registrazione della Corte dei conti", "Legge ordinaria", "Decreto del Presidente della Camera", "Ordinanza del Ministro"], "Poi pubblicazione in Gazzetta Ufficiale.", 23],
    ["Il principio di legalità in senso sostanziale richiede che:", ["La legge disciplini anche il contenuto e i limiti del potere attribuito", "Basti una legge che attribuisce il potere", "Ogni atto sia approvato dal Parlamento", "Le leggi non siano retroattive"], "La legalità formale si accontenta dell'attribuzione del potere.", 16],
    ["Quale fonte è a «competenza generale»?", ["La legge ordinaria", "Il regolamento parlamentare", "Lo statuto regionale", "Il regolamento governativo indipendente"], "La legge può disciplinare qualsiasi materia, salvo i limiti costituzionali e le competenze riservate.", 1]
  ],
  open: [
    ["Come si risolvono i conflitti tra norme?", "Criteri: cronologico (stesso rango, abrogazione espressa/tacita/nuova disciplina), gerarchico (invalidità, annullamento), competenza (fonte competente), specialità. Chi decide: giudice comune (abrogazione, disapplicazione regolamenti), Corte cost. (leggi vs Costituzione), non applicazione per norme UE.", 33],
    ["Decreto-legge e decreto legislativo: differenze.", "D.lgs. art. 76: delega con oggetto, principi e criteri, termine; controllo parlamentare preventivo; eccesso di delega. D.l. art. 77: necessità e urgenza, provvisorio, presentato il giorno stesso, conversione entro 60 gg o decade ex tunc; limiti; divieto di reiterazione (360/1996); emendamenti omogenei.", 10],
    ["Che cos'è la riserva di legge? Tipi ed esempi.", "Materia che la Costituzione riserva alla legge (o atti con forza di legge), sottraendola ai regolamenti; garanzia democratica. Assoluta (artt. 13, 25), relativa (23, 97), rinforzata per procedimento (art. 8) o contenuto (art. 16). Distinguere da riserva di legge costituzionale e riserva di giurisdizione.", 12],
    ["Cosa sono i regolamenti e quali tipi esistono?", "Fonti secondarie subordinate alla legge (legalità, preferenza della legge, no riserva assoluta, no reati). Art. 17 l. 400/1988: esecutivi, attuativi/integrativi, indipendenti, di organizzazione, di delegificazione; ministeriali; regionali e locali; controllo del giudice comune (disapplica) e amministrativo (annulla).", 23],
    ["Spiega il principio di legalità.", "Ogni potere pubblico trova fondamento e limiti nella legge (Stato di diritto). Legalità formale vs sostanziale. Applicazioni: P.A. (artt. 97, 113), regolamenti, diritto penale (art. 25: nullum crimen sine lege, irretroattività), ordinanze di necessità.", 16]
  ]
});

window.CH.push({
  id: 6,
  title: "I diritti fondamentali",
  short: "Diritti fondamentali",
  exam: [32, 38, 39, 6, 14, 24, 31, 35, 36, 12],
  key: [
    "<b>Art. 2</b>: la Repubblica <b>riconosce</b> (non concede) e garantisce i <b>diritti inviolabili</b> dell'uomo, come singolo e nelle <b>formazioni sociali</b>, e richiede i <b>doveri inderogabili di solidarietà</b>. Fattispecie aperta (nuovi diritti: identità, privacy, ecc.).",
    "<b>Art. 3</b>: uguaglianza <b>formale</b> (c.1: davanti alla legge, divieti di discriminazione, ragionevolezza) e <b>sostanziale</b> (c.2: rimuovere gli ostacoli economici e sociali).",
    "Libertà personale (<b>art. 13</b>): riserva di legge <b>assoluta</b> + riserva di <b>giurisdizione</b>; in casi eccezionali la P.S. agisce, comunicazione entro <b>48 ore</b> e convalida nelle <b>48 ore</b> successive.",
    "Domicilio (art. 14), corrispondenza (art. 15), circolazione (art. 16: limiti solo per sanità o sicurezza), riunione (<b>art. 17</b>), associazione (art. 18: libera, vietate segrete e paramilitari), religione (<b>art. 19</b>), pensiero e stampa (art. 21).",
    "<b>Art. 17</b>: riunioni pacifiche e senz'armi; preavviso solo per le riunioni in luogo <b>pubblico</b>; divieto solo per comprovati motivi di <b>sicurezza o incolumità pubblica</b>.",
    "Salute (<b>art. 32</b>): unico diritto definito \"fondamentale\"; diritto sociale + di libertà; TSO solo per legge e nel rispetto della persona.",
    "Stato–Chiesa: <b>art. 7</b> (indipendenti e sovrani, Patti Lateranensi 1929, modifiche concordate senza revisione), <b>art. 8</b> (confessioni egualmente libere, intese), principio supremo di <b>laicità</b> (sent. 203/1989).",
    "Principi penali (art. 25 e 27): legalità, irretroattività, responsabilità personale, presunzione di non colpevolezza, pene rieducative, no pena di morte.",
    "Diritti in conflitto → <b>bilanciamento</b> (caso Ilva: nessun diritto è \"tiranno\")."
  ],
  map: ["Diritti fondamentali", [
    ["Principi", ["Art. 2 – personalista, pluralista, solidarista", "Art. 3 – uguaglianza formale e sostanziale", "Laicità (sent. 203/1989)"]],
    ["Libertà civili", ["Art. 13 personale (48+48 h)", "Art. 14 domicilio", "Art. 15 corrispondenza", "Art. 16 circolazione", "Art. 17 riunione", "Art. 18 associazione", "Art. 19 religione", "Art. 21 pensiero"]],
    ["Garanzie", ["Riserva di legge", "Riserva di giurisdizione", "Bilanciamento"]],
    ["Diritti sociali", ["Art. 32 salute", "Art. 33-34 istruzione", "Art. 29-31 famiglia"]],
    ["Stato e religioni", ["Art. 7 – Chiesa, Patti Lateranensi", "Art. 8 – intese", "Accordo 1984 (Villa Madama)"]]
  ]],
  mcq: [
    ["L'art. 2 Cost. dice che la Repubblica «riconosce» i diritti inviolabili: cosa significa?", ["Che i diritti preesistono allo Stato e appartengono alla persona in quanto tale", "Che i diritti sono creati dallo Stato", "Che i diritti spettano solo ai cittadini", "Che i diritti possono essere ceduti"], "Principio personalista: la persona viene prima dello Stato.", 32],
    ["Secondo la Corte costituzionale, l'art. 2 è una fattispecie «aperta» perché:", ["Consente di tutelare nuovi diritti non elencati (es. identità personale, riservatezza)", "Può essere modificato con legge ordinaria", "Si applica solo agli stranieri", "Elenca tutti i diritti in modo tassativo"], "Altri autori la considerano 'chiusa' (riassuntiva dei diritti già previsti).", 32],
    ["Quali sono i caratteri dei diritti inviolabili?", ["Assoluti, inalienabili, imprescrittibili, irrinunciabili", "Relativi, cedibili, prescrittibili", "Validi solo verso lo Stato", "Validi solo per i cittadini"], "Sono anche un limite alla revisione costituzionale.", 32],
    ["Quali doveri inderogabili di solidarietà richiama l'art. 2?", ["Politica, economica e sociale", "Religiosa, morale e civile", "Militare, fiscale e familiare", "Solo economica"], "Si specificano negli artt. 4, 30, 52, 53, 54.", 32],
    ["Per le riunioni in luogo pubblico (art. 17):", ["Serve il preavviso alle autorità, che possono vietarle solo per comprovati motivi di sicurezza o incolumità pubblica", "Serve un'autorizzazione del prefetto", "Non serve alcun preavviso", "Serve il preavviso solo se partecipano più di 100 persone"], "Per le riunioni in luogo privato o aperto al pubblico non è richiesto preavviso.", 6],
    ["Il preavviso per le riunioni in luogo pubblico:", ["Non è un'autorizzazione: se manca sono sanzionati i promotori ma la riunione non è per ciò illegittima", "È un'autorizzazione senza cui la riunione è vietata", "Va dato al sindaco 30 giorni prima", "Non è previsto dalla Costituzione"], "Va dato al questore almeno 3 giorni prima (TULPS).", 6],
    ["Un teatro è, ai fini dell'art. 17:", ["Un luogo aperto al pubblico (nessun preavviso)", "Un luogo pubblico (preavviso)", "Un luogo privato", "Un luogo in cui le riunioni sono vietate"], "Luogo aperto al pubblico = accesso regolato da condizioni (biglietto, invito).", 6],
    ["Un corteo è tutelato dall'art. 17?", ["Sì, è una 'riunione in movimento'", "No, è un assembramento", "Solo se autorizzato", "Solo se elettorale"], "Non è tutelato l'assembramento, cioè la presenza casuale di persone nello stesso luogo.", 6],
    ["Differenza tra riunione (art. 17) e associazione (art. 18):", ["La riunione è un incontro temporaneo, l'associazione un vincolo stabile e organizzato", "La riunione richiede autorizzazione, l'associazione no", "Sono la stessa cosa", "L'associazione è sempre segreta"], "L'art. 18 vieta le associazioni segrete e quelle che perseguono scopi politici con organizzazioni di carattere militare.", 6],
    ["Se alcuni partecipanti a una riunione sono armati:", ["L'autorità allontana solo loro, senza sciogliere tutta la riunione", "La riunione deve essere sciolta sempre", "Non succede nulla", "Si sospende la riunione per 48 ore"], "La riunione deve essere 'pacifica e senz'armi'.", 6],
    ["In base all'art. 13, i provvedimenti provvisori della P.S. limitativi della libertà personale devono essere comunicati al giudice entro:", ["48 ore, e convalidati nelle successive 48 ore", "24 ore e convalidati entro 24", "72 ore", "5 giorni"], "Altrimenti si intendono revocati e restano privi di ogni effetto.", 24],
    ["Quali libertà sono coperte da riserva di giurisdizione?", ["Libertà personale, domicilio, corrispondenza, sequestro della stampa", "Riunione e associazione", "Circolazione e soggiorno", "Iniziativa economica"], "Artt. 13, 14, 15, 21: serve un atto motivato dell'autorità giudiziaria.", 24],
    ["Il diritto alla salute (art. 32) è definito dalla Costituzione:", ["L'unico diritto 'fondamentale' dell'individuo e interesse della collettività", "Un interesse legittimo", "Un diritto solo dei cittadini indigenti", "Un dovere"], "Ha una dimensione sociale (prestazioni, SSN 1978) e di libertà (integrità psico-fisica).", 14],
    ["Un trattamento sanitario obbligatorio è ammesso:", ["Solo per disposizione di legge e nel rispetto della persona umana", "Su decisione del medico", "Mai", "Con regolamento ministeriale"], "Riserva di legge (relativa, rinforzata dal limite del rispetto della persona). Es. vaccinazioni.", 14],
    ["La legge che disciplina consenso informato e DAT (testamento biologico) è:", ["La legge 219/2017", "La legge Basaglia 180/1978", "La legge 833/1978", "La legge 194/1978"], "La 180/1978 (Basaglia) ha chiuso i manicomi; la 833/1978 ha istituito il SSN.", 14],
    ["L'uguaglianza sostanziale (art. 3, c. 2) impone alla Repubblica di:", ["Rimuovere gli ostacoli economici e sociali che limitano di fatto libertà ed uguaglianza", "Trattare tutti allo stesso modo in ogni caso", "Vietare ogni differenza di trattamento", "Garantire lo stesso reddito a tutti"], "Fondamento dello Stato sociale e delle azioni positive.", 39],
    ["Il principio di ragionevolezza impone di:", ["Trattare in modo uguale situazioni uguali e in modo diverso situazioni diverse", "Trattare tutti in modo identico", "Seguire sempre la volontà della maggioranza", "Applicare la legge più recente"], "La Corte usa un giudizio 'triangolare': norma impugnata, parametro (art. 3), tertium comparationis.", 39],
    ["Quale principio NON è espressamente scritto in Costituzione ma è stato ricavato dalla Corte come principio supremo?", ["La laicità dello Stato", "L'uguaglianza", "La libertà religiosa", "La sovranità popolare"], "Sent. 203/1989, dagli artt. 2, 3, 7, 8, 19, 20.", 36],
    ["Secondo l'art. 7, le modificazioni dei Patti Lateranensi:", ["Se accettate dalle due parti, non richiedono revisione costituzionale", "Richiedono sempre una legge costituzionale", "Sono vietate", "Richiedono un referendum"], "Così è avvenuto nel 1984 (Accordo di Villa Madama, l. 121/1985).", 31],
    ["Le confessioni diverse dalla cattolica regolano i rapporti con lo Stato:", ["Con intese, recepite con legge (art. 8)", "Con concordati (art. 7)", "Con regolamenti", "Non possono avere rapporti con lo Stato"], "Art. 8: tutte le confessioni sono egualmente libere davanti alla legge.", 31],
    ["Cosa ha abolito l'Accordo del 1984 di revisione del Concordato?", ["Il principio della religione cattolica come religione di Stato", "Il matrimonio concordatario", "Lo Stato della Città del Vaticano", "L'art. 7 della Costituzione"], "Dopo il 1984 la Corte ha affermato il principio di laicità; insegnamento della religione facoltativo; 8 per mille.", 35],
    ["Quale principio fa prevalere il valore della persona sullo Stato (rovesciando l'impostazione fascista)?", ["Il principio personalista", "Il principio lavorista", "Il principio democratico", "Il principio di sussidiarietà"], "Il pluralista tutela invece le formazioni sociali.", 38],
    ["Quale articolo tutela le minoranze linguistiche?", ["Art. 6", "Art. 5", "Art. 9", "Art. 12"], "Esempio di principio pluralista (oltre a famiglia, confessioni, associazioni, sindacati, partiti).", 38],
    ["La Corte ha dichiarato incostituzionale il «solve et repete» perché:", ["Svantaggiava i contribuenti meno abbienti, violando uguaglianza e diritto di difesa", "Era troppo favorevole ai contribuenti", "Violava la riserva di legge", "Era contrario al diritto UE"], "Esempio classico di violazione dell'uguaglianza (dover pagare prima di poter ricorrere).", 39]
  ],
  open: [
    ["Commenta l'art. 2 della Costituzione.", "Riconosce (non concede) i diritti inviolabili, come singolo e nelle formazioni sociali; caratteri (assoluti, inalienabili, imprescrittibili, irrinunciabili); spettano anche agli stranieri; fattispecie aperta (nuovi diritti); doveri inderogabili di solidarietà politica, economica e sociale (artt. 4, 30, 52, 53, 54); principio personalista e pluralista.", 32],
    ["Illustra il principio di uguaglianza.", "Art. 3 c.1 formale: davanti alla legge, divieti di distinzione (sesso, razza, lingua, religione, opinioni politiche, condizioni personali e sociali), ragionevolezza, giudizio triangolare; vale anche per stranieri. C.2 sostanziale: rimozione degli ostacoli, Stato sociale, azioni positive (parità di genere, doppia preferenza).", 39],
    ["Libertà di riunione (art. 17).", "Riunione pacifica e senz'armi; differenza con assembramento e associazione; luogo privato, aperto al pubblico (nessun preavviso), pubblico (preavviso al questore 3 gg prima, divieto solo per comprovati motivi di sicurezza o incolumità pubblica); il preavviso non è autorizzazione; riunioni elettorali.", 6],
    ["Diritto alla salute.", "Art. 32: unico diritto 'fondamentale'; diritto sociale (SSN 1978, cure gratuite indigenti) e di libertà (integrità, risarcimento); TSO solo per legge e nel rispetto della persona; rifiuto delle cure; l. 219/2017 DAT; bilanciamento con risorse e altri diritti (Ilva); materia concorrente, LEP statali.", 14],
    ["Laicità dello Stato.", "Principio supremo ricavato dalla Corte (sent. 203/1989) da artt. 2, 3, 7, 8, 19, 20: non indifferenza ma equidistanza e imparzialità verso le confessioni, distinzione tra ordine civile e religioso, garanzia del pluralismo. Dopo il 1984 abolita la religione di Stato; incostituzionali norme penali di favore; crocifisso (CEDU).", 36]
  ]
});

window.CH.push({
  id: 7,
  title: "Le forme di governo",
  short: "Forme di governo",
  exam: [5, 22, 17],
  key: [
    "La <b>forma di governo</b> indica come il potere politico è distribuito tra gli organi costituzionali (soprattutto Parlamento, Governo, Capo dello Stato).",
    "<b>Presidenziale</b> (USA): Presidente eletto dal popolo, capo dello Stato e del Governo; nessun rapporto di fiducia; separazione rigida dei poteri (Congresso non sfiducia, Presidente non scioglie).",
    "<b>Parlamentare</b> (Italia, Regno Unito, Germania): il Governo deve avere la <b>fiducia</b> del Parlamento; il Capo dello Stato ha funzioni di garanzia. Può essere a prevalenza del Governo/primo ministro (Westminster) o del Parlamento (Italia della prima Repubblica).",
    "<b>Semipresidenziale</b> (Francia, V Repubblica): Presidente eletto dal popolo con poteri significativi + Governo guidato da un primo ministro che necessita della fiducia; possibile <b>coabitazione</b>.",
    "<b>Direttoriale</b> (Svizzera): direttorio collegiale di <b>7</b> membri (Consiglio federale) eletto dall'Assemblea federale, <b>senza rapporto di fiducia</b> e senza scioglimento; presidenza annuale a rotazione, <b>nessuna gerarchia</b> tra i membri; democrazia consociativa.",
    "<b>Premier elettivo</b> (Israele 1992–2001): premier eletto direttamente; sfiducia → scioglimento del Parlamento (<i>aut simul stabunt aut simul cadent</i>). Lo stesso meccanismo si usa in Italia per Regioni e Comuni.",
    "Attenzione: nel riassunto c'è scritto che nel direttorio svizzero ci sarebbe una funzione \"gerarchica\": è un refuso, tra i membri <b>non c'è gerarchia</b>."
  ],
  map: ["Forme di governo", [
    ["Presidenziale – USA", ["Presidente eletto dal popolo", "No fiducia, no scioglimento", "Separazione rigida"]],
    ["Parlamentare – Italia", ["Rapporto di fiducia", "Capo dello Stato garante", "Scioglimento anticipato"]],
    ["Semipresidenziale – Francia", ["Presidente eletto + Primo ministro", "Fiducia verso il Governo", "Coabitazione"]],
    ["Direttoriale – Svizzera", ["Consiglio federale di 7", "Eletto dall'Assemblea federale", "No fiducia, presidenza a rotazione annuale"]],
    ["Premier elettivo", ["Simul stabunt simul cadent", "Regioni e Comuni italiani"]]
  ]],
  mcq: [
    ["Nel governo direttoriale svizzero il Consiglio federale è composto da:", ["7 membri eletti dall'Assemblea federale", "5 membri eletti dal popolo", "9 membri nominati dai cantoni", "Un Presidente e i suoi ministri"], "La presidenza dura un anno, ruota tra i membri ed è solo di rappresentanza.", 5],
    ["Nel governo direttoriale:", ["Non c'è rapporto di fiducia: il Parlamento elegge il Governo ma non può sfiduciarlo", "Il Governo deve ottenere la fiducia ogni anno", "Il Governo può sciogliere il Parlamento", "Il Presidente è eletto dal popolo"], "Né sfiducia né scioglimento: i due organi sono stabili per la durata del mandato.", 5],
    ["Nel Consiglio federale svizzero tra i membri c'è:", ["Nessuna gerarchia: direzione collegiale", "Una gerarchia guidata dal Presidente", "Un primo ministro con poteri di revoca", "Un vicepresidente con poteri di veto"], "Democrazia consociativa: rappresenta cantoni, gruppi linguistici e religiosi, maggiori partiti.", 5],
    ["Quale forma di governo è caratterizzata dalla «coabitazione»?", ["Semipresidenziale (Francia)", "Presidenziale (USA)", "Direttoriale (Svizzera)", "Parlamentare (Regno Unito)"], "Quando il Presidente e la maggioranza parlamentare sono di colore politico diverso.", 5],
    ["Nella forma di governo presidenziale:", ["Il Presidente è eletto dal popolo e non c'è rapporto di fiducia con il Parlamento", "Il Governo necessita della fiducia del Congresso", "Il Presidente è eletto dal Parlamento", "Il Presidente può sciogliere il Congresso"], "Modello USA: separazione rigida dei poteri.", 5],
    ["L'Italia è una:", ["Repubblica parlamentare", "Repubblica presidenziale", "Repubblica semipresidenziale", "Repubblica direttoriale"], "Il Governo deve avere la fiducia di entrambe le Camere (art. 94).", 22],
    ["Il principio «simul stabunt, simul cadent» si applica in Italia:", ["Al Presidente della Regione eletto direttamente e al Consiglio regionale (e a sindaco e consiglio comunale)", "Al Presidente della Repubblica e al Parlamento", "Al Governo e alla Corte costituzionale", "Ai giudici e al CSM"], "Se cade il vertice eletto direttamente, si torna al voto anche per l'assemblea.", 34]
  ],
  open: [
    ["Che cos'è il governo direttoriale? Confrontalo con le altre forme di governo.", "Esecutivo collegiale (direttorio) eletto dal Parlamento, vertice dello Stato e del Governo; Svizzera: Consiglio federale di 7 eletto dall'Assemblea federale, niente fiducia né scioglimento, nessuna gerarchia, presidenza annuale a rotazione, democrazia consociativa. Confronto: presidenziale (USA), parlamentare (Italia), semipresidenziale (Francia).", 5]
  ]
});

window.CH.push({
  id: 8,
  title: "La sovranità popolare",
  short: "Sovranità popolare",
  exam: [25, 26, 40, 22],
  key: [
    "<b>Art. 1</b>: la sovranità appartiene al popolo, che la esercita nelle forme e nei limiti della Costituzione.",
    "<b>Art. 48</b>: voto <b>personale, eguale, libero e segreto</b>; è un <b>dovere civico</b>. Elettorato attivo a 18 anni (anche per il Senato dal 2021). Limitazioni solo per incapacità civile, sentenza penale irrevocabile o indegnità morale. Voto degli italiani all'estero (circoscrizione Estero).",
    "<b>Sistemi elettorali</b>: maggioritari (<b>plurality</b> a turno unico – UK; <b>majority</b> a doppio turno – Francia), proporzionali (correttivi: soglie, premio di maggioranza), misti.",
    "Storia: proporzionale (1948–93) → <b>Mattarellum</b> (1993, 75% uninominale) → <b>l. 270/2005</b> (proporzionale con premio, liste bloccate; illegittima per sent. 1/2014) → Italicum (sent. 35/2017) → <b>Rosatellum l. 165/2017</b> (≈3/8 uninominali, ≈5/8 proporzionale; soglie 3% liste, 10% coalizioni).",
    "<b>Referendum abrogativo</b> (art. 75): 500.000 elettori o 5 Consigli regionali; esclusi leggi tributarie e di bilancio, amnistia e indulto, autorizzazione a ratificare trattati; quorum: maggioranza degli aventi diritto.",
    "Altri referendum: costituzionale (art. 138, senza quorum), territoriali (art. 132–133), regionali (statuti, art. 123).",
    "<b>Partiti</b> (art. 49): associazioni libere per concorrere con metodo democratico a determinare la politica nazionale. Altri strumenti: <b>iniziativa legislativa popolare</b> (50.000 firme), <b>petizione</b> (art. 50)."
  ],
  map: ["Sovranità popolare", [
    ["Voto – art. 48", ["Personale, eguale, libero, segreto", "Dovere civico", "18 anni"]],
    ["Sistemi elettorali", ["Maggioritario: plurality / majority", "Proporzionale: soglie, premio", "Misto: Rosatellum 2017"]],
    ["Referendum", ["Abrogativo – art. 75", "Costituzionale – art. 138", "Territoriali e regionali"]],
    ["Partecipazione", ["Partiti – art. 49", "Iniziativa popolare 50.000 firme", "Petizione – art. 50"]]
  ]],
  mcq: [
    ["Nel sistema maggioritario «plurality»:", ["Vince il candidato che ottiene più voti (maggioranza relativa) in un turno unico", "Serve il 50%+1 dei voti", "Si va sempre al ballottaggio", "I seggi sono divisi in proporzione"], "First past the post: Regno Unito, USA.", 25],
    ["Nel sistema «majority» a doppio turno:", ["Se nessuno supera il 50% dei voti si va a un secondo turno", "Vince sempre chi ha più voti al primo turno", "Non ci sono collegi uninominali", "Si usa il metodo d'Hondt"], "Francia (Assemblea nazionale: soglia per accedere al secondo turno 12,5% degli iscritti); in Italia i sindaci dei Comuni sopra 15.000 abitanti.", 25],
    ["Il principale vantaggio dei sistemi maggioritari è:", ["La governabilità (maggioranze chiare, bipolarismo)", "La massima rappresentatività", "La tutela dei partiti piccoli", "L'assenza di collegi"], "Lo svantaggio è il sacrificio della rappresentatività.", 25],
    ["L'attuale legge elettorale per il Parlamento (l. 165/2017) è:", ["Mista: circa 3/8 dei seggi in collegi uninominali e 5/8 con il proporzionale", "Proporzionale pura", "Maggioritaria a doppio turno", "Proporzionale con premio di maggioranza alla lista"], "Soglie: 3% per le liste, 10% per le coalizioni.", 26],
    ["La sentenza della Corte costituzionale 1/2014 ha dichiarato illegittimi, della legge 270/2005:", ["Il premio di maggioranza senza soglia minima e le liste bloccate lunghe", "Le soglie di sbarramento", "I collegi uninominali", "Il voto degli italiani all'estero"], "L'Italicum (l. 52/2015) è stato a sua volta corretto dalla sent. 35/2017.", 26],
    ["La legge Mattarella (1993) prevedeva:", ["75% dei seggi in collegi uninominali maggioritari e 25% proporzionale", "Un proporzionale puro", "Un premio di maggioranza di 340 seggi", "Il doppio turno"], "Sistema misto in vigore fino al 2005.", 26],
    ["Quali sono i caratteri del voto secondo l'art. 48?", ["Personale, eguale, libero e segreto", "Obbligatorio, pubblico e diretto", "Personale, ponderato e segreto", "Libero, plurimo e palese"], "Il voto è anche un dovere civico (non sanzionato).", 26],
    ["Chi può chiedere il referendum abrogativo?", ["500.000 elettori o 5 Consigli regionali", "1/5 dei membri di una Camera", "50.000 elettori", "Il Governo"], "1/5 dei parlamentari di una Camera può chiedere invece il referendum costituzionale.", 40],
    ["Quale legge NON può essere sottoposta a referendum abrogativo per espressa previsione dell'art. 75?", ["Legge di amnistia", "Legge elettorale", "Legge sulla caccia", "Legge sul divorzio"], "Esclusi: leggi tributarie e di bilancio, amnistia e indulto, autorizzazione a ratificare trattati. Le leggi elettorali sono ammesse solo con quesiti parziali.", 40],
    ["Il quorum di validità del referendum abrogativo è:", ["La partecipazione della maggioranza degli aventi diritto al voto", "Il 30% degli elettori", "Non c'è quorum", "La maggioranza dei votanti alle ultime politiche"], "Il quorum ridotto (votanti alle ultime politiche) era previsto dalla riforma 2016, respinta.", 40],
    ["Chi giudica l'ammissibilità del referendum abrogativo?", ["La Corte costituzionale", "L'Ufficio centrale per il referendum presso la Cassazione", "Il Presidente della Repubblica", "Il Consiglio di Stato"], "La Cassazione verifica la legittimità (firme); la Corte costituzionale l'ammissibilità entro il 10 febbraio.", 40],
    ["Se in un referendum abrogativo vince il no:", ["Lo stesso quesito non può essere riproposto per 5 anni", "Il quesito può essere riproposto l'anno dopo", "La legge è comunque abrogata", "Il Parlamento è sciolto"], "Se vince il sì, il PdR dichiara l'abrogazione con decreto (efficacia differibile fino a 60 giorni).", 40],
    ["Il referendum abrogativo si vota:", ["In una domenica tra il 15 aprile e il 15 giugno", "Insieme alle elezioni politiche", "Il primo lunedì di marzo", "In qualunque data scelta dai promotori"], "Lo indice il PdR su deliberazione del Consiglio dei ministri.", 40],
    ["Per l'iniziativa legislativa popolare servono:", ["50.000 firme di elettori", "500.000 firme", "5.000 firme", "1/10 degli elettori"], "Art. 71.", 20],
    ["Il popolo, con il referendum abrogativo, è definito:", ["Legislatore negativo: può solo eliminare norme, non introdurne di nuove", "Legislatore ordinario", "Potere costituente", "Organo di controllo"], "Per questo la Corte dichiara inammissibili i quesiti manipolativi/propositivi.", 40],
    ["Secondo l'art. 49 i partiti politici:", ["Sono associazioni libere per concorrere con metodo democratico a determinare la politica nazionale", "Sono organi dello Stato", "Devono essere registrati presso la Corte costituzionale", "Possono essere solo tre"], "Espressione del principio pluralista (art. 2).", 38]
  ],
  open: [
    ["Sistema maggioritario: majority e plurality.", "Chi vince prende tutto, collegi uninominali. Plurality: maggioranza relativa, turno unico (UK, USA). Majority: 50%+1, doppio turno eventuale (Francia 12,5% iscritti; sindaci >15.000). Pro: governabilità, bipolarismo, legame eletto-territorio. Contro: rappresentatività, partiti piccoli penalizzati.", 25],
    ["Sistemi elettorali e leggi elettorali italiane.", "Trasformano voti in seggi; la Costituzione non sceglie (art. 48 voto). Maggioritari, proporzionali (soglie, premio), misti. Italia: proporzionale 1948-93, Mattarellum, l. 270/2005 (sent. 1/2014), Italicum (35/2017), Rosatellum 165/2017. Comuni, Regioni, Parlamento europeo (soglia 4%, 76 seggi).", 26],
    ["Referendum abrogativo.", "Art. 75: abroga in tutto o in parte leggi o atti con forza di legge; 500.000 elettori o 5 Consigli regionali; materie escluse + limiti della Corte (Costituzione, leggi a contenuto costituzionalmente vincolato/necessarie, quesito omogeneo e chiaro); procedimento l. 352/1970; quorum 50%+1 aventi diritto; esito, 5 anni; differenza col referendum costituzionale.", 40]
  ]
});
