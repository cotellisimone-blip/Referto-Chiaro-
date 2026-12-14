# Battere i concorrenti con prezzo e servizi (2/12/2026)

Analisi dei concorrenti con prezzi reali: https://claude.ai/artifact/5C8CMKxA3rHY7awWEHv36m.
Simone ha detto «sì a tutto» alle 15 proposte. Fonte unica dei testi e dei prezzi: `src/domain/convenienza.ts`
(il piano Famiglia sta in `src/domain/famiglia/piano.ts`).

| Proposta | Che cosa c'è nel sito | Interruttore |
|---|---|---|
| P1 Pacchetto da 3 referti, 17,90 € | Acquisto in «Pacchetto e piano» (`/area-personale/acquisti`); ogni referto del pacchetto costa 0 € e si riceve subito; non scadono | `PACCHETTO_REFERTI`, `PRICE_PACCHETTO3_CENTS` |
| P2 Piano Famiglia 39 €/anno o 3,90 € per un mese | Attivo: 24 referti l'anno (+2 per ogni mese), 10 € in meno su ogni videoconsulto; nessun rinnovo automatico | `PRICE_FAMIGLIA_*` |
| P3 Medico entro 24 ore o non paghi | Garanzia scritta su Prezzi, Medici e nel percorso del videoconsulto (si paga solo dopo la conferma) | con i medici |
| P4 Secondo parere: sintesi entro 5 giorni lavorativi | Testi di listino e FAQ (il servizio resta «In arrivo») | `ENABLE_SECONDO_PARERE` |
| P5 Primo referto rimborsato entro 14 giorni | Pulsante nella pagina dell'ordine, una volta sola; il rimborso non ridà la promozione | `RIMBORSO_PRIMO_REFERTO` |
| P6 Confronto con il mercato, senza nomi | Sezione «Quanto si paga di solito» su Prezzi | `CONFRONTO_PREZZI` (avvocato prima del lancio) |
| P7 Codice partner, primo referto gratis | Campo «Hai un codice?» prima di pagare; codici di prova FARMACIA-PROVA, MEDICO-PROVA, AZIENDA-PROVA solo in demo | `PARTNER_CODES` |
| S1 Il referto nella tua lingua | Pagina `/referto-nella-tua-lingua` con lista d'attesa (6 lingue) | — |
| S2 15 minuti sul referto, 39 € | Formato «breve» del videoconsulto (`/richiedi/videoconsulto?formato=breve`) | `PRICE_DOMANDE_REFERTO_CENTS` |
| S3 Prenota gli esami di base | Pagina `/prevenzione/prenota-esami` con lista d'attesa | — |
| S4 Segui un genitore | Dentro il piano Famiglia | — |
| S5 Calendario della prevenzione | `/prevenzione/calendario`: età e sesso → screening gratuiti del Servizio sanitario | — |
| S6 Per le aziende | `/per-le-aziende`, modulo di contatto | — |
| S7 Farmacie amiche | `/farmacie-amiche`, cartolina di esempio, modulo | — |
| S8 Assicurazioni e partner | `/per-i-partner`, modulo | — |

Che cosa manca prima del lancio: `docs/PRODUCTION_GATES.md`, sezione «Prezzi e servizi contro i concorrenti».
