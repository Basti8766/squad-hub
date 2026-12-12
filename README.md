# Squad Hub – Anleitung zum Einrichten

Squad Hub ist eure eigene Gaming-Lobby mit Chat, Forum, Kalender, Direktnachrichten, Rollen und Rechten.
Sie läuft komplett **kostenlos**:

- **Supabase** speichert die Daten, kümmert sich um den Login und um die Bilder.
- **GitHub Pages** stellt die Webseite ins Internet.

Du brauchst etwa **30–60 Minuten**, am besten an einem Computer.

---

## Was in diesem Paket ist

| Datei | Wofür |
|---|---|
| `index.html` | die komplette Webseite |
| `config.js` | hier trägst du deine Supabase-Daten ein (Schritt 3) |
| `supabase/schema.sql` | richtet Datenbank und Sicherheitsregeln ein (Schritt 2) |
| `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png` | damit man Squad Hub wie eine App installieren kann |

---

## Schritt 1: Supabase-Projekt anlegen

1. Geh auf **supabase.com** und klick auf **Start your project**. Registrier dich, zum Beispiel mit deinem GitHub-Konto.
2. Klick auf **New project**.
3. Trag einen Namen ein, zum Beispiel `squad-hub`.
4. Denk dir ein **Datenbank-Passwort** aus und speicher es irgendwo. Für Squad Hub brauchst du es nicht mehr, aber für Notfälle.
5. Wähl als **Region** „Central EU (Frankfurt)“.
6. Klick auf **Create new project** und warte ein bis zwei Minuten.

## Schritt 2: Datenbank einrichten

1. Klick links auf **SQL Editor** und dann auf **New query**.
2. Öffne die Datei `supabase/schema.sql` mit einem Texteditor, markier alles und kopier es.
3. Füg es im SQL Editor ein und klick auf **Run**.
4. Unten sollte **Success** stehen.

> Die Datei darfst du später jederzeit nochmal ausführen. Dabei geht nichts kaputt, und deine Daten bleiben erhalten.

## Schritt 3: Schlüssel in `config.js` eintragen

1. Klick in Supabase links auf das Zahnrad **Project Settings** und dann auf **API Keys**. Die **Project URL** findest du unter **Data API**.
2. Öffne `config.js` mit einem Texteditor und trag dort zwei Werte ein:
   - bei `supabaseUrl` deine **Project URL** (z. B. `https://abcdefgh.supabase.co`)
   - bei `supabaseKey` den **Publishable key** (beginnt mit `sb_publishable_…`). Bei älteren Projekten heißt er „anon public“.
3. Speicher die Datei.

> ⚠️ Trag **niemals** den „secret“- bzw. „service_role“-Schlüssel ein. Der Publishable key ist dagegen öffentlich gedacht und darf auf GitHub liegen. Die Sicherheitsregeln aus Schritt 2 schützen eure Daten.

## Schritt 4: Webseite auf GitHub Pages stellen

1. Leg auf **github.com** ein kostenloses Konto an, falls du noch keins hast.
2. Klick oben rechts auf **+** und dann auf **New repository**.
3. Gib als Namen `squad-hub` ein, wähl **Public** und klick auf **Create repository**.
4. Klick auf **uploading an existing file**.
5. Zieh **alle Dateien** aus diesem Paket hinein, auch den Ordner `supabase`.
6. Klick auf **Commit changes**.
7. Geh im Repository auf **Settings** und dann links auf **Pages**.
8. Stell bei **Source** „Deploy from a branch“ ein, dann bei **Branch** `main` und `/ (root)`. Klick auf **Save**.
9. Nach etwa einer Minute steht oben deine Adresse, zum Beispiel
   **`https://deinname.github.io/squad-hub/`**

## Schritt 5: Login-Adresse in Supabase eintragen

Damit Bestätigungs-Mails und der Login mit Discord oder Google zurück auf deine Seite führen:

1. Öffne in Supabase **Authentication** und dann **URL Configuration**.
2. Trag bei **Site URL** deine GitHub-Pages-Adresse aus Schritt 4 ein.
3. Füg dieselbe Adresse unter **Redirect URLs** hinzu und klick auf **Save**.

E-Mail + Passwort funktioniert jetzt schon.

> Hinweis: Supabase verschickt von sich aus nur **sehr wenige E-Mails pro Stunde**. Wenn sich viele gleichzeitig registrieren, kann eine Bestätigungs-Mail etwas dauern. Discord und Google haben diese Grenze nicht.

## Schritt 6 (optional): Anmelden mit Discord

1. Geh auf **discord.com/developers/applications**, klick auf **New Application** und gib als Namen „Squad Hub“ ein.
2. Klick links auf **OAuth2** und kopier die **Client ID**. Klick dann auf **Reset Secret** und kopier das **Client Secret**.
3. Klick bei **Redirects** auf **Add Redirect** und trag ein:
   `https://DEIN-PROJEKT.supabase.co/auth/v1/callback`
   (mit deiner Project URL aus Schritt 3). Klick auf **Save Changes**.
4. Öffne in Supabase **Authentication**, dann **Sign In / Providers** und dann **Discord**.
5. Schalt Discord ein, füg Client ID und Client Secret ein und klick auf **Save**.

## Schritt 7 (optional): Anmelden mit Google

1. Geh auf **console.cloud.google.com** und leg oben ein neues Projekt an.
2. Öffne **APIs & Services** und dann **OAuth consent screen**.
3. Wähl **Extern**, gib als App-Namen „Squad Hub“ und deine E-Mail ein und speicher.
4. Geh auf **Clients** (bzw. **Credentials**) und dann auf **Create client**. Wähl als Typ **Web application**.
5. Füg bei **Authorized redirect URIs** dieselbe Adresse wie bei Discord hinzu:
   `https://DEIN-PROJEKT.supabase.co/auth/v1/callback`
