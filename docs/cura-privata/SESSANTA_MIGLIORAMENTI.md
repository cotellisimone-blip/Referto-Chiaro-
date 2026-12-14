# 60 miglioramenti delle tre sezioni della home (5/12/2026)

Documento delle proposte: https://claude.ai/artifact/NrkfqAMH5ZvyUmm6GCXqqa. Simone: «Tutti quelli che non servono te».
Anteprima: https://claude.ai/artifact/W4SvH6U5MXbRUs7vynLNFo

## Sezione 1 · Quello che puoi migliorare da oggi, gratis
- Home: domanda «Che cosa vuoi migliorare?» (7 risposte), tessere con due letture e «Inizia», Movimento e Stress, dato personale per chi è entrato (`home-b/tessere-personali.tsx`).
- /integratori: `#cerca` (frasi UE sì/no, avvertenza; NIENTE dose: le schede non danno quantità), `#sommali` (limiti EFSA), schede brevi delle categorie del Market.
- Intestino: `#fibre`, 14 giorni, FAQ. Alimentazione: `#calcola-proteine`, `#girovita`, `#piatto`, `#menu` di stagione. Sonno: `#ore`.
- Pagine nuove: /prenditi-cura-di-te/movimento, /prenditi-cura-di-te/stress (112, medico, Telefono Amico solo con rimando al sito).
- Diario dell'intestino (scala di Bristol): catalogo, voci, area, PDF, foglio unico, esempio, schema v15.
- Strumenti in `src/components/strumenti-salute/`, dati in `src/content/benessere.ts`. Tutto resta sul telefono (localStorage).

## Sezione 2 · Il Market
- Costo al giorno e contenuto per porzione letti su Redcare il 5/12/2026 (`src/content/market-dati.ts`), «Costa meno al giorno», diciture, avvertenze.
- Cerca e filtri, «la mia lista», pagine /market/[categoria] «Come scegliere», FAQ, notifica al Ministero, avviso commissioni.
- Striscia in home: categorie di stagione (`PerStagione`, scelte sul telefono). Frasi UE «che cosa si può dire» nelle schede.
- Prodotti segnalati: Simbiflor Plus non disponibile su Redcare; 2In Inulina e OTI-D senza prezzo leggibile.

## Sezione 3 · Vicino a casa, e nel tempo
- /vicino-a-te: la tua Regione (CUP online, Fascicolo, 116117), mappa (ricerche Google Maps al posto degli open data), tempi U B D P e percorso di tutela, esenzioni E01–E04, Fascicolo, codici del pronto soccorso, vaccini adulti, farmacia dei servizi, in vacanza.
- /vicino-a-te/[regione]: 21 pagine (`src/content/regioni.ts`, indirizzi verificati il 5/12/2026, da ricontrollare prima del lancio).
- /la-mia-scheda: allergie, farmaci, integratori, contatti; solo sul telefono.
- Home: grafico «Nel tempo» da toccare (esempio), il tuo spazio spiegato.

## Restano a Simone
Farmacista che firma la selezione e «Come scegliamo», medico revisore (testi in bozza), contratto Awin e altre farmacie.
