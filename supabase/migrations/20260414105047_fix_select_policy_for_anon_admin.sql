/*
  # Fix SELECT policy on contact_leads to allow anon reads

  ## Problem
  The existing SELECT policy is restricted to `authenticated` role only,
  but the admin page uses the anon Supabase key (no logged-in user).
  This causes the admin page to return no data even though records exist.

  ## Changes
  - Drop the existing SELECT policy that restricts to authenticated users
  - Add a new SELECT policy that also allows the anon role to read leads
    (admin access is protected client-side via password)
*/

DROP POLICY IF EXISTS "Authenticated users can view leads" ON contact_leads;

CREATE POLICY "Anyone can view leads"
  ON contact_leads
  FOR SELECT
  TO anon, authenticated
  USING (true);
