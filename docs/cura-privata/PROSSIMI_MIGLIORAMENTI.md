# Prossimi miglioramenti (6 dicembre 2026)

Simone, 6/12/2026: «fai tutto quello che puoi senza il mio aiuto e senza account, stando molto attento a non peggiorare la
grafica». Poi: la home NON va semplificata. Quattro punti, tutti senza bisogno di account esterni.

## 1. Beta chiusa
| Che cosa | Dove |
|---|---|
| Cancello con codice (`BETA_CHIUSA`, `BETA_CODICI`, `BETA_SEGRETO`), noindex su tutto | `src/lib/beta.ts`, `src/proxy.ts`, `/beta` |
| «Segnala» in alto per i tester (anche con `BETA_SEGNALAZIONI`) | `src/components/beta/segnala.tsx`, `api/v1/public/segnalazioni` |
| Segnalazioni in amministrazione | `/admin/segnalazioni` |
| Come accenderla, chi invitare, messaggio, due settimane | `BETA_CHIUSA.md` |
| Un'unica PR verso `main` con tutto il lavoro dalla #10 alla #14 | ramo `claude/project-thread-vcn20r` |

## 2. Secondo parere che funziona davvero
| Che cosa | Dove |
|---|---|
| Promemoria allo specialista il giorno prima della scadenza | `src/domain/cases/scadenze.ts` (cron ogni notte, o «Controlla le scadenze adesso» in `/admin/casi`) |
| Tempo scaduto → caso chiuso, rimborso totale, email senza dati sanitari | idem; il paziente vede «Il parere non è arrivato in tempo» |
| Richiesta non letta per 3 giorni lavorativi → chiusa senza addebito; accettata e non pagata per 7 giorni → chiusa | idem |
| Registro degli onorari: onorario e quota separati, pagabile dopo i 7 giorni del chiarimento, CSV per il commercialista | tabella `payouts`, `/admin/onorari` |
| Stripe Connect pronto ma spento (`STRIPE_CONNECT`): conto dello specialista e trasferimento dell'onorario | `src/lib/payments/connect.ts`, `api/v1/medico/incassi`, `api/v1/admin/onorari/[id]` |
| Condizioni per gli specialisti accettate online (versione e data), verifica «contratto» automatica. **BOZZA da far rivedere all'avvocato** | `src/content/condizioni-specialisti.ts`, `/medico/profilo` |
| Collegamento alla ricerca sull'Albo FNOMCeO nella scheda di ogni candidato | `/admin/medici` |
| Portale del medico: riepilogo (da fare, in scadenza, onorari del mese, voto medio), casi ordinati per scadenza con colore, «I tuoi onorari» | `src/components/medico/portal.tsx` |

## 3. Alleggerire
- **Home: non toccata** (decisione di Simone).
- Market: nella pagina generale ogni categoria mostra frasi UE, avvertenza e i tre prodotti; «che cos'è», «come si trova»,
  «come capire se ha senso» e le domande frequenti restano nella pagina della categoria. Da 68 a 57 schermate di telefono,
  stessa grafica. Per tornare indietro: togliere `compatto` in `src/app/market/page.tsx`.

## 4. Sicurezza dei dati
| Che cosa | Dove |
|---|---|
| PDF: script nascosti con nomi codificati (`/J#61vaScript`) o in flussi compressi, più `/SubmitForm`, `/ImportData`, `/GoToE` | `src/providers/upload/validate.ts` |
| Immagini con codice attivo nascosto (file «poliglotti») | idem |
| Antivirus ClamAV (clamd INSTREAM), fail-closed; con caricamenti veri e senza antivirus il caricamento è rifiutato | `src/providers/upload/antivirus.ts` (`CLAMAV_HOST`, `CLAMAV_PORT`) |
| «Chi ha aperto i tuoi documenti»: nome e ruolo del medico, quando; il paziente lo vede, nessuno lo modifica | tabella `document_access`, dettaglio del caso |
| Bozza della valutazione d'impatto (DPIA) per il consulente privacy | `DPIA_BOZZA.md` |

## Prove
- `tests/unit/prossimi-miglioramenti.test.ts` (14 prove: scadenze, rimborso, onorari, CSV, accessi e RLS, condizioni, PDF, immagini, antivirus con un finto clamd, beta).
- `tests/e2e-lancio/secondo-parere.spec.ts`: il giro completo ora controlla anche accessi, riepilogo, onorari e condizioni.

## Resta a Simone
Account (Vercel, Neon, Stripe, email, servizio ClamAV), codici e persone per la beta, avvocato per le condizioni degli
specialisti e il modello onorario + quota, consulente privacy per completare la DPIA.
