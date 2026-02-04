-- Fix contact_messages INSERT policy to require basic validation
DROP POLICY IF EXISTS "Anyone can insert contact messages" ON public.contact_messages;
CREATE POLICY "Anyone can insert contact messages with validation" ON public.contact_messages FOR INSERT WITH CHECK (
  length(name) > 0 AND length(email) > 0 AND length(message) > 0
);