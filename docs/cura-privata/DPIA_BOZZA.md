# Valutazione d'impatto sulla protezione dei dati (DPIA) — BOZZA

**Stato:** bozza tecnica scritta il 6/12/2026 per preparare il lavoro del professionista privacy. **Non è una DPIA valida**:
va completata, verificata e firmata dal titolare con il suo consulente (e, se nominato, dal DPO). I campi tra parentesi
quadre sono da riempire.

Riferimenti: art. 35 GDPR; elenco del Garante dei trattamenti soggetti a DPIA (provvedimento n. 467/2018: dati sanitari
trattati su larga scala, dati di soggetti vulnerabili, uso di tecnologie innovative); linee guida WP248 rev.01.

## 1. Perché serve

Cura Privata tratta **dati relativi alla salute** (art. 9 GDPR): referti caricati dalle persone, racconti clinici e domande
inviati agli specialisti, pareri scritti, diari della salute. Il trattamento usa un modello di intelligenza artificiale per
leggere e spiegare i referti, e coinvolge medici esterni. Due criteri dell'elenco WP248 bastano a rendere la DPIA obbligatoria;
qui ce ne sono almeno tre (dati sanitari, tecnologia innovativa, possibile larga scala e persone fragili o anziane).

## 2. Descrizione dei trattamenti

| Trattamento | Dati | Chi li vede | Base giuridica (da confermare) | Conservazione (proposta) |
|---|---|---|---|---|
| Account e accesso | email, impronta del link di accesso, registro accessi | la persona; l'assistenza solo per sicurezza | art. 6.1.b (contratto) | fino alla cancellazione dell'account |
| Referti caricati e lettura | file PDF/foto cifrati, valori estratti | la persona; il modello AI solo i **nomi** degli esami, mai valori né dati anagrafici | art. 9.2.a (consenso esplicito) | finché la persona li tiene; cancellazione immediata alla revoca |
| Spiegazione del referto | nomi degli esami, testo generato | la persona | art. 9.2.a | come sopra |
| Secondo parere | racconto, domande, documenti scelti, parere firmato | la persona, il medico che smista (solo finché il caso è da smistare), lo specialista affidatario | art. 9.2.a + 9.2.h (da valutare con l'avvocato: chi è titolare del parere medico) | [10 anni per la documentazione sanitaria? da decidere] |
| Pagamenti | importi, stato; i dati della carta restano a Stripe | amministrazione | art. 6.1.b, 6.1.c (fiscale) | 10 anni (obblighi fiscali) |
| Onorari degli specialisti | importi per caso, stato del pagamento | amministrazione, lo specialista per i propri | art. 6.1.b, 6.1.c | 10 anni |
| Diari e promemoria | misure inserite dalla persona | solo la persona | art. 9.2.a | finché la persona li tiene |
| Email di servizio e di relazione | email; **mai dati sanitari nel testo** | — | 6.1.b; 6.1.a per le email di relazione | fino alla revoca |
| Segnalazioni della beta | testo libero, pagina, dimensione dello schermo, nome del codice tester | amministrazione | 6.1.f (interesse legittimo a migliorare il servizio) | fine della beta + 3 mesi |

**Fornitori (responsabili ex art. 28, contratti da firmare):** hosting [Vercel, regione fra1], database [Neon, UE],
email [Resend/Postmark], pagamenti [Stripe], intelligenza artificiale [Anthropic], antivirus [servizio ClamAV scelto],
statistiche [Plausible, senza cookie]. Per ciascuno: DPA, sede dei dati, trasferimenti extra-UE e garanzie (SCC/DPF).

## 3. Necessità e proporzionalità

- **Minimizzazione:** al modello AI arrivano solo i nomi degli esami; le righe con dati anagrafici vengono tolte prima di salvare.
  Le email non contengono dati sanitari. Le segnalazioni dei tester chiedono di non scrivere dati di salute.
- **Limitazione della finalità:** i documenti di un caso li apre solo il medico affidatario; dal 6/12/2026 la persona vede
  chi li ha aperti e quando («Chi ha aperto i tuoi documenti»).
- **Diritti:** esportazione completa, cancellazione dell'account, revoca del consenso ai dati sanitari con cancellazione immediata,
  consensi separati (dati sanitari, condivisione con il medico, pubblicazione anonima tra le domande e risposte, email).
- **Esattezza:** la persona verifica i valori letti prima della spiegazione.

## 4. Rischi per le persone

| Rischio | Probabilità | Gravità | Misure già nel codice | Rischio residuo |
|---|---|---|---|---|
| Accesso non autorizzato ai referti (furto di account) | media | alta | link di accesso a uso singolo, sessioni brevi, limiti di frequenza, RLS nel database | medio: valutare un secondo fattore facoltativo per i pazienti |
| Un medico legge casi non suoi | bassa | alta | RLS per medico, 2FA per medici e amministrazione, registro accessi visibile al paziente | basso |
| File malevolo caricato (malware, PDF con script) | media | media | firma dei byte, blocco PDF attivi anche nascosti in nomi codificati e flussi compressi, immagini con codice rifiutate, **antivirus obbligatorio** con caricamenti veri | basso, se l'antivirus è attivo |
| Fuga dal fornitore AI | bassa | media | solo nomi degli esami, nessun valore né anagrafica | basso |
| Parere sbagliato o frainteso | media | alta | parere in cinque parti con limiti dichiarati, mai diagnosi né prescrizioni, specialisti verificati sull'Albo | medio: dipende dal contratto e dall'assicurazione dei medici |
| Ritardo del parere | media | media | data promessa prima del pagamento, promemoria al medico, **chiusura e rimborso automatici** se scade | basso |
| Email lette da terzi | media | bassa | nessun dato sanitario nelle email | basso |
| Re-identificazione nelle domande e risposte pubbliche | bassa | alta | solo con consenso separato, testo riscritto, approvazione dello specialista, ritiro in ogni momento | basso |
| Perdita dei dati | bassa | alta | database gestito con backup [da verificare il piano di Neon], cifratura dei file con chiave separata | [da verificare] |

## 5. Misure ancora da prendere prima dei dati reali

1. Contratti ex art. 28 con tutti i fornitori e verifica dei trasferimenti.
2. Servizio antivirus attivo (`CLAMAV_HOST`) e raggiungibile solo dal sito.
3. Registro dei trattamenti (art. 30) e informativa definitiva (oggi bozza).
4. Decisione sui ruoli nel secondo parere: lo specialista è titolare autonomo del parere? Cura Privata è responsabile? Contitolarità?
5. Tempi di conservazione definitivi per casi e pareri.
6. Procedura di violazione dei dati (72 ore, art. 33) con un responsabile nominato.
7. Penetration test indipendente.
8. Parere su MDR/IVDR e AI Act per la spiegazione automatica dei referti.

## 6. Conclusione (da compilare)

[Il titolare, sentito il consulente, ritiene il rischio residuo accettabile / non accettabile. In caso di rischio residuo alto:
consultazione preventiva del Garante, art. 36.]

Firma del titolare: [ ] · Data: [ ] · Parere del DPO: [ ]
