import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://aqolnmyxlpkodjditbjq.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImUwN2JlNTdkLTI4YjQtNGU4Yy1hNmMxLTlhMjAwYjU4YTk3OCJ9.eyJwcm9qZWN0SWQiOiJhcW9sbm15eGxwa29kamRpdGJqcSIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzc2NTM2MzA4LCJleHAiOjIwOTE4OTYzMDgsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.cl36Yo5WzSfhTKgoLwCbDRY4Ae1DZ_gw9GH5-k8e-9U';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };