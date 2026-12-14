# Tests

Die Tests laufen lokal und brauchen kein echtes Supabase-Projekt.

## Datenbank-Regeln (`db/`)
Spielen `supabase/schema.sql` in eine Postgres-Instanz im Speicher (PGlite) ein und prüfen Rechte, Rollen-Rangfolge,
privaten Bildspeicher, Zwei-Faktor-Pflicht und „Konto löschen“.

    cd tests/db && npm install && for t in t1*.mjs; do node $t; done

## Oberfläche (`web/`)
Öffnen die Seite in einem echten Browser (Playwright) mit einem Supabase-Test-Double.

    pip install playwright && playwright install chromium
    cd tests/web && ./prepare.sh && python3 run30.py   # usw.
    npm install axe-core && python3 a11y.py            # Kontrast-Check hell/dunkel auf Android-Größe
