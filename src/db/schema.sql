-- Cura Privata — schema v1 (PostgreSQL 16 / PGlite)
-- Ogni tabella con dati personali ha RLS: un utente vede solo le proprie righe.
-- L'applicazione apre ogni transazione con: SET LOCAL ROLE app_rls; SET LOCAL app.user_id = '<uuid>'.

CREATE TABLE IF NOT EXISTS schema_migrations (
  version integer PRIMARY KEY,
  applied_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY,
  email text NOT NULL UNIQUE,
  display_name text,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  last_login_at timestamptz,
  deleted_at timestamptz
);

CREATE TABLE IF NOT EXISTS magic_links (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash text NOT NULL UNIQUE,
  purpose text NOT NULL CHECK (purpose IN ('login', 'signup')),
  expires_at timestamptz NOT NULL,
  used_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sessions (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash text NOT NULL UNIQUE,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  revoked_at timestamptz
);

CREATE TABLE IF NOT EXISTS consents (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind text NOT NULL,
  version text NOT NULL,
  granted boolean NOT NULL,
  recorded_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS documents (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title text NOT NULL,
  source_kind text NOT NULL CHECK (source_kind IN ('synthetic', 'upload')),
  source_ref text NOT NULL,
  status text NOT NULL CHECK (status IN ('queued', 'extracting', 'needs-verification', 'verified', 'ready', 'error')),
  extracted jsonb,
  verification jsonb,
  error_message text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS documents_user_idx ON documents(user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS reports (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  document_id uuid NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
  service text NOT NULL CHECK (service IN ('essenziale', 'completo')),
  status text NOT NULL CHECK (status IN ('queued', 'processing', 'ready', 'error')),
  explanation jsonb,
  policy_version text,
  error_message text,
  created_at timestamptz NOT NULL DEFAULT now(),
  generated_at timestamptz
);
CREATE INDEX IF NOT EXISTS reports_user_idx ON reports(user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS dossiers (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title text NOT NULL,
  document_ids uuid[] NOT NULL,
  status text NOT NULL CHECK (status IN ('queued', 'processing', 'ready', 'error')),
  content jsonb,
  error_message text,
  created_at timestamptz NOT NULL DEFAULT now(),
  generated_at timestamptz
);

CREATE TABLE IF NOT EXISTS jobs (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind text NOT NULL CHECK (kind IN ('extract-document', 'generate-report', 'generate-dossier')),
  target_id uuid NOT NULL,
  status text NOT NULL CHECK (status IN ('queued', 'running', 'done', 'failed')),
  attempts integer NOT NULL DEFAULT 0,
  last_error text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Registro append-only: nessun UPDATE/DELETE concesso al ruolo applicativo.
CREATE TABLE IF NOT EXISTS audit_log (
  id uuid PRIMARY KEY,
  user_id uuid,
  actor text NOT NULL,
  action text NOT NULL,
  target text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Ruolo applicativo senza privilegi di proprietario: la RLS si applica davvero.
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'app_rls') THEN
    CREATE ROLE app_rls NOLOGIN;
  END IF;
END $$;
GRANT USAGE ON SCHEMA public TO app_rls;
GRANT SELECT, INSERT, UPDATE, DELETE ON users, magic_links, sessions, consents, documents, reports, dossiers, jobs TO app_rls;
GRANT SELECT, INSERT ON audit_log TO app_rls;
-- Il ruolo applicativo può aggiornare solo le colonne «proprie» di users: mai ruolo, 2FA, is_demo.
REVOKE UPDATE ON users FROM app_rls;
GRANT UPDATE (email, display_name, deleted_at, last_login_at) ON users TO app_rls;
-- Registro: ognuno legge solo le proprie voci; inserimento sempre consentito; mai UPDATE/DELETE.
ALTER TABLE audit_log ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS audit_select_own ON audit_log;
CREATE POLICY audit_select_own ON audit_log FOR SELECT USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);
DROP POLICY IF EXISTS audit_insert ON audit_log;
CREATE POLICY audit_insert ON audit_log FOR INSERT WITH CHECK (true);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE consents ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE dossiers ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE magic_links ENABLE ROW LEVEL SECURITY;

-- NULLIF(current_setting(..., true), '') è NULL se non impostato o azzerato: nessuna riga visibile.
DROP POLICY IF EXISTS users_self ON users;
CREATE POLICY users_self ON users USING (id = NULLIF(current_setting('app.user_id', true), '')::uuid);
DROP POLICY IF EXISTS consents_owner ON consents;
CREATE POLICY consents_owner ON consents USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid) WITH CHECK (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);
DROP POLICY IF EXISTS documents_owner ON documents;
CREATE POLICY documents_owner ON documents USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid) WITH CHECK (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);
DROP POLICY IF EXISTS reports_owner ON reports;
CREATE POLICY reports_owner ON reports USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid) WITH CHECK (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);
DROP POLICY IF EXISTS dossiers_owner ON dossiers;
CREATE POLICY dossiers_owner ON dossiers USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid) WITH CHECK (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);
DROP POLICY IF EXISTS jobs_owner ON jobs;
CREATE POLICY jobs_owner ON jobs USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid) WITH CHECK (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);
DROP POLICY IF EXISTS sessions_owner ON sessions;
CREATE POLICY sessions_owner ON sessions USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid) WITH CHECK (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);
DROP POLICY IF EXISTS magic_links_owner ON magic_links;
CREATE POLICY magic_links_owner ON magic_links USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid) WITH CHECK (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);

INSERT INTO schema_migrations(version) VALUES (1) ON CONFLICT DO NOTHING;

-- ---------------------------------------------------------------------------
-- Schema v2 (Fase 3): ruoli e 2FA, ordini e pagamenti, lista d'attesa,
-- medici, casi di secondo parere. Tutto idempotente (IF NOT EXISTS).
-- ---------------------------------------------------------------------------

