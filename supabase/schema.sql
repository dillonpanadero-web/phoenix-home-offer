-- Motivated seller leads table
CREATE TABLE IF NOT EXISTS leads (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  phone       TEXT NOT NULL,
  address     TEXT NOT NULL,
  best_time   TEXT NOT NULL,
  source      TEXT DEFAULT 'phoenix-home-offer',
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Allow anonymous inserts (for landing page form submissions)
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anon inserts" ON leads
  FOR INSERT TO anon
  WITH CHECK (true);

-- Only authenticated users (you) can read leads
CREATE POLICY "Authenticated users can read leads" ON leads
  FOR SELECT TO authenticated
  USING (true);
