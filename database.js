const { createClient } =
require("@supabase/supabase-js");

const supabaseUrl =
"https://hcqvugearweupeodzoue.supabase.co";

const supabaseKey =
"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhjcXZ1Z2VhcndldXBlb2R6b3VlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg2ODI3ODUsImV4cCI6MjA5NDI1ODc4NX0.k6kNhKTPMUmq3DpHMFCVoPRQCXGaPibKbf9lC4L2sSY";

const supabase =
createClient(
    supabaseUrl,
    supabaseKey
);

module.exports = supabase;