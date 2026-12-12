// Squad Hub – Push-Meldungen
// Wird von der Datenbank aufgerufen (neue DMs, Erwähnungen, Gruppen, Ankündigungen, Geburtstage)
// alle 5 Minuten für Termin-Erinnerungen und nachts zum Aufräumen des Speichers.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false },
});
const SITE = "https://basti8766.github.io/squad-hub/";
const TZ = "Europe/Berlin";
let cfg: Record<string, string> | null = null;

async function config() {
  if (!cfg) {
    const { data, error } = await sb.rpc("push_config");
    if (error) throw error;
    cfg = data as Record<string, string>;
    webpush.setVapidDetails(SITE, cfg.vapid_public, cfg.vapid_private);
  }
  return cfg;
}

type Row = { id: string; path?: string; data: any };
const doc = async (p: string) => (await sb.from("docs").select("data").eq("path", p).maybeSingle()).data?.data ?? null;
const coll = async (parent: string): Promise<Row[]> =>
  ((await sb.from("docs").select("id,data").eq("parent", parent).limit(5000)).data ?? []) as Row[];

const DEF_ROLES = { def: "member", roles: [] as any[] };

async function world() {
  const [admins, assign, banned, rolesDoc, chDoc, profiles] = await Promise.all([
    sb.from("site_admins").select("uid").then((r) => new Set((r.data ?? []).map((x: any) => String(x.uid)))),
    coll("assign"),
    coll("banned"),
    doc("config/roles"),
    doc("config/channels"),
    coll("profiles"),
  ]);
  const cfgR = rolesDoc?.roles?.length ? rolesDoc : DEF_ROLES;
  const ban = new Set(banned.map((b) => b.id));
  const asg = new Map(assign.map((a) => [a.id, a.data?.role as string]));
  const names = new Map(profiles.map((p) => [p.id, p.data?.tag as string]));
  const ok = (u: string) => admins.has(u) || (asg.has(u) && !ban.has(u));
  const role = (u: string) => cfgR.roles.find((r: any) => r.id === (asg.get(u) || cfgR.def)) || null;
  const can = (u: string, p: string) => admins.has(u) || (ok(u) && !!role(u)?.perms?.[p]);
  const chans: any[] = chDoc?.list ?? [];
  const chVis = (u: string, ch: string) => {
    if (admins.has(u)) return true;
    const c = chans.find((x) => x.id === (ch || "allgemein"));
    return !c || (!c.roles?.length && !c.users?.length) || c.roles?.includes(role(u)?.id) || c.users?.includes(u);
  };
  const chName = (ch: string) => chans.find((x) => x.id === ch)?.name || ch || "allgemein";
  const name = (u: string) => names.get(u) || "Jemand";
  return { ok, can, chVis, chName, name };
}

async function prefsOf(u: string) {
  return (await doc(`data/users/${u}/prefs`)) ?? {};
}

// Ruhezeiten: {on, from: "23:00", to: "08:00"} in den persönlichen Einstellungen
async function quiet(u: string) {
  const pr = await prefsOf(u);
  if (pr.status === "busy") return true; // Status „Beschäftigt“: keine Push-Meldungen
  const q = pr.quiet;
  if (!q?.on || !q.from || !q.to) return false;
  const p = parts(Date.now()), now = p.h * 60 + p.mi;
  const m = (t: string) => { const [h, mi] = String(t).split(":").map(Number); return (h || 0) * 60 + (mi || 0); };
  const a = m(q.from), b = m(q.to);
  return a === b ? false : a < b ? now >= a && now < b : now >= a || now < b;
}

async function send(uids: string[], type: string, payload: Record<string, unknown>) {
  if (!uids.length) return 0;
  const awake: string[] = [];
  for (const u of uids) if (!(await quiet(u))) awake.push(u);
  uids = awake;
  if (!uids.length) return 0;
  await config();
  const { data: subs } = await sb.from("push_subs").select("id,uid,sub,prefs").in("uid", uids);
  let n = 0;
  await Promise.all((subs ?? []).map(async (s: any) => {
    if (s.prefs?.[type] === false) return;
    try {
      await webpush.sendNotification(s.sub, JSON.stringify(payload), { TTL: 6 * 3600, urgency: "high" });
      n++;
    } catch (e: any) {
      if (e?.statusCode === 404 || e?.statusCode === 410) await sb.from("push_subs").delete().eq("id", s.id);
      else console.warn("push failed", s.id, e?.statusCode, e?.body);
    }
  }));
  return n;
}

