/*
  # Fix RLS Policy for contact_leads

  1. Changes
    - Drop the existing INSERT policy that uses WITH CHECK (true) — this allowed completely
      unrestricted anonymous inserts, bypassing the intent of RLS
    - Replace with a policy that validates all required fields are present and non-empty
      before allowing a row to be inserted

  2. Security
    - Anon users can still submit leads (public-facing form requirement)
    - The WITH CHECK clause now ensures first_name, last_name, phone, email, and trade_type
      are all non-null and non-blank strings — preventing empty/garbage submissions
*/

DROP POLICY IF EXISTS "Anyone can submit a lead" ON public.contact_leads;

CREATE POLICY "Anyone can submit a lead"
  ON public.contact_leads
  FOR INSERT
  TO anon
  WITH CHECK (
    first_name IS NOT NULL AND trim(first_name) <> '' AND
    last_name  IS NOT NULL AND trim(last_name)  <> '' AND
    phone      IS NOT NULL AND trim(phone)      <> '' AND
    email      IS NOT NULL AND trim(email)      <> '' AND
    trade_type IS NOT NULL AND trim(trade_type) <> ''
  );
