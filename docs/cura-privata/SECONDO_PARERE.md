# Il secondo parere con gli specialisti (6 dicembre 2026)

Decisione di Simone (con Sara), 6/12/2026: niente medico di base in video. Cura Privata punta su una piattaforma di
secondo parere **specialistico, solo per iscritto**: gli specialisti si iscrivono con il loro curriculum e i loro
servizi, il paziente carica più documenti, racconta che cosa gli hanno detto e proposto e fa le sue domande.
Alle 10:38Z Simone approva tutte le scelte consigliate: «costruisci tutto».

## Scelte fissate

| Tema | Scelta | Dove sta |
|---|---|---|
| Prezzo | onorario dello specialista (70–220 €, lo sceglie lui) + quota di servizio uguale per tutti (29 €): totale 99–249 € | `src/domain/secondo-parere/prezzi.ts` (env `PRICE_QUOTA_PARERE_CENTS`, `PARERE_ONORARIO_MIN_CENTS`, `PARERE_ONORARIO_MAX_CENTS`) |
| Quando si paga | solo dopo che lo specialista ha accettato e ha scritto entro quando risponde (massimo 5 giorni lavorativi) | `src/domain/cases/repository.ts`, `src/app/api/v1/area/casi/[id]/pagamento` |
| Chi smista | «Scegliete voi»: un medico del gruppo (Sara, Elena, Riccardo) affida il caso allo specialista giusto | `kind = 'triage'` in `physicians`, azione `assign` |
| Specialità di partenza | cardiologia, endocrinologia, oncologia, ortopedia, gastroenterologia | `src/domain/secondo-parere/specialita.ts` |
| Forum | NO: «Domande e risposte» curate, solo da pareri con il permesso del paziente, riscritte, approvate dallo specialista che firma | `src/domain/qa/repository.ts`, `/admin/domande` |
| Foto | le carica solo il medico nel suo profilo (JPEG/PNG/WEBP fino a 1,5 MB, riconosciute dai byte); i profili d'esempio non ne hanno | `/medico/profilo`, `api/v1/medico/profilo/foto` |
| Verifiche | un profilo è pubblico solo con Albo FNOMCeO, assicurazione e contratto spuntati | `/admin/medici`, `adminVerify` |
| Parere | sempre cinque parti: la tua domanda, i documenti letti, che cosa ne penso, che cosa chiedere al tuo medico, i limiti; firmato con impronta | `src/domain/secondo-parere/parere.ts` |
| Dopo il parere | un chiarimento compreso entro 7 giorni, voto, permesso di pubblicare | `patientAct` |
| Email | solo avvisi, mai dati sanitari | `notifyPatient`, `notifyPhysician` |

## Pagine

- `/secondo-parere`: la sezione 4 del percorso (sostituisce `/medici` e `/servizi/secondo-parere`, che ora rimandano qui).
- `/secondo-parere/<specialità>`, `/secondo-parere/specialisti` (filtro `?specialita=`), `/secondo-parere/specialisti/<slug>`.
- `/secondo-parere/domande-e-risposte` e le singole voci.
- `/secondo-parere/richiedi`: ponte verso `/area-personale/secondo-parere/nuovo` (il modulo in 5 passi), ricorda la scelta anche dopo l'accesso.
- `/secondo-parere/prova`: quattro ruoli dimostrativi (paziente, specialista, smistamento, amministrazione). Solo con `DEMO_MODE`.
- `/per-i-medici`: per gli specialisti, con la candidatura (in demo non si salva).
- Area: `/area-personale/secondo-parere` (elenco e dettaglio con le tappe), portale `/medico` e `/medico/profilo`, admin `/admin/medici`, `/admin/casi`, `/admin/domande`.

Spento (`ENABLE_SECONDO_PARERE` diverso da `true`): la pagina dice «In arrivo», raccoglie la lista d'attesa e non collega
alcuna sottopagina. Al lancio servono `ENABLE_MEDICI=true` e `ENABLE_SECONDO_PARERE=true` (video e domicilio restano spenti).

## Profili di esempio

Sei specialisti e un medico di smistamento inventati (`src/domain/secondo-parere/esempi.ts`), sempre con la scritta
«Profilo di esempio, non è un medico reale», non indicizzati. Esistono solo in modalità dimostrativa. I nomi veri di Sara,
Elena e Riccardo compaiono solo come gruppo che smista (`src/content/medici.ts`), mai dentro casi inventati.

## Che cosa resta a Simone

- Gli specialisti veri: candidatura, verifica sull'Albo, assicurazione, contratto (bozza da far scrivere all'avvocato).
- Cognomi e numero d'Ordine di Sara, Elena e Riccardo per lo smistamento.
- Avvocato e commercialista: rapporto con lo specialista (chi fattura l'onorario), ruoli privacy, struttura sanitaria sì o no.
- Stripe vero (oggi il pagamento è simulato).

## Prove

- `tests/unit/secondo-parere.test.ts`: prezzi, specialità, racconto, foto, flusso completo con smistamento, RLS, domande e risposte, verifiche.
- `tests/e2e-lancio/secondo-parere.spec.ts`: pagina pubblica, sottopagine e giro completo nell'interfaccia (configurazione di lancio).
