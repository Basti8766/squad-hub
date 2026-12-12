// =====================================================
//  Squad Hub – Verbindung zu deinem Supabase-Projekt
//  Beide Werte findest du in Supabase unter:
//  Project Settings → API (bzw. "Data API" / "API Keys")
// =====================================================
window.SQUADHUB_CONFIG = {
  // Project URL, z. B. "https://abcdefghijklm.supabase.co"
  supabaseUrl: "https://wlnimmedzesyddaunahm.supabase.co",

  // Publishable key (beginnt mit "sb_publishable_…")
  // oder bei älteren Projekten der "anon public" Key.
  // Dieser Schlüssel ist öffentlich und darf auf GitHub liegen.
  // NIEMALS den "secret" bzw. "service_role" Key hier eintragen!
  supabaseKey: "sb_publishable_Eg00q6--X1MH3IjNJ4zaLw_vk7wITIS",

  // Öffentlicher Schlüssel für Push-Meldungen (VAPID). Darf öffentlich sein.
  // Der private Gegenschlüssel liegt nur in der Datenbank (private.push_cfg).
  // Optional: GIPHY-Schlüssel für die GIF-Suche (kostenlos unter developers.giphy.com).
  // Leer lassen = GIF-Knopf ist ausgeblendet.
  giphyKey: "",

  vapidPublicKey: "BH2NOj48Vs3_0_Wk0RLpiC3wX_HsFvSSN4F9EfCgqQHfIfHAzv3JplSjQEHWc4MlC092g60qq5Qmg5xVqzddntw"
};
