# Cosa impedisce ancora l'uso con pazienti reali

Nessuno di questi punti si risolve con il codice da solo. Finché non sono chiusi, `DEMO_MODE=true` e `PRODUCTION_COMPLIANCE_APPROVED=false`.

## A. Demo pubblica con dati inventati
- [x] Indicazione visibile «versione dimostrativa / dati inventati» su ogni pagina
- [x] Nessun campo che accetti dati sanitari personali
- [x] Nessun medico, testimonianza, statistica o certificazione inventati
- [x] Test automatici di accessibilità e responsive
- [ ] Revisione professionale di copy, privacy e cookie
- [ ] Dati del titolare e contatti reali pubblicati
- [x] Header di sicurezza nell'app (CSP, HSTS, nosniff, frame-ancestors, Permissions-Policy). Limite noto: `script-src 'unsafe-inline'` perché le pagine statiche con Cache Components non possono usare nonce per richiesta — da irrigidire con hash o nonce quando il rendering diventa dinamico

## B. Elaborazione di referti reali
- [ ] Parere formale su inquadramento MDR/IVDR e destinazione d'uso
- [ ] Valutazione AI Act applicabile
- [ ] Basi giuridiche GDPR art. 6 e condizione art. 9, informative, registro trattamenti
- [ ] DPIA e misure conseguenti — bozza tecnica in `docs/cura-privata/DPIA_BOZZA.md` (6/12/2026), da completare con il consulente
- [ ] DPA con i fornitori (hosting, storage, OCR, AI) e valutazione dei trasferimenti
- [ ] Medico supervisore: revisione clinica del glossario e delle frasi standard
- [x] Pipeline upload: firma dei byte (PDF/JPEG/PNG/WEBP), blocco dei PDF con script o allegati, limite 4 MB e 10 pagine, cifratura AES-256-GCM nel database (`FILE_ENCRYPTION_KEY`), RLS, cancellazione con il documento, con la revoca del consenso e con l'account — implementata (8/11/2026)
- [ ] Scansione antivirus dei file caricati — **codice pronto il 6/12/2026** (`src/providers/upload/antivirus.ts`, ClamAV, fail-closed): manca il servizio ClamAV attivo (`CLAMAV_HOST`)
- [x] Lettura: PDF digitali senza AI; foto/scansioni con Claude (vision); ogni campo ancorato alla lettera alla riga sorgente; righe con dati anagrafici nascoste prima di salvare o strutturare; verifica utente obbligatoria — implementata
- [x] Spiegazione con Claude: al modello solo i nomi degli esami (mai valori), filtro di linguaggio con secondo tentativo e ripiego sul glossario, controllo di coerenza, registro `ai_runs` senza contenuti — implementata
- [x] Autenticazione (link via email), ownership, RLS, audit append-only — implementati; invio email reale con Resend/Postmark (8/11/2026); migrazioni verificate su PostgreSQL 16 con utente non superuser
- [x] Set automatico di integrità valori/citazioni e linguaggio: `tests/ai-eval` + `docs/AI_VALUTAZIONE.md` (13 referti sintetici, 30 testi avversari, 50 manomissioni)
- [ ] Valutazione dal vivo con il modello scelto (`EVAL_LIVE=1 npm run eval:ai`) e revisione indipendente di un campione di spiegazioni da parte di un medico
- [ ] DPA con Anthropic (AI), Neon/Supabase (database), Vercel (hosting), Resend/Postmark (email), Stripe; verifica della regione di inferenza e dei trasferimenti extra-UE
- [ ] Penetration test
- [ ] Approvazione interna registrata per l'attivazione

## C. Pagamenti
- [ ] Ragione sociale, fatturazione, trattamento IVA
- [ ] Termini, recesso, rimborsi pubblicati e approvati
- [x] Checkout Stripe con webhook firmati e idempotenti — implementato in modalità test/simulata; le chiavi live restano bloccate dal gate `livePayments`
- [x] Coerenza modalità sul webhook: con chiave di test si accettano solo eventi di test, con chiave live solo eventi live e solo a gate aperto; email di conferma del pagamento (8/11/2026)

## D. Secondo parere medico
- [ ] Medici reclutati, abilitazione e specialità verificate
- [ ] Contratti, responsabilità professionale, eventuali autorizzazioni sanitarie
- [ ] Prezzi, disponibilità e tempi reali per specialità
- [x] Portale medico con 2FA (TOTP), accesso ai documenti registrato, parere firmato con impronta — implementato come simulazione; la firma qualificata/FEA e la verifica dell'abilitazione (albo) restano da fare
- [x] Gestione rifiuto del caso e rimborsi — rimborso automatico se il parere non arriva in tempo (6/12/2026); con Stripe vero il rimborso va ancora eseguito a mano (`order-refund-required` nel registro)

## E. Contenuti pubblici e indicizzazione (guide e glossario)
- [x] Guide agli esami e glossario scritti come bozze con `reviewStatus: "draft-needs-clinical-review"`, avviso visibile su ogni pagina
- [x] Validazione automatica: schema, frasi diagnostiche/prescrittive vietate, fonti solo da domini istituzionali, riferimenti incrociati risolti
- [x] Indicizzazione spenta per default: `robots` noindex, `robots.txt` disallow, sitemap vuota finché `ENABLE_INDEXING` non è esattamente `"true"`
- [ ] Revisione clinica di ogni guida e voce da parte di un medico identificato (aggiornare `reviewStatus` e `lastUpdated`)
- [ ] Responsabile editoriale e procedura di aggiornamento periodico dichiarati
- [ ] Dominio reale e `PUBLIC_BASE_URL` impostati prima di accendere l'indicizzazione (canonical e sitemap usano quel valore)

