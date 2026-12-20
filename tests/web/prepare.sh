#!/bin/sh
# Kopiert die Seite in tests/web/site und ersetzt Supabase durch ein Test-Double (mock-supabase.js)
cd "$(dirname "$0")"
cp ../../index.html site/index.html
cp ../../config.js site/config.js 2>/dev/null || true
cp -r ../../sounds site/ 2>/dev/null || true
sed -i 's#https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2[^"]*#mock-supabase.js#; s#config.js?v=[0-9]*#config.js#' site/index.html
