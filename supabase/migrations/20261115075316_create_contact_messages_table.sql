/*
# Create contact_messages table

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, defaults to gen_random_uuid())
  - `name` (text, not null) - visitor's name from the contact form
  - `phone` (text, not null) - visitor's phone number for follow-up
  - `message` (text, not null) - the message text
  - `created_at` (timestamptz, defaults to now())

2. Security
- Enable RLS on `contact_messages`.
- Grant INSERT only to `anon` and `authenticated` (visitors submit the public contact form; no one reads messages through the app).
- Add an INSERT-only policy allowing any visitor to submit a message. There are no SELECT/UPDATE/DELETE policies, so submitted messages can only be read by the restaurant owner through the database dashboard (service role), never through the public site.

3. Notes
- Single-tenant restaurant site with no sign-in, so policies target `anon, authenticated`.
- Messages are write-only from the website's perspective (contact form submissions).
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, phone, message) ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit a contact message" ON contact_messages;
CREATE POLICY "Anyone can submit a contact message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);
