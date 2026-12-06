# Beta chiusa: come accenderla e come farla

Scritta il 6/12/2026. Serve a far provare Cura Privata a 10–20 persone vere prima di aprirlo a tutti, senza che il sito
sia trovabile su Google.

## Accendere

Sul progetto Vercel (o dove gira il sito), oltre alla configurazione di lancio (`docs/DEPLOY.md`):

| Variabile | Valore |
|---|---|
| `BETA_CHIUSA` | `true` |
| `BETA_CODICI` | un codice per persona, per esempio `ANNA-7K2P:Anna,MARCO-Q8LT:Marco` |
| `BETA_SEGRETO` | una stringa casuale lunga (per esempio `openssl rand -hex 32`) |
| `DEMO_MODE` | `true` per tutta la beta: referti di esempio, pagamenti simulati |
| `ENABLE_INDEXING` | `false` |

Con la beta accesa: ogni pagina senza codice porta a `/beta`; tutte le risposte dicono ai motori di ricerca di non indicizzare;
in alto c'è la riga «Versione di prova · Segnala». Per togliere qualcuno basta togliere il suo codice dall'elenco.

Le segnalazioni si leggono in **Amministrazione → Segnalazioni** (pagina, schermo, chi, stato nuova/vista/risolta).

## Chi invitare (proposta)

- 6–8 persone sopra i 55 anni, che fanno esami del sangue almeno una volta l'anno (il pubblico principale).
- 3–4 persone che hanno avuto di recente una diagnosi o una proposta di intervento (il secondo parere).
- 2–3 figli adulti che seguono la salute di un genitore (la parte Famiglia).
- 2 medici (anche Sara, Elena o Riccardo) per provare il portale dello specialista con la prova a quattro ruoli.

## Messaggio di invito (da adattare)

> Ciao [nome], sto preparando Cura Privata, un sito che spiega i referti in parole semplici e permette di chiedere un
> secondo parere scritto a uno specialista. Ti va di provarlo per due settimane dal telefono? Ci vogliono 10 minuti la prima
> volta. Entra da [indirizzo] con il codice **[CODICE]**. Usa solo i referti di esempio: non caricare i tuoi. Quando qualcosa
> non è chiaro, tocca «Segnala» in alto. Grazie!

## Due settimane

| Giorno | Che cosa chiedere |
|---|---|
| 1 | Entra, guarda la home e dimmi in una frase che cos'è Cura Privata. |
| 2–3 | Fai «Inizia da te» e apri il referto di esempio. |
| 4–6 | Prova a chiedere un secondo parere sulla prova (`/secondo-parere/prova`): arrivi fino al pagamento simulato? |
| 7 | Telefonata di 10 minuti: che cosa ti ha fatto dubitare, che cosa pagheresti. |
| 8–13 | Torna quando vuoi: diari, Market, promemoria. |
| 14 | Ultima domanda: «Lo consiglieresti a un amico? Perché?» |

Il copione dei test con 5 persone è in `TEST_CON_5_PERSONE.md`. Le statistiche senza cookie (`PLAUSIBLE_DOMAIN`) dicono dove
le persone si fermano.

## Che cosa guardare alla fine

1. Quante persone arrivano alla fine del secondo parere di prova.
2. Le tre segnalazioni «Mi sono bloccato» più frequenti: si sistemano per prime.
3. Se la frase della home viene ripetuta giusta da almeno 7 persone su 10.