6. Kopier **Client ID** und **Client Secret**.
7. Öffne in Supabase **Authentication**, dann **Sign In / Providers** und dann **Google**. Schalt Google ein, füg beide Werte ein und klick auf **Save**.
8. Stell den Zustimmungsbildschirm bei Google auf **In production** (veröffentlichen). Sonst können sich nur eingetragene Testnutzer anmelden.

---

## Schritt 8: Als Erstes selbst anmelden ⚠️

**Wer sich als Erstes anmeldet, wird automatisch Besitzer und Admin.** Mach das deshalb sofort selbst:

1. Öffne deine Seite und tipp auf **Neu hier? Konto erstellen**, oder melde dich mit Discord bzw. Google an.
2. Bestätig deine E-Mail, falls nötig, und melde dich an.
3. Wähl deinen Gamertag. Ab jetzt bist du Admin.

## Schritt 9: Freunde einladen

1. Schick deinen Freunden den Link zur Seite.
2. Sie registrieren sich und wählen einen Gamertag. Danach sehen sie „Ein Admin muss dich noch freischalten“.
3. Bei dir hat **Verwaltung** dann eine Zahl. Unter **Mitglieder freischalten & Rollen** wählst du für jede Person eine Rolle, zum Beispiel „Mitglied“. Damit ist sie freigeschaltet, und im Chat erscheint die Willkommensnachricht.

> Fremde, die die Seite zufällig finden, sehen nichts, bis du sie freischaltest.

---

## Gut zu wissen

- **Rollen & Rechte:** Unter **Verwaltung → Rollen & Rechte** legst du alles fest. Diesmal prüft der Server die Rechte, sie lassen sich nicht umgehen. Direktnachrichten können wirklich nur Absender und Empfänger lesen.
- **Als App installieren:**
  - Android und Chrome am Computer: oben auf **Als App installieren** tippen.
  - iPhone: in Safari auf **Teilen** und dann auf **Zum Home-Bildschirm** tippen.
- **Benachrichtigungen:** Unter **Mein Profil** kannst du sie einschalten. Sie kommen, solange Squad Hub in einem Tab oder als App geöffnet ist.
- **Pause bei Inaktivität:** Benutzt eine Woche lang niemand die Seite, pausiert Supabase das kostenlose Projekt. Vorher kommt eine Warn-Mail. Wieder aufwecken: Supabase öffnen und beim Projekt auf **Restore** klicken.
- **Kostenlose Grenzen:** 500 MB Datenbank und 1 GB für Bilder. Für eine Freundesgruppe reicht das sehr lange. Bilder dürfen höchstens 10 MB groß sein.
- **Bilder sind „öffentlich, aber geheim“:** Wer den genauen Link zu einem Bild hat, kann es öffnen. Die Links sind aber zufällig und nicht zu erraten.
- **Weitere Admins** (selten nötig, Rollen reichen meistens):
  1. Kopier in Supabase unter **Authentication → Users** die **User UID** der Person.
  2. Führ im SQL Editor aus:
     `insert into public.site_admins (uid) values ('HIER-DIE-UID');`
- **Daten aus der Claude-Version** werden nicht automatisch übernommen. Squad Hub startet hier leer.

## Wenn etwas nicht klappt

| Problem | Lösung |
|---|---|
| „Noch nicht eingerichtet“ | `config.js` prüfen (Schritt 3) und neu auf GitHub hochladen |
| Bestätigungs-Link führt zu „localhost“ | Site URL in Supabase eintragen (Schritt 5) |
| „Diese Anmeldeart ist noch nicht eingerichtet“ | Discord bzw. Google in Supabase einschalten (Schritt 6/7) |
| Bilder lassen sich nicht hochladen | `schema.sql` nochmal ausführen (Schritt 2). Erlaubt sind PNG, JPG, GIF und WebP bis 10 MB |
| Seite zeigt nach einem Update noch die alte Version | Seite neu laden, notfalls zweimal (die App speichert das Grundgerüst zwischen) |
| Niemand kann sich mehr anmelden, Mail „project paused“ | In Supabase beim Projekt auf **Restore** klicken |

Viel Spaß mit eurer Lobby! 🎮

## Push-Meldungen (optional)

Damit Meldungen auch bei geschlossener App ankommen:

1. In `supabase/schema.sql` den Abschnitt „Push-Meldungen“ ausführen (braucht die Erweiterungen `pg_net` und `pg_cron`).
2. Die Edge Function aus `supabase/functions/push/index.ts` unter dem Namen `push` deployen, **ohne** JWT-Prüfung (sie prüft selbst einen geheimen Schlüssel).
3. VAPID-Schlüssel erzeugen (z. B. `npx web-push generate-vapid-keys`). Den **öffentlichen** Schlüssel in `config.js` bei `vapidPublicKey` eintragen.
4. Im SQL Editor die Einstellungen hinterlegen. Diese Werte gehören **nicht** ins Repository:
   ```sql
   insert into private.push_cfg (k, v) values
     ('url', 'https://DEIN-PROJEKT.supabase.co/functions/v1/push'),
     ('secret', 'EIN-LANGER-ZUFÄLLIGER-TEXT'),
     ('vapid_public', 'ÖFFENTLICHER-SCHLÜSSEL'),
     ('vapid_private', 'PRIVATER-SCHLÜSSEL')
   on conflict (k) do update set v = excluded.v;
   ```
