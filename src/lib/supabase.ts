
import { createClient } from '@supabase/supabase-js';

// Initialize the Supabase client with public credentials (safe for frontend)
// You'll need to replace these with your actual Supabase URL and anon key
export const supabase = createClient(
  'https://euheqojyoxudwvgclpal.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV1aGVxb2p5b3h1ZHd2Z2NscGFsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDU3ODY0MTYsImV4cCI6MjA2MTM2MjQxNn0.6A8LNTJ8BfI87wm-s4Nx4ndJkCe7CxuCD9Me44_6QZA'
);