const short = (t: string, n = 180) => (t.length > n ? t.slice(0, n - 1) + "…" : t);
// Vorschautext: Spoiler verdecken, Sprachnachricht/GIF/Bild benennen
const preview = (d: any) => short(d.text ? String(d.text).replace(/\|\|.+?\|\|/g, "▒▒▒") : d.audio ? "🎤 Sprachnachricht" : d.gif ? "GIF" : "📷 Bild");

// ---------- Zeit (wie im Browser: Ortszeit Berlin) ----------
function parts(ms: number) {
  const f = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false,
  });
  const o: Record<string, string> = {};
  for (const p of f.formatToParts(new Date(ms))) o[p.type] = p.value;
  return { y: +o.year, mo: +o.month - 1, d: +o.day, h: +o.hour % 24, mi: +o.minute };
}
function fromLocal(y: number, mo: number, d: number, h: number, mi: number) {
  const want = Date.UTC(y, mo, d, h, mi);
  let g = want;
  for (let i = 0; i < 3; i++) {
    const p = parts(g);
    g += want - Date.UTC(p.y, p.mo, p.d, p.h, p.mi);
  }
  return g;
}
const pad = (n: number) => String(n).padStart(2, "0");
const dkey = (ms: number) => { const p = parts(ms); return `${p.y}-${pad(p.mo + 1)}-${pad(p.d)}`; };
const hm = (ms: number) => { const p = parts(ms); return `${pad(p.h)}:${pad(p.mi)}`; };

function occs(events: Row[], from: number, to: number) {
  const out: any[] = [];
  for (const r of events) {
    const e = { id: r.id, ...r.data };
    if (!e.start) continue;
    if (!e.repeat) { if (e.start >= from && e.start < to) out.push({ ...e, occ: "" }); continue; }
    const p = parts(e.start);
    for (let i = 0; i < 800; i++) {
      const base = e.repeat === "m" ? new Date(Date.UTC(p.y, p.mo + i, p.d)) : new Date(Date.UTC(p.y, p.mo, p.d + (e.repeat === "2w" ? 14 : 7) * i));
      const t = fromLocal(base.getUTCFullYear(), base.getUTCMonth(), base.getUTCDate(), p.h, p.mi);
      if (t >= to) break;
      if (t >= from) { const k = dkey(t); out.push({ ...e, start: t, occ: k, rsvp: e.rs?.[k] || {} }); }
    }
  }
  return out;
}
const LEADS: Record<number, string> = { 0: "Beim Start", 5: "5 Min.", 10: "10 Min.", 15: "15 Min.", 30: "30 Min.", 60: "1 Std.", 180: "3 Std.", 1440: "1 Tag" };

async function reminders() {
  const now = Date.now();
  const W = await world();
  const { data: subs } = await sb.from("push_subs").select("uid,prefs");
  const uids = [...new Set((subs ?? []).filter((s: any) => s.prefs?.rem !== false).map((s: any) => String(s.uid)))]
    .filter((u) => W.can(u, "events_view"));
  if (!uids.length) return 0;
  const list = occs(await coll("events"), now - 3 * 3600e3, now + 1441 * 60e3);
  let sent = 0;
  for (const u of uids) {
    const pr = await prefsOf(u);
    const def: number[] = Array.isArray(pr.remLeads) ? pr.remLeads : [0, 15, 60];
    for (const e of list) {
      const ov = pr.remEv?.[e.id];
      const wanted = ["yes", "maybe"].includes(e.rsvp?.[u]) || (Array.isArray(ov) && ov.length > 0);
      if (!wanted) continue;
      const leads: number[] = Array.isArray(ov) ? ov : def;
      const fired = leads.filter((L) => { const at = e.start - L * 60e3; return at <= now && at > now - 15 * 60e3; });
      if (!fired.length) continue;
      const L = Math.min(...fired);
      const key = `${e.id}${e.occ}:${L}`;
      const ins = await sb.from("push_sent").insert({ key: `${u}:${key}` });
      if (ins.error) continue; // schon gesendet
      const body = L === 0
        ? `Jetzt beginnt: „${e.title}“${e.game ? " · " + e.game : ""}`
        : `„${e.title}“ beginnt in ${LEADS[L] || L + " Min."} (${dkey(e.start) === dkey(now) ? "heute" : "am " + dkey(e.start).split("-").reverse().slice(0, 2).join(".") + "."} um ${hm(e.start)} Uhr)`;
      sent += await send([u], "rem", { title: "Termin-Erinnerung", body, url: SITE + "#kalender", tag: "rem-" + key });
    }
  }
  await sb.from("push_sent").delete().lt("t", new Date(now - 14 * 86400e3).toISOString());
  return sent;
}

// Speicher aufräumen: Dateien, die in keinem Beitrag/Profil mehr vorkommen
async function cleanup() {
  let total = 0;
  for (let round = 0; round < 10; round++) {
    const { data, error } = await sb.rpc("unused_uploads", { lim: 500 });
    if (error) throw error;
    const names = (data ?? []) as string[];
    if (!names.length) break;
    const { error: e2 } = await sb.storage.from("uploads").remove(names);
    if (e2) throw e2;
    total += names.length;
    if (names.length < 500) break;
  }
  return total;
}

async function handle(ev: any) {
  if (ev.type === "reminders") return await reminders();
  if (ev.type === "cleanup") return await cleanup();
  const W = await world();
  const d = ev.data || {};
  const notMuted = async (u: string, by: string) => !((await prefsOf(u)).mutedUsers || []).includes(by);

  if (ev.type === "chat") {
    const ch = d.ch || "allgemein";
    const to: string[] = [];
    for (const u of new Set<string>(d.men || [])) {
      if (u !== d.by && W.ok(u) && W.can(u, "chat_read") && W.chVis(u, ch) && (await notMuted(u, d.by))) to.push(u);
    }
    return await send(to, "ment", {
      title: `${W.name(d.by)} in #${W.chName(ch)}${d.th ? " (Thread)" : ""}`, body: preview(d),
      url: SITE + "#chat", tag: "m-" + String(ev.path).split("/")[1],
    });
  }
  if (ev.type === "dm") {
    const u = String(ev.path).split("/")[1];
    if (!W.ok(u) || !(await notMuted(u, d.from))) return 0;
    return await send([u], "dm", {
      title: `Nachricht von ${W.name(d.from)}`, body: preview(d),
      url: SITE + "#nachrichten", tag: "dm-" + d.from,
    });
  }
  if (ev.type === "group") {
    const gid = String(ev.path).split("/")[1];
    const g = await doc("groups/" + gid);
    if (!g) return 0;
    const to: string[] = [];
    for (const u of (g.members || []) as string[]) if (u !== d.from && W.ok(u) && (await notMuted(u, d.from))) to.push(u);
    return await send(to, "dm", {
      title: `${W.name(d.from)} in „${g.name || "Gruppe"}“`, body: preview(d),
      url: SITE + "#nachrichten", tag: "g-" + gid,
    });
  }
  if (ev.type === "bday") {
    const u = String(ev.uid || "");
    const { data: subs } = await sb.from("push_subs").select("uid");
    const to = [...new Set((subs ?? []).map((s: any) => String(s.uid)))].filter((x) => x !== u && W.ok(x));
    return await send(to, "ann", { title: "🎂 Geburtstag", body: `Heute hat ${W.name(u)} Geburtstag – gratuliere im Chat!`, url: SITE + "#chat", tag: "bday-" + u });
  }
  if (ev.type === "ann") {
    const { data: subs } = await sb.from("push_subs").select("uid");
    const to = [...new Set((subs ?? []).map((s: any) => String(s.uid)))].filter((u) => u !== d.by && W.ok(u));
    return await send(to, "ann", { title: "Ankündigung", body: short(d.text || ""), url: SITE, tag: "ann" });
  }
  return 0;
}

Deno.serve(async (req) => {
  try {
    const c = await config();
    if (!c.secret || req.headers.get("x-sh-secret") !== c.secret) return new Response("forbidden", { status: 403 });
    const ev = await req.json();
    const n = await handle(ev);
    return new Response(JSON.stringify({ ok: true, sent: n }), { headers: { "Content-Type": "application/json" } });
  } catch (e) {
    console.error(e);
    return new Response(JSON.stringify({ ok: false, error: String((e as Error)?.message || e) }), { status: 500 });
  }
});