ALTER TABLE users ADD COLUMN IF NOT EXISTS role text NOT NULL DEFAULT 'user';
ALTER TABLE users ADD COLUMN IF NOT EXISTS mfa_secret text;
ALTER TABLE users ADD COLUMN IF NOT EXISTS mfa_enabled_at timestamptz;
-- Ultimo passo TOTP accettato: un codice già usato non vale una seconda volta.
ALTER TABLE users ADD COLUMN IF NOT EXISTS mfa_last_step bigint;
-- Vincolo sui consensi esteso (v3): dichiarazione sull'interessato e consenso per il secondo parere.
-- 27/11/2026: ogni ripetizione di questo vincolo usa l'elenco COMPLETO. Lo schema si riesegue a ogni avvio: con un
-- elenco più corto qui, le righe già salvate con i valori aggiunti dopo lo violavano e il sito non ripartiva.
ALTER TABLE consents DROP CONSTRAINT IF EXISTS consents_kind_check;
ALTER TABLE consents ADD CONSTRAINT consents_kind_check CHECK (kind IN ('terms', 'privacy', 'health-data', 'marketing', 'subject-declaration', 'second-opinion', 'video-consult', 'family-delegation'));
ALTER TABLE sessions ADD COLUMN IF NOT EXISTS mfa_verified_at timestamptz;

-- Ordini: creati dall'utente, aggiornati dal sistema (webhook o pagamento simulato).
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  service text NOT NULL CHECK (service IN ('essenziale', 'completo', 'secondo-parere')),
  document_id uuid REFERENCES documents(id) ON DELETE SET NULL,
  amount_cents integer NOT NULL CHECK (amount_cents >= 0),
  currency text NOT NULL DEFAULT 'eur',
  status text NOT NULL CHECK (status IN ('pending', 'paid', 'failed', 'cancelled', 'refunded')),
  provider text NOT NULL CHECK (provider IN ('simulated', 'stripe-test', 'stripe-live')),
  provider_ref text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  paid_at timestamptz
);
CREATE INDEX IF NOT EXISTS orders_user_idx ON orders(user_id, created_at DESC);

-- Eventi del fornitore di pagamento: idempotenza per id evento. Solo sistema.
CREATE TABLE IF NOT EXISTS payment_events (
  id uuid PRIMARY KEY,
  provider text NOT NULL,
  provider_event_id text NOT NULL UNIQUE,
  kind text NOT NULL,
  order_id uuid REFERENCES orders(id) ON DELETE SET NULL,
  payload jsonb,
  received_at timestamptz NOT NULL DEFAULT now()
);

-- Lista d'attesa pubblica. Solo sistema (scrittura via API pubblica, lettura da admin).
CREATE TABLE IF NOT EXISTS waitlist (
  id uuid PRIMARY KEY,
  email text NOT NULL,
  interest text NOT NULL CHECK (interest IN ('completo', 'secondo-parere', 'strutture', 'archivio', 'visite', 'prevenzione')),
  organization text,
  note text,
  consent_version text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (email, interest)
);
-- Cura Privata (8/11/2026): liste d'attesa per i servizi in preparazione. Idempotente sui database esistenti.
ALTER TABLE waitlist DROP CONSTRAINT IF EXISTS waitlist_interest_check;
ALTER TABLE waitlist ADD CONSTRAINT waitlist_interest_check CHECK (interest IN ('completo', 'secondo-parere', 'strutture', 'archivio', 'visite', 'prevenzione', 'domicilio', 'famiglia', 'lingue', 'esami', 'aziende', 'farmacie', 'partner'));