## F. Sicurezza e protezione dei dati (dopo l'audit del 7/11/2026)

Vedi `docs/AUDIT_ESTERNO.md`. Prima di qualsiasi dato reale:

- [ ] `MFA_SECRET_KEY` impostata (64 caratteri esadecimali) e `TRUST_PROXY=true` solo dietro un reverse proxy fidato.
- [ ] `DEMO_MODE` dichiarato esplicitamente (`false` in produzione); chiavi di pagamento presenti, altrimenti il checkout si blocca.
- [ ] Titolare, contatto privacy e DPO inseriti nell'informativa; informativa, cookie e termini verificati da un professionista (oggi «BOZZA»).
- [ ] DPIA, registro dei trattamenti, contratti con i fornitori.
- [ ] Penetration test esterno.
- [x] Limitatore di richieste condiviso tra istanze (tabella PostgreSQL) per accesso, 2FA e caricamenti.

## G. Messa online (vedi `docs/DEPLOY.md`)

- [x] Configurazione Vercel (`vercel.json`, regione Francoforte, cron di ripresa dei lavori, durata funzioni), schema incluso nelle funzioni serverless
- [x] Migrazioni al deploy (`npm run db:migrate`, idempotente, con lock e verifica del ruolo RLS); `npm run setup` e `npm run keys`
- [x] Lavori lunghi (lettura, AI) eseguiti dopo la risposta (`after`) e fuori dalle transazioni; cron protetto da `CRON_SECRET`
- [ ] Repository su GitHub (account sospeso al 7/11/2026) → collegamento a Vercel
- [ ] Account e chiavi: Neon, Vercel, Resend, Stripe (test), Anthropic; dominio puntato a Vercel

## H. Punto di Partenza (pacchetto V3, 11/11/2026)

Strumento gratuito, tutto nel browser: nessuna risposta salvata o inviata al server (solo contatori anonimi di passo), PDF generato sul dispositivo. Interruttore: `ENABLE_PUNTO_DI_PARTENZA="false"` lo spegne ovunque.

- [x] Contenuti curati e versionati (`src/content/punto-di-partenza.ts`, versione `PDP_CONTENT_VERSION`), regole fisse, nessuna AI, nessun punteggio di salute, nessuna prescrizione; test di copy safety
- [ ] Revisione dei contenuti da parte di un medico identificato: aggiornare `reviewStatus`, `reviewedAt`, `reviewedBy` per le 10 aree e il box «Non di routine»
- [ ] Fonti puntuali verificate (gli URL attuali sono quelli del pacchetto e pagine istituzionali generali) e data dell'ultima revisione pubblicata
- [ ] Responsabile editoriale dichiarato
- [ ] Parere su destinazione d'uso / MDR (Regola 11) per questo strumento specifico
- [ ] Prima di attivare `ENABLE_PUNTO_DI_PARTENZA_SAVE` (salvataggio nell'area personale, oggi non implementato e bloccato dal gate di conformità): consenso dedicato, DPIA aggiornata

## Prezzi e servizi contro i concorrenti (2/12/2026)
Le 15 proposte approvate da Simone (vedi `docs/cura-privata/CONCORRENTI_PROPOSTE.md`). Prima del lancio:
- [ ] Avvocato: testo del confronto con i prezzi di mercato (D.Lgs. 145/2007, pubblicità comparativa). Finché manca, `CONFRONTO_PREZZI=false`
- [ ] Avvocato e commercialista: garanzia «primo referto rimborsato» e «medico entro 24 ore o non paghi» nei Termini, con il recesso
- [ ] Rimborso vero su Stripe: oggi con Stripe l'ordine riceve `refund_requested_at` e una voce di audit «order-refund-required», il rimborso si fa a mano dalla dashboard
- [ ] Codici partner: solo dopo un accordo scritto (`PARTNER_CODES="CODICE:farmacia,…"`); i codici di prova valgono solo con `DEMO_MODE` acceso
- [ ] Referto nella tua lingua: controlli di sicurezza nelle altre lingue e revisione di una persona madrelingua per ognuna, prima di aprire
- [ ] Laboratori, aziende, farmacie, assicurazioni: oggi solo pagine e liste d'attesa, nessun accordo firmato
- [ ] Piano Famiglia e pacchetto: prezzi decisi (39 €/anno, 3,90 €/mese, 17,90 € per 3 referti) da confermare con il commercialista (IVA, ricevute)

## Selezione Cura Privata in una farmacia online (2/12/2026)
Affiliazione con UNA farmacia online (`src/content/affiliazione.ts`, `/vai/{prodotto}`). Finché manca la configurazione, lo Scaffale mostra solo esempi dichiarati.
- [ ] Contratto con la farmacia (rete di affiliazione, per esempio Awin) e logo ministeriale per la vendita online verificato
- [ ] `AFFILIATE_FARMACIA_NOME`, `AFFILIATE_FARMACIA_DOMINIO`, `AFFILIATE_FARMACIA_LINK` e, per ogni prodotto, `partnerUrl` in `src/content/scaffale.ts`
- [ ] Un farmacista rivede e firma la selezione: `FARMACISTA_SELEZIONE="nome|iscrizione all'Ordine|AAAA-MM-GG"`
- [ ] Avvocato: testo dell'avviso di affiliazione e criteri pubblici della pagina /scaffale
