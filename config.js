// =====================================================
//  Squad Hub – Verbindung zu deinem Supabase-Projekt
//  Beide Werte findest du in Supabase unter:
//  Project Settings → API (bzw. "Data API" / "API Keys")
// =====================================================
window.SQUADHUB_CONFIG = {
  // Project URL, z. B. "https://abcdefghijklm.supabase.co"
  supabaseUrl: "https://DEIN-PROJEKT.supabase.co",

  // Publishable key (beginnt mit "sb_publishable_…")
  // oder bei älteren Projekten der "anon public" Key.
  // Dieser Schlüssel ist öffentlich und darf auf GitHub liegen.
  // NIEMALS den "secret" bzw. "service_role" Key hier eintragen!
  supabaseKey: "DEIN-PUBLISHABLE-KEY"
};
