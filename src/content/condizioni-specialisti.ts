/**
 * Le condizioni per gli specialisti del secondo parere (6/12/2026, «prossimi miglioramenti»).
 *
 * BOZZA: scritta da noi per far partire il flusso (accettazione online con versione e data), NON è un contratto
 * rivisto. Prima di accogliere uno specialista vero va fatta rileggere e completata dall'avvocato (rapporto di
 * collaborazione, fatturazione dell'onorario, ruoli privacy, foro, recesso). Cambiando il testo si cambia `VERSIONE`:
 * chi aveva accettato la versione precedente la vede di nuovo da accettare.
 */
export const CONDIZIONI_VERSIONE = "bozza-2026-12-06";
export const CONDIZIONI_BOZZA = true;

export const CONDIZIONI: { titolo: string; testo: string }[] = [
  { titolo: "Che cosa fai", testo: "Leggi le richieste di secondo parere che ti vengono affidate e decidi se accettarle. Il parere è scritto, sui documenti che la persona carica e sulle sue domande, senza visita." },
  { titolo: "Quando rispondi", testo: "Accettando un caso indichi entro quanti giorni lavorativi rispondi (al massimo cinque dal pagamento). Se il parere non arriva entro quella data, il caso si chiude da solo, la persona viene rimborsata e l'onorario non è dovuto." },
  { titolo: "Che cosa scrivi", testo: "Il parere ha sempre cinque parti: la domanda, i documenti letti, che cosa ne pensi, che cosa chiedere al proprio medico, i limiti di un parere a distanza. Non prescrivi farmaci e non sostituisci il medico che segue la persona." },
  { titolo: "Il chiarimento", testo: "Dopo il parere la persona può farti una domanda di chiarimento entro sette giorni. Rispondere fa parte del parere." },
  { titolo: "L'onorario", testo: "Scegli il tuo onorario dentro la forchetta indicata nel profilo. La quota di servizio di Cura Privata è un prezzo separato pagato dalla persona: non viene trattenuta dal tuo onorario. L'onorario matura alla firma e diventa pagabile dopo i sette giorni del chiarimento." },
  { titolo: "Riservatezza", testo: "Apri i documenti solo per i casi affidati a te. Ogni apertura è registrata e la persona vede chi li ha aperti e quando. Non scarichi né conservi i documenti fuori dalla piattaforma." },
  { titolo: "Il tuo profilo", testo: "Il profilo pubblico (nome, specialità, curriculum, foto che carichi tu, onorario e tempi) è visibile solo dopo le verifiche: iscrizione all'Albo, assicurazione professionale, accettazione di queste condizioni." },
  { titolo: "Pausa e recesso", testo: "Puoi mettere in pausa le richieste nuove quando vuoi. Puoi lasciare la piattaforma con un preavviso, completando i casi già accettati." },
];
