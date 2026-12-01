// Piano di studio giorno per giorno fino all'esame (15 dicembre 2026).
// Ogni attività ha un'azione: read:N (leggi capitolo), map:N (mappa), quiz:N (quiz capitolo),
// exam:a,b,c (studia/ripeti domande d'esame), review (ripasso errori), daily (ripasso intelligente),
// sim (simulazione d'esame), numbers (numeri chiave), updates (tabella aggiornamenti)
window.PLAN = [
  { d: "2026-12-02", title: "Basi: ordinamento, Stato, diritto internazionale", tasks: [
    ["Leggi la scheda e il riassunto del cap. 1", "read:1"], ["Mappa del cap. 1", "map:1"],
    ["Leggi cap. 2 (Stato) e cap. 3 (internazionale)", "read:2"], ["Quiz cap. 1, 2 e 3", "quiz:1,2,3"],
    ["⭐ Studia le domande d'esame 32 (art. 2) e 38 (personalista/pluralista)", "exam:32,38"],
    ["Ripeti a voce le due risposte lampo, poi fai i flashcard", "exam:32,38"] ] },
  { d: "2026-12-03", title: "Fonti del diritto (1ª parte)", tasks: [
    ["Ripasso intelligente (10 minuti)", "daily"], ["Leggi cap. 5 fino alla legge ordinaria (§1-12)", "read:5"], ["Mappa del cap. 5", "map:5"],
    ["⭐ Studia domande 33 (conflitti tra norme), 12 (riserva di legge), 16 (legalità), 23 (regolamenti)", "exam:33,12,16,23"],
    ["Quiz cap. 5", "quiz:5"] ] },
  { d: "2026-12-04", title: "Fonti del diritto (2ª parte): atti del Governo", tasks: [
    ["Ripasso errori di ieri", "review"], ["Leggi cap. 5 §13-18 (decreti)", "read:5"],
    ["⭐ Studia domande 10 (d.l. e d.lgs.), 1 (potestà legislativa), 13 (regolamenti parlamentari)", "exam:10,1,13"],
    ["Quiz cap. 5 (di nuovo: punta al 90%)", "quiz:5"], ["Numeri chiave: prima passata", "numbers"] ] },
  { d: "2026-12-05", title: "Unione europea", tasks: [
    ["Ripasso intelligente", "daily"], ["Leggi cap. 4", "read:4"], ["Mappa del cap. 4", "map:4"],
    ["⭐ Studia domande 4 (direttive), 30 (fonti derivate), 29 (UE e Corte costituzionale)", "exam:4,30,29"],
    ["Quiz cap. 4", "quiz:4"] ] },
  { d: "2026-12-06", title: "Diritti fondamentali (1ª parte)", tasks: [
    ["Ripasso errori", "review"], ["Leggi cap. 6 §1-14", "read:6"], ["Mappa del cap. 6", "map:6"],
    ["⭐ Studia domande 39 (uguaglianza), 24 (riserva di giurisdizione), 6 (art. 17), 14 (salute)", "exam:39,24,6,14"],
    ["Quiz cap. 6", "quiz:6"] ] },
  { d: "2026-12-07", title: "Diritti (2ª parte), Stato e Chiesa + primo bilancio", tasks: [
    ["Leggi cap. 6 §15-27", "read:6"],
    ["⭐ Studia domande 31 (art. 7), 35 (Patti Lateranensi), 36 (laicità)", "exam:31,35,36"],
    ["Quiz cap. 6 (seconda volta)", "quiz:6"],
    ["Simulazione d'esame (prima prova)", "sim"], ["Ripasso errori della settimana", "review"] ] },
  { d: "2026-12-08", title: "Forme di governo e sovranità popolare", tasks: [
    ["Ripasso intelligente", "daily"], ["Leggi cap. 7 e cap. 8", "read:7"], ["Mappe cap. 7 e 8", "map:8"],
    ["⭐ Studia domande 5 (direttoriale), 25 (maggioritario), 26 (sistemi elettorali), 40 (referendum)", "exam:5,25,26,40"],
    ["Quiz cap. 7 e 8", "quiz:7,8"] ] },
  { d: "2026-12-09", title: "Il Parlamento", tasks: [
    ["Ripasso errori", "review"], ["Leggi cap. 9", "read:9"], ["Mappa del cap. 9", "map:9"],
    ["⭐ Studia domande 19 (bicameralismo), 20 (procedimento legislativo), 3 (commissioni), 22 (ruolo del Parlamento)", "exam:19,20,3,22"],
    ["Quiz cap. 9", "quiz:9"], ["Numeri chiave: seconda passata", "numbers"] ] },
  { d: "2026-12-10", title: "Presidente della Repubblica e Governo", tasks: [
    ["Ripasso intelligente", "daily"], ["Leggi cap. 10 e 11", "read:10"], ["Mappe cap. 10 e 11", "map:11"],
    ["⭐ Studia domande 15 (PdR), 8 (formazione del Governo), 21 (PdC), 17 (questione di fiducia)", "exam:15,8,21,17"],
    ["Quiz cap. 10 e 11", "quiz:10,11"] ] },
  { d: "2026-12-11", title: "Regioni, enti locali, pubblica amministrazione", tasks: [
    ["Ripasso errori", "review"], ["Leggi cap. 12 e 13", "read:12"], ["Mappe cap. 12 e 13", "map:12"],
    ["⭐ Studia domande 37 (art. 117), 34 (autonomia regioni), 18 (enti territoriali), 11 (sussidiarietà), 9 (decentramento), 2 (Consiglio di Stato)", "exam:37,34,18,11,9,2"],
    ["Quiz cap. 12 e 13", "quiz:12,13"] ] },
  { d: "2026-12-12", title: "Magistratura e Corte costituzionale", tasks: [
    ["Ripasso intelligente", "daily"], ["Leggi cap. 14 e 15", "read:14"], ["Mappe cap. 14 e 15", "map:15"],
    ["⭐ Studia domande 7 (CSM), 27 (funzioni della Corte), 28 (via incidentale)", "exam:7,27,28"],
    ["Quiz cap. 14 e 15", "quiz:14,15"], ["Tabella aggiornamenti (dispense vs oggi)", "updates"] ] },
  { d: "2026-12-13", title: "Ripasso generale delle 40 domande", tasks: [
    ["Flashcard di TUTTE le 40 domande d'esame", "exam:all"], ["Ripasso errori (fino a svuotarlo)", "review"],
    ["Simulazione d'esame completa", "sim"], ["Numeri chiave: terza passata", "numbers"] ] },
  { d: "2026-12-14", title: "Ultimo ripasso (leggero!)", tasks: [
    ["Solo le domande segnate in rosso/arancione", "review"], ["Rileggi le risposte lampo di tutte le 40 domande", "exam:all"],
    ["Ripassa tutte le mappe concettuali", "map:all"], ["Tabella aggiornamenti", "updates"], ["Dormi almeno 8 ore 😴", ""] ] },
  { d: "2026-12-15", title: "ESAME 🍀", tasks: [
    ["Colazione + 15 minuti sui numeri chiave", "numbers"], ["Rileggi le risposte lampo delle domande più sbagliate", "review"],
    ["Ricorda: inizia sempre con definizione + articolo della Costituzione", ""] ] }
];
