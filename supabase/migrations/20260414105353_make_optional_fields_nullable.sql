/*
  # Make city and message fields nullable in contact_leads

  ## Problem
  The `city` and `message` columns are NOT NULL but they may be submitted
  as empty strings or omitted. This causes INSERT failures when the form
  is submitted without a message.

  ## Changes
  - Make `city` column nullable with empty string default
  - Make `message` column nullable with empty string default
  - Update the INSERT policy to not require city and message to be non-empty

  ## Security
  - No RLS changes beyond updating the INSERT WITH CHECK condition
*/

ALTER TABLE contact_leads ALTER COLUMN city SET DEFAULT '';
ALTER TABLE contact_leads ALTER COLUMN message SET DEFAULT '';

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contact_leads' AND column_name = 'city' AND is_nullable = 'NO'
  ) THEN
    ALTER TABLE contact_leads ALTER COLUMN city DROP NOT NULL;
  END IF;
END $$;

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contact_leads' AND column_name = 'message' AND is_nullable = 'NO'
  ) THEN
    ALTER TABLE contact_leads ALTER COLUMN message DROP NOT NULL;
  END IF;
END $$;

DROP POLICY IF EXISTS "Anyone can submit a lead" ON contact_leads;

CREATE POLICY "Anyone can submit a lead"
  ON contact_leads
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    first_name IS NOT NULL AND TRIM(first_name) <> '' AND
    last_name IS NOT NULL AND TRIM(last_name) <> '' AND
    phone IS NOT NULL AND TRIM(phone) <> '' AND
    email IS NOT NULL AND TRIM(email) <> '' AND
    trade_type IS NOT NULL AND TRIM(trade_type) <> ''
  );