-- Medici: profilo collegato a un utente con ruolo 'physician'. Verifica a carico dell'admin.
CREATE TABLE IF NOT EXISTS physicians (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  specialty text NOT NULL,
  registration_ref text,
  status text NOT NULL CHECK (status IN ('pending', 'verified', 'suspended')),
  verified_at timestamptz,
  verified_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Casi di secondo parere: il paziente vede i propri, il medico quelli assegnati a lui.
CREATE TABLE IF NOT EXISTS cases (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  document_id uuid REFERENCES documents(id) ON DELETE SET NULL,
  physician_id uuid REFERENCES physicians(id) ON DELETE SET NULL,
  specialty text NOT NULL,
  question text NOT NULL,
  status text NOT NULL CHECK (status IN ('submitted', 'accepted', 'declined', 'answered', 'closed')),
  answer text,
  answer_hash text,
  decline_reason text,
  is_simulated boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  answered_at timestamptz
);
CREATE INDEX IF NOT EXISTS cases_user_idx ON cases(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS cases_physician_idx ON cases(physician_id, created_at DESC);

-- Storico append-only di ogni caso.
CREATE TABLE IF NOT EXISTS case_events (
  id uuid PRIMARY KEY,
  case_id uuid NOT NULL REFERENCES cases(id) ON DELETE CASCADE,
  actor_user_id uuid,
  kind text NOT NULL,
  detail text,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE ON orders TO app_rls;
GRANT SELECT ON physicians TO app_rls;
GRANT SELECT, INSERT, UPDATE ON cases TO app_rls;
GRANT SELECT, INSERT ON case_events TO app_rls;

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE case_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE physicians ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS orders_owner ON orders;
CREATE POLICY orders_owner ON orders USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid) WITH CHECK (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);
-- Il paziente vede i propri casi; il medico (app.physician_id) solo quelli assegnati a lui.
DROP POLICY IF EXISTS cases_patient ON cases;
CREATE POLICY cases_patient ON cases USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid) WITH CHECK (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);
DROP POLICY IF EXISTS cases_physician ON cases;
CREATE POLICY cases_physician ON cases USING (physician_id IS NOT NULL AND physician_id = NULLIF(current_setting('app.physician_id', true), '')::uuid);
DROP POLICY IF EXISTS case_events_visible ON case_events;
CREATE POLICY case_events_visible ON case_events USING (EXISTS (SELECT 1 FROM cases c WHERE c.id = case_events.case_id)) WITH CHECK (EXISTS (SELECT 1 FROM cases c WHERE c.id = case_events.case_id));
-- I profili dei medici verificati sono leggibili (nome e specialità) da chi crea un caso.
DROP POLICY IF EXISTS physicians_public ON physicians;
CREATE POLICY physicians_public ON physicians USING (status = 'verified' OR user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);

INSERT INTO schema_migrations(version) VALUES (2) ON CONFLICT DO NOTHING;

-- ---------------------------------------------------------------------------
-- Schema v3: file caricati (cifrati AES-256-GCM a livello applicativo) e
-- tracciabilità delle elaborazioni AI (solo metadati: modello, versione, token, esito).
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS document_files (
  document_id uuid PRIMARY KEY REFERENCES documents(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mime_type text NOT NULL CHECK (mime_type IN ('application/pdf', 'image/jpeg', 'image/png', 'image/webp')),
  size_bytes integer NOT NULL CHECK (size_bytes > 0 AND size_bytes <= 4194304),
  sha256 text NOT NULL,
  ciphertext bytea NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS ai_runs (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  target_id uuid NOT NULL,
  step text NOT NULL CHECK (step IN ('transcribe', 'structure', 'explain')),
  model text NOT NULL,
  prompt_version text NOT NULL,
  outcome text NOT NULL CHECK (outcome IN ('ok', 'retried-ok', 'sanitized', 'rejected', 'refused', 'error')),
  input_tokens integer,
  output_tokens integer,
  issues jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS ai_runs_created_idx ON ai_runs(created_at DESC);

GRANT SELECT, INSERT, DELETE ON document_files TO app_rls;
GRANT SELECT, INSERT ON ai_runs TO app_rls;
ALTER TABLE document_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_runs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS document_files_owner ON document_files;
CREATE POLICY document_files_owner ON document_files USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid) WITH CHECK (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);
DROP POLICY IF EXISTS ai_runs_owner ON ai_runs;
CREATE POLICY ai_runs_owner ON ai_runs USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid) WITH CHECK (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);

INSERT INTO schema_migrations(version) VALUES (3) ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS rate_limits (
  key text NOT NULL,
  window_start timestamptz NOT NULL,
  count integer NOT NULL DEFAULT 0,
  PRIMARY KEY (key, window_start)
);
-- Solo il sistema (ruolo proprietario) la usa: nessun permesso al ruolo applicativo.
INSERT INTO schema_migrations(version) VALUES (4) ON CONFLICT DO NOTHING;

-- ---------------------------------------------------------------------------
-- Schema v5 (pacchetto «Memorabile», 9/11/2026): tre servizi acquistabili.
--  * ordini collegati a un caso o a un appuntamento (ref_id) e servizio «videoconsulto»;
--  * il caso di secondo parere arriva al medico solo dopo il pagamento (awaiting_payment);
--  * appuntamenti di videoconsulto: richiesta → pagamento → conferma del medico → riepilogo.
-- ---------------------------------------------------------------------------
ALTER TABLE orders ADD COLUMN IF NOT EXISTS ref_id uuid;
ALTER TABLE orders DROP CONSTRAINT IF EXISTS orders_service_check;
ALTER TABLE orders ADD CONSTRAINT orders_service_check CHECK (service IN ('essenziale', 'completo', 'secondo-parere', 'videoconsulto', 'pacchetto3', 'famiglia-anno', 'famiglia-mese', 'regalo3', 'anno-persona'));
CREATE INDEX IF NOT EXISTS orders_ref_idx ON orders(ref_id);
ALTER TABLE cases ADD COLUMN IF NOT EXISTS awaiting_payment boolean NOT NULL DEFAULT false;
ALTER TABLE consents DROP CONSTRAINT IF EXISTS consents_kind_check;
ALTER TABLE consents ADD CONSTRAINT consents_kind_check CHECK (kind IN ('terms', 'privacy', 'health-data', 'marketing', 'subject-declaration', 'second-opinion', 'video-consult', 'family-delegation'));

CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  physician_id uuid REFERENCES physicians(id) ON DELETE SET NULL,
  specialty text NOT NULL,
  reason text NOT NULL,
  -- Fasce orarie preferite: [{ "day": "2026-11-12", "window": "mattina" | "pomeriggio" | "sera" }]
  preferred_slots jsonb NOT NULL,
  document_ids uuid[] NOT NULL DEFAULT '{}',
  status text NOT NULL CHECK (status IN ('requested', 'confirmed', 'declined', 'completed', 'cancelled')),
  awaiting_payment boolean NOT NULL DEFAULT true,
  scheduled_at timestamptz,
  video_url text,
  summary text,
  summary_hash text,
  decline_reason text,
  is_simulated boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz
);
CREATE INDEX IF NOT EXISTS appointments_user_idx ON appointments(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS appointments_physician_idx ON appointments(physician_id, created_at DESC);

GRANT SELECT, INSERT, UPDATE ON appointments TO app_rls;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS appointments_patient ON appointments;
CREATE POLICY appointments_patient ON appointments USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid) WITH CHECK (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);
DROP POLICY IF EXISTS appointments_physician ON appointments;
CREATE POLICY appointments_physician ON appointments USING (physician_id IS NOT NULL AND physician_id = NULLIF(current_setting('app.physician_id', true), '')::uuid);

INSERT INTO schema_migrations(version) VALUES (5) ON CONFLICT DO NOTHING;

-- Evoluzione v2 (11/11/2026): promozione «primo referto» una sola volta per cliente.
-- Si salva solo un'impronta (SHA-256) dell'email normalizzata, mai l'email: resta anche se l'account
-- viene cancellato, così la promozione non si riottiene ricreando l'account. Solo sistema (nessuna policy).
ALTER TABLE orders ADD COLUMN IF NOT EXISTS promo text;
CREATE TABLE IF NOT EXISTS promo_claims (
  email_hash text NOT NULL,
  promo text NOT NULL,
  order_id uuid,
  claimed_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (email_hash, promo)
);
ALTER TABLE promo_claims ENABLE ROW LEVEL SECURITY;
INSERT INTO schema_migrations(version) VALUES (6) ON CONFLICT DO NOTHING;

-- Evoluzione v2: contatori aggregati del funnel pubblico (visita → CTA). Solo giorno, evento, conteggio:
-- nessun utente, nessun cookie, nessun indirizzo IP. Solo sistema.
CREATE TABLE IF NOT EXISTS funnel_daily (
  day date NOT NULL,
  event text NOT NULL,
  count integer NOT NULL DEFAULT 0,
  PRIMARY KEY (day, event)
);
ALTER TABLE funnel_daily ENABLE ROW LEVEL SECURITY;
INSERT INTO schema_migrations(version) VALUES (7) ON CONFLICT DO NOTHING;

-- Ciclo 2, fase 2 (misurare la vetrina): gli stessi contatori anonimi, divisi per sorgente della visita
-- (elenco chiuso in src/domain/metrics/funnel.ts). Giorno, sorgente, evento, conteggio: niente altro. Solo sistema.
CREATE TABLE IF NOT EXISTS funnel_source_daily (
  day date NOT NULL,
  source text NOT NULL CHECK (source IN ('diretto', 'google', 'facebook', 'instagram', 'tiktok', 'whatsapp', 'email', 'medico', 'altro')),
  event text NOT NULL,
  count integer NOT NULL DEFAULT 0,
  PRIMARY KEY (day, source, event)
);
ALTER TABLE funnel_source_daily ENABLE ROW LEVEL SECURITY;
-- Sorgente dell'iscrizione alla lista d'attesa (stesso elenco chiuso; vuota per le iscrizioni precedenti).
-- Ciclo 4 (12/11/2026): «Avvisami nella mia zona». Interesse per la visita a domicilio e CAP facoltativo
-- (solo 5 cifre: è una zona, non un indirizzo), per capire dove c'è domanda.
ALTER TABLE waitlist DROP CONSTRAINT IF EXISTS waitlist_interest_check;
ALTER TABLE waitlist ADD CONSTRAINT waitlist_interest_check CHECK (interest IN ('completo', 'secondo-parere', 'strutture', 'archivio', 'visite', 'prevenzione', 'domicilio', 'famiglia', 'lingue', 'esami', 'aziende', 'farmacie', 'partner'));
ALTER TABLE waitlist ADD COLUMN IF NOT EXISTS cap text CHECK (cap IS NULL OR cap ~ '^[0-9]{5}$');
ALTER TABLE waitlist ADD COLUMN IF NOT EXISTS source text CHECK (source IS NULL OR source IN ('diretto', 'google', 'facebook', 'instagram', 'tiktok', 'whatsapp', 'email', 'medico', 'altro'));
INSERT INTO schema_migrations(version) VALUES (8) ON CONFLICT DO NOTHING;

-- ---------------------------------------------------------------------------
-- Schema v9 (13/11/2026): salute nel tempo e famiglia.
--  * family_profiles: i familiari di cui il titolare gestisce i referti, con la dichiarazione della base
--    (consenso, genitore di minore, tutela). Il titolare non ha una riga: è profile_id NULL.
--  * documents.profile_id: a chi appartiene il referto.
--  * reminders: visite, controlli da ripetere, altro. Le date le mette la persona.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS family_profiles (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 40),
  relation text NOT NULL CHECK (relation IN ('genitore', 'figlio', 'partner', 'nonno', 'altro')),
  birth_year integer CHECK (birth_year IS NULL OR (birth_year BETWEEN 1900 AND 2100)),
  basis text NOT NULL CHECK (basis IN ('consenso', 'genitore-minore', 'tutela')),
  basis_version text NOT NULL,
  basis_declared_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS family_profiles_user_idx ON family_profiles(user_id, created_at);
ALTER TABLE documents ADD COLUMN IF NOT EXISTS profile_id uuid REFERENCES family_profiles(id) ON DELETE CASCADE;

CREATE TABLE IF NOT EXISTS reminders (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  profile_id uuid REFERENCES family_profiles(id) ON DELETE CASCADE,
  kind text NOT NULL CHECK (kind IN ('visita', 'controllo', 'altro')),
  title text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 80),
  due_date date NOT NULL,
  note text CHECK (note IS NULL OR char_length(note) <= 300),
  questions jsonb NOT NULL DEFAULT '[]',
  done_at timestamptz,
  email_sent_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS reminders_user_idx ON reminders(user_id, due_date);
CREATE INDEX IF NOT EXISTS reminders_due_idx ON reminders(due_date) WHERE done_at IS NULL AND email_sent_at IS NULL;

GRANT SELECT, INSERT, UPDATE, DELETE ON family_profiles, reminders TO app_rls;
ALTER TABLE family_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE reminders ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS family_profiles_owner ON family_profiles;
CREATE POLICY family_profiles_owner ON family_profiles USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid) WITH CHECK (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);
DROP POLICY IF EXISTS reminders_owner ON reminders;
CREATE POLICY reminders_owner ON reminders USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid) WITH CHECK (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);

ALTER TABLE consents DROP CONSTRAINT IF EXISTS consents_kind_check;
ALTER TABLE consents ADD CONSTRAINT consents_kind_check CHECK (kind IN ('terms', 'privacy', 'health-data', 'marketing', 'subject-declaration', 'second-opinion', 'video-consult', 'family-delegation'));
ALTER TABLE waitlist DROP CONSTRAINT IF EXISTS waitlist_interest_check;
ALTER TABLE waitlist ADD CONSTRAINT waitlist_interest_check CHECK (interest IN ('completo', 'secondo-parere', 'strutture', 'archivio', 'visite', 'prevenzione', 'domicilio', 'famiglia', 'lingue', 'esami', 'aziende', 'farmacie', 'partner'));
INSERT INTO schema_migrations(version) VALUES (9) ON CONFLICT DO NOTHING;

-- 18/11/2026 (terzo giro, punto 3): il nome del referto lo scegliamo noi (tipo e data del prelievo) finché la persona
-- non lo cambia; da quel momento title_custom = true e non lo tocchiamo più.
ALTER TABLE documents ADD COLUMN IF NOT EXISTS title_custom boolean NOT NULL DEFAULT false;
INSERT INTO schema_migrations(version) VALUES (10) ON CONFLICT DO NOTHING;

