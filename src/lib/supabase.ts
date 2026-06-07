import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Fallback checking to prevent runtime crash if keys are missing initially
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Supabase environment variables are missing. Platform will run in local storage simulator mode.'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
