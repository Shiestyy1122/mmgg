/*
  # Create contact leads table

  ## Summary
  Creates a table to store lead form submissions from the website contact form.

  ## New Tables
  - `contact_leads`
    - `id` (uuid, primary key)
    - `first_name` (text)
    - `last_name` (text)
    - `phone` (text)
    - `email` (text)
    - `trade_type` (text) - Plumber, Electrician, Builder, Other
    - `city` (text)
    - `message` (text)
    - `created_at` (timestamptz)

  ## Security
  - RLS enabled
  - INSERT policy for anonymous users (public form)
  - SELECT policy restricted to authenticated users only (admin use)
*/

CREATE TABLE IF NOT EXISTS contact_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL DEFAULT '',
  last_name text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  trade_type text NOT NULL DEFAULT '',
  city text NOT NULL DEFAULT '',
  message text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a lead"
  ON contact_leads
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view leads"
  ON contact_leads
  FOR SELECT
  TO authenticated
  USING (true);