-- ---------------------------------------------------------------------------
-- Schema v11 (21/11/2026): diari della salute (pressione, glicemia, mal di testa).
--  * diary_entries: una misura o un episodio, scritti dalla persona per sé o per un familiare (profile_id).
--    `at` è data e ora locali di chi misura («2026-11-21T07:30»): il mattino resta mattino.
--    `data` contiene i numeri (validati dall'API con zod); il sito li riassume e non li valuta.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS diary_entries (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  profile_id uuid REFERENCES family_profiles(id) ON DELETE CASCADE,
  diary text NOT NULL CHECK (diary IN ('pressione', 'glicemia', 'cefalea', 'sonno', 'peso', 'respiro')),
  at text NOT NULL CHECK (at ~ '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$'),
  data jsonb NOT NULL,
  note text CHECK (note IS NULL OR char_length(note) <= 200),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS diary_entries_user_idx ON diary_entries(user_id, diary, at);
GRANT SELECT, INSERT, UPDATE, DELETE ON diary_entries TO app_rls;
ALTER TABLE diary_entries ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS diary_entries_owner ON diary_entries;
CREATE POLICY diary_entries_owner ON diary_entries USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid) WITH CHECK (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);
INSERT INTO schema_migrations(version) VALUES (11) ON CONFLICT DO NOTHING;

-- ---------------------------------------------------------------------------
-- Schema v12 (22/11/2026): tre diari in più (sonno, peso, respiro). Il vincolo si ricrea: chi ha già la v11
-- lo ha con i soli tre diari di partenza. Rieseguibile: prima si toglie, poi si rimette.
-- ---------------------------------------------------------------------------
ALTER TABLE diary_entries DROP CONSTRAINT IF EXISTS diary_entries_diary_check;
ALTER TABLE diary_entries ADD CONSTRAINT diary_entries_diary_check CHECK (diary IN ('pressione', 'glicemia', 'cefalea', 'sonno', 'peso', 'respiro'));
INSERT INTO schema_migrations(version) VALUES (12) ON CONFLICT DO NOTHING;

