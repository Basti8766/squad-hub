// Squad Hub – Kalender-Abo (ICS) über einen persönlichen, geheimen Link: …/functions/v1/cal?t=TOKEN
import { createClient } from "npm:@supabase/supabase-js@2";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false },
});
const SITE = "https://basti8766.github.io/squad-hub/";
const TZ = "Europe/Berlin";

const doc = async (p: string) => (await sb.from("docs").select("data").eq("path", p).maybeSingle()).data?.data ?? null;
const coll = async (parent: string) =>
  ((await sb.from("docs").select("id,data,updated_at").eq("parent", parent).limit(5000)).data ?? []) as any[];

function parts(ms: number) {
  const f = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false,
  });
  const o: Record<string, string> = {};
  for (const p of f.formatToParts(new Date(ms))) o[p.type] = p.value;
  return { y: +o.year, mo: +o.month, d: +o.day, h: +o.hour % 24, mi: +o.minute };
}
const pad = (n: number) => String(n).padStart(2, "0");
const local = (ms: number) => { const p = parts(ms); return `${p.y}${pad(p.mo)}${pad(p.d)}T${pad(p.h)}${pad(p.mi)}00`; };
const utc = (ms: number) => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const esc = (t: string) => String(t || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
// Zeilen über 75 Zeichen falten (RFC 5545)
const fold = (l: string) => { const out: string[] = []; let s = l; while (s.length > 74) { out.push(s.slice(0, 74)); s = " " + s.slice(74); } out.push(s); return out.join("\r\n"); };

Deno.serve(async (req) => {
  try {
    const token = new URL(req.url).searchParams.get("t") || "";
    if (!/^[A-Za-z0-9_\-=]{20,}$/.test(token)) return new Response("Link ungültig", { status: 404 });
    const { data: row } = await sb.from("cal_tokens").select("uid").eq("token", token).maybeSingle();
    if (!row) return new Response("Link ungültig oder erneuert", { status: 404 });
    const uid = String(row.uid);

    // nur Mitglieder mit Kalender-Recht
    const [adm, asg, ban, roles, site] = await Promise.all([
      sb.from("site_admins").select("uid").eq("uid", uid).maybeSingle(),
      doc("assign/" + uid), doc("banned/" + uid), doc("config/roles"), doc("config/site"),
    ]);
    const isAdmin = !!adm.data;
    const role = (roles?.roles || []).find((r: any) => r.id === (asg?.role || roles?.def || "member"));
    const evOk = !(roles?.roles || []).length || !!role?.perms?.events_view;
    if (!isAdmin && (!asg || ban || !evOk)) return new Response("Kein Zugriff", { status: 403 });

    const name = site?.name || "Squad Hub";
    const events = await coll("events");
    const L = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Squad Hub//DE", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      `X-WR-CALNAME:${esc(name)}`, "X-WR-TIMEZONE:Europe/Berlin", "REFRESH-INTERVAL;VALUE=DURATION:PT1H", "X-PUBLISHED-TTL:PT1H",
      "BEGIN:VTIMEZONE", "TZID:Europe/Berlin",
      "BEGIN:DAYLIGHT", "TZOFFSETFROM:+0100", "TZOFFSETTO:+0200", "TZNAME:CEST", "DTSTART:19700329T020000", "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU", "END:DAYLIGHT",
      "BEGIN:STANDARD", "TZOFFSETFROM:+0200", "TZOFFSETTO:+0100", "TZNAME:CET", "DTSTART:19701025T030000", "RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU", "END:STANDARD",
      "END:VTIMEZONE",
    ];
    const now = Date.now();
    for (const r of events) {
      const e = r.data || {};
      if (!e.start) continue;
      const rr = ({ w: "FREQ=WEEKLY", "2w": "FREQ=WEEKLY;INTERVAL=2", m: "FREQ=MONTHLY" } as Record<string, string>)[e.repeat];
      if (!rr && e.start < now - 90 * 86400e3) continue; // alte Einzeltermine weglassen
      const yes = Object.values(e.repeat ? {} : (e.rsvp || {})).filter((v) => v === "yes").length;
      const desc = [e.game ? "Spiel: " + e.game : "", e.desc || "", !e.repeat ? `Zusagen: ${yes}${e.limit ? "/" + e.limit : ""}` : "", SITE + "#kalender"].filter(Boolean).join("\n");
      L.push("BEGIN:VEVENT", `UID:${r.id}@squad-hub`, `DTSTAMP:${utc(now)}`,
        `LAST-MODIFIED:${utc(new Date(r.updated_at || now).getTime())}`,
        `DTSTART;TZID=Europe/Berlin:${local(e.start)}`, `DTEND;TZID=Europe/Berlin:${local(e.start + 2 * 3600e3)}`,
        `SUMMARY:${esc(e.title || "Termin")}`, `DESCRIPTION:${esc(desc)}`, `URL:${SITE}#kalender`);
      if (rr) L.push("RRULE:" + rr);
      L.push("END:VEVENT");
    }
    L.push("END:VCALENDAR");
    return new Response(L.map(fold).join("\r\n") + "\r\n", {
      headers: { "Content-Type": "text/calendar; charset=utf-8", "Cache-Control": "private, max-age=900", "Content-Disposition": 'inline; filename="squad-hub.ics"' },
    });
  } catch (e) {
    console.error(e);
    return new Response("Fehler", { status: 500 });
  }
});
