import { createClient } from '@supabase/supabase-js'

// Supabase 配置
const supabaseUrl = 'https://gpfyresdoufjawipnmdq.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdwZnlyZXNkb3VmamF3aXBubWRxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI3NDAyODQsImV4cCI6MjA3ODMxNjI4NH0.mzSTrGY7zBwrSA3h5J02O7eFR8izPIR4jzmjbWNyTxU'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