-- ---------------------------------------------------------------------------
-- Schema v13 (2/12/2026, «Battere i concorrenti con prezzo e servizi», sì di Simone a tutte le 15 proposte):
--  * ordini per il pacchetto da 3 referti e per il piano Famiglia (anno o un mese, senza rinnovo automatico);
--  * referto_credits: referti già pagati con il pacchetto, che la persona usa quando vuole (non scadono);
--  * family_plans: fino a quando il piano Famiglia è attivo, e quanti referti ha già usato nel periodo;
--  * orders.refund_requested_at: la persona ha chiesto il rimborso del primo referto (garanzia di 14 giorni).
-- I vincoli ripetuti più sopra (ordini, liste d'attesa) hanno già l'elenco completo: riavviare non fallisce.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS referto_credits (
  user_id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  credits integer NOT NULL DEFAULT 0 CHECK (credits >= 0),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON referto_credits TO app_rls;
ALTER TABLE referto_credits ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS referto_credits_owner ON referto_credits;
CREATE POLICY referto_credits_owner ON referto_credits USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);

CREATE TABLE IF NOT EXISTS family_plans (
  user_id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  started_at timestamptz NOT NULL DEFAULT now(),
  active_until timestamptz NOT NULL,
  referti_used integer NOT NULL DEFAULT 0 CHECK (referti_used >= 0),
  -- Referti inclusi nel periodo pagato: 24 con l'anno, 2 per ogni mese (src/domain/famiglia/piano.ts).
  referti_limit integer NOT NULL DEFAULT 0 CHECK (referti_limit >= 0),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON family_plans TO app_rls;
ALTER TABLE family_plans ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS family_plans_owner ON family_plans;
CREATE POLICY family_plans_owner ON family_plans USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);

ALTER TABLE orders ADD COLUMN IF NOT EXISTS refund_requested_at timestamptz;
INSERT INTO schema_migrations(version) VALUES (13) ON CONFLICT DO NOTHING;

-- ---------------------------------------------------------------------------
-- Schema v14 (3/12/2026, Market e clienti che tornano, decisioni di Simone):
--  * ordini per il regalo (tre referti da regalare) e per «Il tuo anno» (una persona, nessun rinnovo automatico);
--  * personal_plans: fino a quando «Il tuo anno» è attivo e quanti referti ha già usato;
--  * gift_codes: il codice del regalo; chi lo usa riceve i referti tra i suoi crediti;
--  * invite_codes / invite_rewards: «Invita un amico» (il primo referto dell'amico gratis, un referto a chi invita);
--  * email_log: le email di benvenuto e di riepilogo partono una volta sola, solo con il consenso «marketing»;
--  * reviews: le recensioni vere, pubblicate solo con il permesso e dopo la nostra lettura.
-- ---------------------------------------------------------------------------
ALTER TABLE orders DROP CONSTRAINT IF EXISTS orders_service_check;
ALTER TABLE orders ADD CONSTRAINT orders_service_check CHECK (service IN ('essenziale', 'completo', 'secondo-parere', 'videoconsulto', 'pacchetto3', 'famiglia-anno', 'famiglia-mese', 'regalo3', 'anno-persona'));

CREATE TABLE IF NOT EXISTS personal_plans (
  user_id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  started_at timestamptz NOT NULL DEFAULT now(),
  active_until timestamptz NOT NULL,
  referti_used integer NOT NULL DEFAULT 0 CHECK (referti_used >= 0),
  referti_limit integer NOT NULL DEFAULT 0 CHECK (referti_limit >= 0),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON personal_plans TO app_rls;
ALTER TABLE personal_plans ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS personal_plans_owner ON personal_plans;
CREATE POLICY personal_plans_owner ON personal_plans USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);

CREATE TABLE IF NOT EXISTS gift_codes (
  code text PRIMARY KEY,
  order_id uuid NOT NULL UNIQUE REFERENCES orders(id) ON DELETE CASCADE,
  buyer_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  referti integer NOT NULL CHECK (referti > 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  redeemed_by uuid REFERENCES users(id) ON DELETE SET NULL,
  redeemed_at timestamptz
);
GRANT SELECT ON gift_codes TO app_rls;
ALTER TABLE gift_codes ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS gift_codes_buyer ON gift_codes;
CREATE POLICY gift_codes_buyer ON gift_codes USING (buyer_id = NULLIF(current_setting('app.user_id', true), '')::uuid);

CREATE TABLE IF NOT EXISTS invite_codes (
  user_id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  code text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON invite_codes TO app_rls;
ALTER TABLE invite_codes ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS invite_codes_owner ON invite_codes;
CREATE POLICY invite_codes_owner ON invite_codes USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);

CREATE TABLE IF NOT EXISTS invite_rewards (
  order_id uuid PRIMARY KEY REFERENCES orders(id) ON DELETE CASCADE,
  inviter_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  rewarded boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON invite_rewards TO app_rls;
ALTER TABLE invite_rewards ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS invite_rewards_owner ON invite_rewards;
CREATE POLICY invite_rewards_owner ON invite_rewards USING (inviter_id = NULLIF(current_setting('app.user_id', true), '')::uuid);

CREATE TABLE IF NOT EXISTS email_log (
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind text NOT NULL,
  ref text NOT NULL DEFAULT '',
  sent_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, kind, ref)
);
ALTER TABLE email_log ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  stars integer NOT NULL CHECK (stars BETWEEN 1 AND 5),
  body text NOT NULL CHECK (char_length(body) BETWEEN 10 AND 600),
  first_name text CHECK (first_name IS NULL OR char_length(first_name) <= 40),
  publish_ok boolean NOT NULL DEFAULT false,
  approved_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON reviews TO app_rls;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS reviews_owner ON reviews;
CREATE POLICY reviews_owner ON reviews USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid) WITH CHECK (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);
INSERT INTO schema_migrations(version) VALUES (14) ON CONFLICT DO NOTHING;

-- ---------------------------------------------------------------------------
-- Schema v15 (5/12/2026): il diario dell'intestino (scala di Bristol). Il vincolo si ricrea, come nella v12.
-- ---------------------------------------------------------------------------
ALTER TABLE diary_entries DROP CONSTRAINT IF EXISTS diary_entries_diary_check;
ALTER TABLE diary_entries ADD CONSTRAINT diary_entries_diary_check CHECK (diary IN ('pressione', 'glicemia', 'cefalea', 'sonno', 'peso', 'respiro', 'intestino'));
INSERT INTO schema_migrations(version) VALUES (15) ON CONFLICT DO NOTHING;

-- ---------------------------------------------------------------------------
-- Schema v16 (6/12/2026, Simone: «una piattaforma pazzesca di second opinion», tutto per email):
--  * medici: profilo pubblico dello specialista (curriculum, foto caricata dal medico, onorario, tempi, capacità),
--    candidatura dal sito (status 'pending' finché l'amministrazione non verifica Ordine e assicurazione),
--    ruolo 'triage' per i medici che smistano i casi («Scegliete voi»);
--  * casi: racconto guidato, più documenti (case_attachments), richiesta di integrazioni, onorario + quota servizio,
--    data entro cui arriva il parere, parere in cinque parti, una domanda di chiarimento, consenso alla pubblicazione;
--  * domande e risposte: versioni anonime dei pareri chiusi, con il consenso del paziente e la firma dello specialista.
-- ---------------------------------------------------------------------------
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS kind text NOT NULL DEFAULT 'specialist';
ALTER TABLE physicians DROP CONSTRAINT IF EXISTS physicians_kind_check;
ALTER TABLE physicians ADD CONSTRAINT physicians_kind_check CHECK (kind IN ('specialist', 'triage'));
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS slug text;
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS title text;
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS specialty_slug text;
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS ordine text;
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS workplace text;
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS city text;
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS years_experience integer CHECK (years_experience IS NULL OR years_experience BETWEEN 0 AND 60);
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS bio text CHECK (bio IS NULL OR char_length(bio) <= 900);
-- Curriculum: { formazione: string[], esperienze: string[], temi: string[] } (righe brevi scritte dal medico).
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS cv jsonb NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS fee_cents integer;
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS response_days integer NOT NULL DEFAULT 5 CHECK (response_days BETWEEN 1 AND 5);
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS weekly_capacity integer NOT NULL DEFAULT 5 CHECK (weekly_capacity BETWEEN 1 AND 50);
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS paused boolean NOT NULL DEFAULT false;
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS vat_number text;
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS insurance text;
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS phone text;
-- Verifiche dell'amministrazione, una per voce: { albo: iso, assicurazione: iso, contratto: iso }.
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS checks jsonb NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS is_example boolean NOT NULL DEFAULT false;
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS photo bytea;
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS photo_mime text CHECK (photo_mime IS NULL OR photo_mime IN ('image/jpeg', 'image/png', 'image/webp'));
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS photo_updated_at timestamptz;
CREATE UNIQUE INDEX IF NOT EXISTS physicians_slug_idx ON physicians(slug) WHERE slug IS NOT NULL;

ALTER TABLE cases DROP CONSTRAINT IF EXISTS cases_status_check;
ALTER TABLE cases ADD CONSTRAINT cases_status_check CHECK (status IN ('triage', 'submitted', 'info-requested', 'accepted', 'declined', 'answered', 'closed'));
-- Racconto guidato: { detto, proposto, farmaci, domande: string[] }.
ALTER TABLE cases ADD COLUMN IF NOT EXISTS story jsonb;
ALTER TABLE cases ADD COLUMN IF NOT EXISTS chosen_by text NOT NULL DEFAULT 'patient' CHECK (chosen_by IN ('patient', 'triage'));
ALTER TABLE cases ADD COLUMN IF NOT EXISTS triage_physician_id uuid REFERENCES physicians(id) ON DELETE SET NULL;
ALTER TABLE cases ADD COLUMN IF NOT EXISTS triage_note text;
ALTER TABLE cases ADD COLUMN IF NOT EXISTS fee_cents integer;
ALTER TABLE cases ADD COLUMN IF NOT EXISTS service_fee_cents integer;
ALTER TABLE cases ADD COLUMN IF NOT EXISTS response_days integer CHECK (response_days IS NULL OR response_days BETWEEN 1 AND 5);
ALTER TABLE cases ADD COLUMN IF NOT EXISTS accepted_at timestamptz;
ALTER TABLE cases ADD COLUMN IF NOT EXISTS due_at timestamptz;
ALTER TABLE cases ADD COLUMN IF NOT EXISTS info_request text;
ALTER TABLE cases ADD COLUMN IF NOT EXISTS info_reply text;
-- Parere in cinque parti: { domanda, documenti, valutazione, perIlTuoMedico, limiti }. `answer` resta il testo intero firmato.
ALTER TABLE cases ADD COLUMN IF NOT EXISTS opinion jsonb;
ALTER TABLE cases ADD COLUMN IF NOT EXISTS followup_question text;
ALTER TABLE cases ADD COLUMN IF NOT EXISTS followup_asked_at timestamptz;
ALTER TABLE cases ADD COLUMN IF NOT EXISTS followup_answer text;
ALTER TABLE cases ADD COLUMN IF NOT EXISTS followup_answered_at timestamptz;
ALTER TABLE cases ADD COLUMN IF NOT EXISTS publish_consent boolean NOT NULL DEFAULT false;
ALTER TABLE cases ADD COLUMN IF NOT EXISTS rating integer CHECK (rating IS NULL OR rating BETWEEN 1 AND 5);
CREATE INDEX IF NOT EXISTS cases_triage_idx ON cases(triage_physician_id, created_at DESC);

-- Il medico vede i casi assegnati a lui come specialista o come medico che smista.
DROP POLICY IF EXISTS cases_physician ON cases;
CREATE POLICY cases_physician ON cases USING (
  (physician_id IS NOT NULL AND physician_id = NULLIF(current_setting('app.physician_id', true), '')::uuid)
  OR (triage_physician_id IS NOT NULL AND triage_physician_id = NULLIF(current_setting('app.physician_id', true), '')::uuid)
);

-- Documenti di un caso: un referto dell'archivio (document_id) o un allegato descritto dal paziente.
-- Nella versione dimostrativa gli allegati sono solo esempi inventati (synthetic = true, nessun file).
CREATE TABLE IF NOT EXISTS case_attachments (
  id uuid PRIMARY KEY,
  case_id uuid NOT NULL REFERENCES cases(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  document_id uuid REFERENCES documents(id) ON DELETE SET NULL,
  title text NOT NULL CHECK (char_length(title) BETWEEN 2 AND 140),
  kind text NOT NULL CHECK (kind IN ('referto', 'lettera', 'immagine', 'altro')),
  summary text CHECK (summary IS NULL OR char_length(summary) <= 2000),
  synthetic boolean NOT NULL DEFAULT true,
  added_after_request boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS case_attachments_case_idx ON case_attachments(case_id, created_at);
GRANT SELECT, INSERT ON case_attachments TO app_rls;
ALTER TABLE case_attachments ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS case_attachments_visible ON case_attachments;
CREATE POLICY case_attachments_visible ON case_attachments USING (EXISTS (SELECT 1 FROM cases c WHERE c.id = case_attachments.case_id)) WITH CHECK (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);

-- Domande e risposte pubbliche: solo sistema (l'amministrazione prepara, lo specialista approva e firma).
CREATE TABLE IF NOT EXISTS qa_entries (
  id uuid PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  case_id uuid REFERENCES cases(id) ON DELETE SET NULL,
  physician_id uuid REFERENCES physicians(id) ON DELETE SET NULL,
  specialty_slug text NOT NULL,
  title text NOT NULL CHECK (char_length(title) BETWEEN 10 AND 160),
  question text NOT NULL CHECK (char_length(question) BETWEEN 20 AND 1200),
  answer text NOT NULL CHECK (char_length(answer) BETWEEN 40 AND 4000),
  status text NOT NULL CHECK (status IN ('draft', 'approved', 'published', 'withdrawn')),
  approved_at timestamptz,
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE qa_entries ENABLE ROW LEVEL SECURITY;
INSERT INTO schema_migrations(version) VALUES (16) ON CONFLICT DO NOTHING;

-- ---------------------------------------------------------------------------
-- Schema v17 (6/12/2026, «prossimi miglioramenti»: tutto quello che si può fare senza account):
--  * contratto per gli specialisti accettato online (versione e data), così la verifica «contratto» non è più a mano;
--  * scadenze del secondo parere: promemoria allo specialista il giorno prima, rimborso automatico se il tempo scade;
--  * registro degli onorari: per ogni parere firmato l'onorario dello specialista e la quota del servizio, separati;
--  * registro degli accessi ai documenti che il paziente può leggere («chi ha aperto i miei documenti»);
--  * segnalazioni dei tester della beta chiusa.
-- ---------------------------------------------------------------------------
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS contract_version text;
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS contract_accepted_at timestamptz;
ALTER TABLE cases ADD COLUMN IF NOT EXISTS physician_reminded_at timestamptz;
ALTER TABLE cases ADD COLUMN IF NOT EXISTS expired_at timestamptz;

-- Onorari: scritti solo dal sistema; lo specialista legge i propri (RLS), l'amministrazione tutti (withSystem).
CREATE TABLE IF NOT EXISTS payouts (
  id uuid PRIMARY KEY,
  case_id uuid NOT NULL UNIQUE REFERENCES cases(id) ON DELETE CASCADE,
  physician_id uuid NOT NULL REFERENCES physicians(id) ON DELETE CASCADE,
  fee_cents integer NOT NULL CHECK (fee_cents >= 0),
  service_fee_cents integer NOT NULL CHECK (service_fee_cents >= 0),
  status text NOT NULL DEFAULT 'maturato' CHECK (status IN ('maturato', 'pagato', 'annullato')),
  -- Pagabile dopo la finestra del chiarimento (7 giorni dal parere).
  payable_from timestamptz NOT NULL,
  paid_at timestamptz,
  transfer_ref text,
  is_simulated boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS payouts_physician_idx ON payouts(physician_id, created_at DESC);
GRANT SELECT ON payouts TO app_rls;
ALTER TABLE payouts ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS payouts_physician ON payouts;
CREATE POLICY payouts_physician ON payouts FOR SELECT USING (physician_id = NULLIF(current_setting('app.physician_id', true), '')::uuid);

-- Chi ha aperto i documenti di un paziente: il paziente legge le proprie righe, nessuno le modifica.
CREATE TABLE IF NOT EXISTS document_access (
  id uuid PRIMARY KEY,
  patient_user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  case_id uuid REFERENCES cases(id) ON DELETE SET NULL,
  accessor_label text NOT NULL CHECK (char_length(accessor_label) BETWEEN 2 AND 160),
  accessor_role text NOT NULL CHECK (accessor_role IN ('specialist', 'triage', 'admin')),
  documents integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS document_access_patient_idx ON document_access(patient_user_id, created_at DESC);
GRANT SELECT ON document_access TO app_rls;
ALTER TABLE document_access ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS document_access_own ON document_access;
CREATE POLICY document_access_own ON document_access FOR SELECT USING (patient_user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);

-- Segnalazioni della beta: solo sistema (nessun dato sanitario richiesto; il testo è limitato).
CREATE TABLE IF NOT EXISTS beta_feedback (
  id uuid PRIMARY KEY,
  page text NOT NULL CHECK (char_length(page) BETWEEN 1 AND 300),
  kind text NOT NULL CHECK (kind IN ('bloccato', 'non-capisco', 'errore', 'idea', 'mi-piace')),
  message text NOT NULL CHECK (char_length(message) BETWEEN 3 AND 1500),
  tester text CHECK (tester IS NULL OR char_length(tester) <= 60),
  viewport text CHECK (viewport IS NULL OR char_length(viewport) <= 40),
  status text NOT NULL DEFAULT 'nuova' CHECK (status IN ('nuova', 'vista', 'risolta')),
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE beta_feedback ENABLE ROW LEVEL SECURITY;
INSERT INTO schema_migrations(version) VALUES (17) ON CONFLICT DO NOTHING;
-- v17 (segue): conto Stripe Connect dello specialista, per ricevere l'onorario direttamente (solo con STRIPE_CONNECT=true).
ALTER TABLE physicians ADD COLUMN IF NOT EXISTS stripe_account_id text;

-- ---------------------------------------------------------------------------
-- Schema v18 (11/12/2026): il diario dello stress. Il vincolo si ricrea, come nella v15.
-- ---------------------------------------------------------------------------
ALTER TABLE diary_entries DROP CONSTRAINT IF EXISTS diary_entries_diary_check;
ALTER TABLE diary_entries ADD CONSTRAINT diary_entries_diary_check CHECK (diary IN ('pressione', 'glicemia', 'cefalea', 'sonno', 'peso', 'respiro', 'intestino', 'stress'));
INSERT INTO schema_migrations(version) VALUES (18) ON CONFLICT DO NOTHING;

-- ---------------------------------------------------------------------------
-- Schema v19 (12/12/2026): il diario del movimento. Il vincolo si ricrea, come nella v18.
-- ---------------------------------------------------------------------------
ALTER TABLE diary_entries DROP CONSTRAINT IF EXISTS diary_entries_diary_check;
ALTER TABLE diary_entries ADD CONSTRAINT diary_entries_diary_check CHECK (diary IN ('pressione', 'glicemia', 'cefalea', 'sonno', 'peso', 'respiro', 'intestino', 'stress', 'movimento'));
INSERT INTO schema_migrations(version) VALUES (19) ON CONFLICT DO NOTHING;

-- ---------------------------------------------------------------------------
-- Schema v20 (19/12/2026): le notifiche sul telefono per i promemoria (lo spazio personale come app).
--  * push_subscriptions: l'indirizzo di consegna che il browser dà quando la persona dice «Avvisami sul telefono».
--    Nessun dato sanitario: la notifica dice solo che c'è un promemoria e quando.
--  * reminders.push_sent_at: come email_sent_at, una notifica sola per promemoria.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS push_subscriptions (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  endpoint text NOT NULL UNIQUE CHECK (char_length(endpoint) BETWEEN 10 AND 1000),
  p256dh text NOT NULL CHECK (char_length(p256dh) <= 200),
  auth text NOT NULL CHECK (char_length(auth) <= 100),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS push_subscriptions_user_idx ON push_subscriptions(user_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON push_subscriptions TO app_rls;
ALTER TABLE push_subscriptions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS push_subscriptions_owner ON push_subscriptions;
CREATE POLICY push_subscriptions_owner ON push_subscriptions USING (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid) WITH CHECK (user_id = NULLIF(current_setting('app.user_id', true), '')::uuid);
ALTER TABLE reminders ADD COLUMN IF NOT EXISTS push_sent_at timestamptz;
INSERT INTO schema_migrations(version) VALUES (20) ON CONFLICT DO NOTHING;
