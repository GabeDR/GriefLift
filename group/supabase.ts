import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://adargkqlowbggxvnctaz.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFkYXJna3Fsb3diZ2d4dm5jdGF6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MjI1Nzg5OTksImV4cCI6MjAzODE1NDk5OX0.Vff91xjeqQM52i109BaAMOn4Bvh1i25RHFEteT-jbOY'
const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase