import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://etgnpsokjcpqavqkzsgr.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV0Z25wc29ramNwcWF2cWt6c2dyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQyNjk0NTIsImV4cCI6MjA5OTg0NTQ1Mn0.J5DPX-5YA8iF6-sMTy9L9ShJG8kKnwaYyPHqfA5i4NQ';

export const supabase = createClient(supabaseUrl, supabaseKey);