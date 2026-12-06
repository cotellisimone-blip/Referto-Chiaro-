# I 20 punti per farsi trovare, vendere e far tornare (5 dicembre 2026)

Richiesta di Simone: «puoi farli tutti, nel limite di quando servo io?». Qui c'è che cosa è stato costruito, dove sta e
che cosa si accende con le variabili d'ambiente. In fondo trovi che cosa resta a Simone.

## Farsi trovare

| # | Punto | Che cosa c'è | Dove |
|---|---|---|---|
| 1 | Online e indicizzazione | Pronto da prima: si accende con `ENABLE_INDEXING=true`. Ora la mappa del sito contiene anche `/valori`, `/come-scriviamo` e `/recensioni` | `src/app/sitemap.ts` |
| 2 | Medico revisore con nome | Con `REVISORE_MEDICO` e `REVISIONE_CONTENUTI` le guide, il glossario e le pagine per valore mostrano «Rivista da …», il JSON-LD ha `reviewedBy`/`lastReviewed` e quelle pagine diventano indicizzabili. Pagina `/come-scriviamo` | `src/content/revisione-medica.ts`, `src/lib/seo.ts`, `src/app/come-scriviamo` |
| 3 | Pagine per valore | 26 pagine «TSH alto», «Ferritina bassa», … con risposta breve, fattori, esami letti insieme, quando non aspettare, domande, FAQ e immagine di condivisione. Le trova anche la ricerca del sito | `src/content/valori/`, `src/app/valori/`, `src/components/valori/valore-article.tsx` |
| 4 | Risposte brevi per le AI | «In breve» in cima a ogni pagina per valore, JSON-LD MedicalWebPage + FAQPage, `/llms.txt` con le pagine indicizzabili | `src/app/llms.txt/route.ts` |
| 5 | Velocità | Le pagine nuove sono statiche; il CSS della home era già stato alleggerito il 28/11. La misura vera (PageSpeed) si fa solo con il sito online | — |
| 6 | Video brevi | Sei copioni da 30–45 secondi, da girare | `docs/cura-privata/COPIONI_VIDEO.md` |

## Far comprare

| # | Punto | Che cosa c'è | Dove |
|---|---|---|---|
| 7 | Un pezzo di risultato prima di pagare | «Gratis, già adesso»: quanti valori sono dentro o fuori dall'intervallo stampato e i primi due spiegati. Su telefono sta sotto il pulsante per pagare | `src/domain/reporting/anteprima.ts`, `src/components/area/anteprima-gratis.tsx` |
| 8 | PayPal, Satispay, Google Pay, Apple Pay | Stripe Checkout mostra i metodi attivi nel conto Stripe; la frase sotto il pulsante viene da `METODI_PAGAMENTO`. Opzionale `STRIPE_PAYMENT_METHOD_CONFIGURATION` | `src/lib/payments/metodi.ts` |
| 9 | Chi c'è dietro | Sezione in `/chi-siamo`: fondatore (`PUBLIC_FONDATORE`, `PUBLIC_FONDATORE_FOTO`), azienda (dati del titolare già esistenti), dove stanno i dati (`DATI_REGIONE`), revisore | `src/app/chi-siamo/page.tsx`, `src/domain/titolare.ts` |
| 10 | Una azione principale per pagina | Le pagine nuove hanno un solo pulsante pieno. Le pagine vecchie non sono state rifatte | — |
| 11 | Email a chi si ferma a metà | Valori confermati ma non pagati da 1 a 48 ore: un'email sola, solo con il consenso «Novità via email» | `src/domain/famiglia/relazione-emails.ts` |
| 12 | Contratto Awin | Con `AWIN_MERCHANT_ID` e `AWIN_PUBLISHER_ID` i link del Market diventano link Awin tracciati (Redcare) | `src/content/affiliazione.ts` |

## Far restare

| # | Punto | Che cosa c'è | Dove |
|---|---|---|---|
| 13 | Aggiungi alla schermata Home | Invito accanto al report (Android: un tocco; iPhone: le istruzioni) | `src/components/area/installa-app.tsx` |
| 14 | Tre passi dopo la lettura | Aggiungi un familiare, metti un promemoria, apri un diario: si vede solo finché non li hai fatti | `src/components/area/tre-passi.tsx` |
| 15 | WhatsApp | «Manda su WhatsApp» sulle pagine per valore, sui promemoria e sull'invito a un amico | `src/components/ui/condividi-whatsapp.tsx` |
| 16 | Recensioni | Si scrivono dopo il primo report (email dopo 3–6 giorni); escono in `/recensioni` solo dopo l'approvazione in admin; la media compare da 5 recensioni. Niente recensioni inventate | `src/domain/recensioni/`, `src/app/recensioni`, `src/app/admin/recensioni` |
| 17 | Contenuti di stagione | «Questo mese» in home e un'email al mese (primi 7 giorni), solo con il consenso | `src/content/stagioni.ts`, `src/components/home-b/tema-mese.tsx` |

## Misurare

| # | Punto | Che cosa c'è | Dove |
|---|---|---|---|
| 18 | Statistiche senza cookie | Contatori interni già presenti + Plausible se metti `PLAUSIBLE_DOMAIN` (la CSP si adegua da sola) | `src/lib/statistiche.ts` |
| 19 | Test con 5 persone | Copione, compiti e foglio dei risultati | `docs/cura-privata/TEST_CON_5_PERSONE.md` |
| 20 | Prova A/B della home | Due titoli («La tua salute, tutta in una pagina» / «I tuoi esami, finalmente chiari»), metà e metà; i contatori sono in admin → Funnel. Si spegne con `AB_HOME=false` | `src/lib/prefs-init.ts`, `src/components/home-b/ab-home.tsx` |

## Variabili d'ambiente nuove

`REVISORE_MEDICO="Nome Cognome|Qualifica|Ordine dei Medici di …, n. …"`, `REVISIONE_CONTENUTI=AAAA-MM-GG`,
`METODI_PAGAMENTO`, `STRIPE_PAYMENT_METHOD_CONFIGURATION`, `PUBLIC_FONDATORE="Nome|Ruolo|Frase"`, `PUBLIC_FONDATORE_FOTO`,
`DATI_REGIONE`, `AWIN_MERCHANT_ID`, `AWIN_PUBLISHER_ID`, `PLAUSIBLE_DOMAIN`, `PLAUSIBLE_SRC`, `AB_HOME`.

## Che cosa resta a Simone

1. Un medico revisore con nome, qualifica e numero d'Ordine, che rilegga guide, glossario e pagine per valore (punti
   segnati in `src/content/valori/voci.ts`: PSA, farmaci nominati, emoglobina glicata, globuli bianchi bassi).
2. Il contratto Awin con Redcare (codici merchant e publisher).
3. I dati dell'azienda e il tuo nome, la tua foto e una frase per «Chi c'è dietro».
4. Il conto Stripe vero con PayPal, Satispay e i wallet attivati.
5. Il test con 5 persone vere (il copione è pronto) e i video da girare.
6. La messa online, con `ENABLE_INDEXING=true`, e il dominio su Plausible.
