-- =====================================================================
--  Squad Hub – Datenbank für Supabase
--  Einmal komplett im Supabase "SQL Editor" ausführen (Run).
--  Kann gefahrlos erneut ausgeführt werden.
-- =====================================================================

-- Aufräumen einer älteren Version (Hilfsfunktionen lagen früher in "public")
drop function if exists public.can_read(text, jsonb) cascade;
drop function if exists public.can_write(text, text, jsonb) cascade;
drop function if exists public.has_perm(text) cascade;
drop function if exists public.ch_visible(text) cascade;
drop function if exists public.my_role() cascade;
drop function if exists public.is_member() cascade;
drop function if exists public.is_banned() cascade;
drop function if exists public.is_admin() cascade;
drop function if exists public.sh_doc(text) cascade;
drop function if exists public.sh_default_roles() cascade;
drop function if exists public.docs_before_insert() cascade;
drop function if exists public.docs_before_update() cascade;

-- ---------- Tabellen ----------
create table if not exists public.docs (
  path        text primary key,
  parent      text not null default '',
  id          text not null default '',
  data        jsonb not null default '{}'::jsonb,
  created_by  uuid default auth.uid(),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists docs_parent_idx on public.docs (parent);
-- schnelleres Sortieren/Filtern im Chat (neueste zuerst, pro Kanal)
create index if not exists docs_parent_t_idx on public.docs (parent, (data->'t'));
create index if not exists docs_chat_ch_idx on public.docs ((data->>'ch'), (data->'t')) where parent = 'chat';
alter table public.docs replica identity full;

create table if not exists public.site_admins (
  uid uuid primary key
);

-- ---------- Hilfsfunktionen (im Schema "private", von außen nicht aufrufbar) ----------
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;
create or replace function private.sh_doc(p text) returns jsonb
language sql stable security definer set search_path = public as $$
  select data from public.docs where path = p
$$;

-- „Dieses Gerät 30 Tage merken“: Ein gemerktes Gerät weist sich mit einem geheimen Schlüssel aus.
-- Die Anmeldung (Session) gilt dann wie mit bestätigtem Code – nur für diese eine Session.
create table if not exists private.mfa_devices (
  id uuid primary key default gen_random_uuid(),
  uid uuid not null references auth.users(id) on delete cascade,
  token_hash text not null unique,
  label text,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  last_used timestamptz
);
create table if not exists private.mfa_sessions (
  session_id text primary key,
  uid uuid not null references auth.users(id) on delete cascade,
  device_id uuid references private.mfa_devices(id) on delete cascade,
  expires_at timestamptz not null
);
revoke all on private.mfa_devices, private.mfa_sessions from public, anon, authenticated;
create or replace function private.aal_ok() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce(auth.jwt()->>'aal', 'aal1') = 'aal2'
      or exists (select 1 from private.mfa_sessions s
                  where s.session_id = auth.jwt()->>'session_id' and s.uid = auth.uid() and s.expires_at > now())
$$;
-- Owner-Rechte gibt es nur mit bestätigter Zwei-Faktor-Anmeldung (aal2 oder gemerktes Gerät)
create or replace function private.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.site_admins where uid = auth.uid()) and private.aal_ok()
$$;

create or replace function private.is_banned() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.docs where path = 'banned/' || auth.uid()::text)
$$;

-- Mitglied = Admin, oder freigeschaltet (hat eine Rollen-Zuweisung) und nicht gesperrt
create or replace function private.is_member() returns boolean
language plpgsql stable security definer set search_path = public as $$
begin
  if private.is_admin() then return true; end if;
  if private.is_banned() or not exists (select 1 from public.docs where path = 'assign/' || auth.uid()::text) then return false; end if;
  -- Wartungsmodus: nur wer das Recht „Zugang im Wartungsmodus“ hat
  -- Rolle verlangt Zwei-Faktor-Anmeldung
  if coalesce((private.my_role()->'perms'->>'mfa_required')::boolean, false) and not private.aal_ok() then
    return false;
  end if;
  if coalesce((select (data->>'on')::boolean from public.docs where path = 'config/maint'), false) then
    return coalesce((private.my_role()->'perms'->>'maint_access')::boolean, false);
  end if;
  return true;
end $$;

create or replace function private.sh_default_roles() returns jsonb
language sql immutable set search_path = public as $$
  select '{"def":"member","roles":[
    {"id":"mod","name":"Moderator","color":"#19b36b","perms":{"wall_view":true,"wall_post":true,"wish":true,"clips_view":true,"clips_post":true,"servers_view":true,"servers_edit":true,"todos":true,"countdown_edit":true,"bot":true,"games_play":true,"wiki_view":true,"wiki_edit":true,"releases_view":true,"releases_edit":true,"sessions_view":true,"sessions_post":true,"stickers_use":true,"gallery_view":true,"gallery_post":true,"groups_create":true,"schedule":true,"links":true,"gifs":true,"chat_threads":true,"nick_change":true,"avatar":true,"see_lastseen":true,"slow_bypass":true,"polls_close":true,"events_edit":true,"chat_read":true,"chat_write":true,"polls":true,"dm":true,"react":true,"upload_images":true,"forum_read":true,"forum_new":true,"forum_reply":true,"events_view":true,"events_create":true,"members_view":true,"pin":true,"edit_others":true,"moderate":true,"announce":true,"manage_channels":true,"assign_roles":true,"manage_roles":true,"remove_members":true,"reports":true,"manage_rules":true,"view_log":true,"clear_chat":true,"clear_forum":true,"purge_members":true,"invite":true,"backup":true,"timeout":true,"voice":true,"view_archive":true,"lfg":true,"games_view":true,"stats_view":true,"bookmarks":true,"rules_view":true,"mention_all":true,"emojis":true,"warn":true,"modnotes":true,"maint_access":true}},
    {"id":"member","name":"Mitglied","color":"#2e9cff","perms":{"wall_view":true,"wall_post":true,"wish":true,"clips_view":true,"clips_post":true,"servers_view":true,"todos":true,"bot":true,"games_play":true,"wiki_view":true,"wiki_edit":true,"releases_view":true,"releases_edit":true,"sessions_view":true,"sessions_post":true,"stickers_use":true,"gallery_view":true,"gallery_post":true,"groups_create":true,"schedule":true,"links":true,"gifs":true,"chat_threads":true,"nick_change":true,"avatar":true,"see_lastseen":true,"chat_read":true,"forum_read":true,"events_view":true,"members_view":true,"chat_write":true,"polls":true,"dm":true,"react":true,"upload_images":true,"forum_new":true,"forum_reply":true,"events_create":true,"voice":true,"lfg":true,"games_view":true,"stats_view":true,"bookmarks":true,"rules_view":true}},
    {"id":"guest","name":"Gast","color":"#6b8583","perms":{"wall_view":true,"clips_view":true,"servers_view":true,"chat_threads":true,"avatar":true,"chat_read":true,"forum_read":true,"events_view":true,"members_view":true}}
  ]}'::jsonb
$$;

create or replace function private.my_role() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare cfg jsonb; rid text; r jsonb;
begin
  cfg := private.sh_doc('config/roles');
  if cfg is null or jsonb_typeof(cfg->'roles') <> 'array' or jsonb_array_length(cfg->'roles') = 0 then
    cfg := private.sh_default_roles();
  end if;
  rid := coalesce(private.sh_doc('assign/' || auth.uid()::text)->>'role', cfg->>'def');
  select e into r from jsonb_array_elements(cfg->'roles') e where e->>'id' = rid limit 1;
  return r;
end $$;

create or replace function private.has_perm(p text) returns boolean
language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is null then return false; end if;
  if private.is_admin() then return true; end if;
  if not private.is_member() then return false; end if;
  return coalesce((private.my_role()->'perms'->>p)::boolean, false);
end $$;

create or replace function private.ch_visible(ch text) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare chs jsonb; c jsonb;
begin
  if private.is_admin() then return true; end if;
  chs := private.sh_doc('config/channels')->'list';
  if chs is null or jsonb_typeof(chs) <> 'array' then return true; end if;
  select e into c from jsonb_array_elements(chs) e where e->>'id' = coalesce(ch, 'allgemein') limit 1;
  if c is null then return true; end if;
  if coalesce(jsonb_array_length(case when jsonb_typeof(c->'roles') = 'array' then c->'roles' end), 0) = 0
     and coalesce(jsonb_array_length(case when jsonb_typeof(c->'users') = 'array' then c->'users' end), 0) = 0 then return true; end if;
  -- Freigabe für eine Rolle gilt auch für alle höheren Rollen
  return coalesce(c->'users' ? coalesce(auth.uid()::text, ''), false)
      or exists (select 1 from jsonb_array_elements_text(case when jsonb_typeof(c->'roles') = 'array' then c->'roles' else '[]'::jsonb end) r
                  where private.role_rank(r) < 999 and private.role_rank(r) >= private.user_rank(auth.uid()::text));
end $$;

create or replace function private.in_group(gid text) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((private.sh_doc('groups/' || gid)->'members') ? auth.uid()::text, false)
$$;

-- Timeout: darf gerade nichts schreiben
create or replace function private.timed_out() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.docs where path = 'timeouts/' || auth.uid()::text
                 and coalesce((data->>'until')::numeric, 0) > extract(epoch from now()) * 1000)
    and not private.is_admin()
$$;

-- Automod: gesperrte Wörter und Link-Sperre für neue Mitglieder
create or replace function private.automod_ok(txt text) returns boolean
language sql stable security definer set search_path = public as $$
  with c as (select coalesce((select data from public.docs where path = 'config/automod'), '{}'::jsonb) as d)
  -- Links brauchen das Recht „Links posten“; der Rest des Filters gilt nicht für „Automod ignorieren“
  select (coalesce(txt, '') !~* '(https?://|www\.)' or private.is_admin() or private.has_perm('links'))
     and (private.is_admin() or private.has_perm('automod_bypass') or coalesce(txt, '') = '' or (
    not exists (select 1 from c, jsonb_array_elements_text(case when jsonb_typeof(c.d->'words') = 'array' then c.d->'words' else '[]'::jsonb end) w
                where length(trim(w)) > 0 and position(lower(trim(w)) in lower(txt)) > 0)
    and not (txt ~* '(https?://|www\.)'
             and coalesce((select (d->>'linkDays')::int from c), 0) > 0
             and coalesce((select created_at from public.docs where path = 'assign/' || auth.uid()::text), now())
                 > now() - make_interval(days => coalesce((select (d->>'linkDays')::int from c), 0)))))
$$;

-- Rangordnung: Reihenfolge der Rollen (oben = höher). Owner steht über allen.
create or replace function private.role_rank(rid text) returns int
language sql stable security definer set search_path = public as $$
  select coalesce((select (o - 1)::int
                     from jsonb_array_elements(coalesce(private.sh_doc('config/roles')->'roles', private.sh_default_roles()->'roles'))
                          with ordinality t(r, o)
                    where r->>'id' = rid limit 1), 999)
$$;
create or replace function private.user_rank(uid text) returns int
language sql stable security definer set search_path = public as $$
  select case when exists (select 1 from public.site_admins s where s.uid::text = $1) then -1
    else private.role_rank(coalesce((select data->>'role' from public.docs where path = 'assign/' || $1),
                                    coalesce(private.sh_doc('config/roles')->>'def', 'member'))) end
$$;
create or replace function private.outranks(target text) returns boolean
language sql stable security definer set search_path = public as $$
  select private.is_admin() or (target is not null and private.user_rank(auth.uid()::text) < private.user_rank(target))
$$;

-- Kanal-Einstellung lesen (archiviert, langsamer Modus)
create or replace function private.ch_conf(ch text) returns jsonb
language sql stable security definer set search_path = public as $$
  select e from jsonb_array_elements(coalesce(private.sh_doc('config/channels')->'list', '[]'::jsonb)) e
   where e->>'id' = coalesce(nullif(ch, ''), 'allgemein') limit 1
$$;
create or replace function private.ch_archived(ch text) returns boolean
language sql stable set search_path = public as $$
  select coalesce((private.ch_conf(ch)->>'archived')::boolean, false)
$$;
-- Langsamer Modus: letzte eigene Nachricht im Kanal muss alt genug sein
create or replace function private.slow_ok(ch text) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare sec int := coalesce((private.ch_conf(ch)->>'slow')::int, 0);
begin
  if sec <= 0 or private.is_admin() or private.has_perm('slow_bypass') then return true; end if;
  return not exists (
    select 1 from public.docs
     where parent = 'chat' and data->>'by' = auth.uid()::text
       and coalesce(data->>'ch', 'allgemein') = coalesce(nullif(ch, ''), 'allgemein')
       and data->>'sys' is null
       and created_at > now() - make_interval(secs => sec - 1));
end $$;

-- Forum-Kategorien: ohne Rollen-Auswahl für alle sichtbar
create or replace function private.cat_visible(cat text) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare cs jsonb; c jsonb;
begin
  if cat is null or cat = '' or private.is_admin() then return true; end if;
  cs := private.sh_doc('config/forumcats')->'list';
  if cs is null or jsonb_typeof(cs) <> 'array' then return true; end if;
  select e into c from jsonb_array_elements(cs) e where e->>'id' = cat limit 1;
  if c is null or jsonb_typeof(c->'roles') <> 'array' or jsonb_array_length(c->'roles') = 0 then return true; end if;
  return exists (select 1 from jsonb_array_elements_text(c->'roles') r
                  where private.role_rank(r) < 999 and private.role_rank(r) >= private.user_rank(auth.uid()::text));
end $$;

-- ---------- Wer darf was lesen? ----------
create or replace function private.can_read(p text, d jsonb) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare
  u  text := auth.uid()::text;
  s1 text := split_part(p, '/', 1);
  s2 text := split_part(p, '/', 2);
  th jsonb;
begin
  if u is null then return false; end if;
  -- private Bereiche: nur die Person selbst
  if s1 = 'inbox' then return s2 = u or (d->>'from' = u and split_part(p, '/', 4) <> ''); end if;
  if s1 = 'data' then return s2 = 'users' and split_part(p, '/', 3) = u; end if;
  -- für den Login-Ablauf nötig
  if s1 in ('config', 'banned') then return true; end if;
  if s1 in ('profiles', 'assign') then return s2 = u or private.is_member(); end if;
  -- alles andere nur für freigeschaltete Mitglieder
  if not private.is_member() then return false; end if;
  case s1
    when 'chat'    then return private.has_perm('chat_read') and private.ch_visible(d->>'ch')
                           and (not private.ch_archived(d->>'ch') or private.has_perm('view_archive'));
    when 'threads' then
      th := case when split_part(p, '/', 3) = '' then d else private.sh_doc('threads/' || s2) end;
      return private.has_perm('forum_read') and private.cat_visible(th->>'cat')
         and (not coalesce((th->>'archived')::boolean, false) or private.has_perm('view_archive'));
    when 'groups'  then return case when split_part(p, '/', 3) = '' then coalesce(d->'members' ? u, false) else private.in_group(s2) end;
    when 'invites' then return private.has_perm('invite') and (private.is_admin() or d->>'by' = u or private.role_rank(d->>'role') > private.user_rank(u));
    when 'timeouts' then return true;
    when 'seen'     then return s2 = u or private.is_admin() or (private.has_perm('see_lastseen') and not coalesce((d->>'hide')::boolean, false));
    when 'deleted'  then return true;
    when 'lfg'      then return private.has_perm('lfg');
    when 'gallery'  then return private.has_perm('gallery_view');
    when 'wiki'     then return private.has_perm('wiki_view');
    when 'wall'     then return private.has_perm('wall_view');
    when 'wish'     then return private.has_perm('wish');
    when 'clips'    then return private.has_perm('clips_view');
    when 'servers'  then return private.has_perm('servers_view');
    when 'todos'    then return private.has_perm('todos');
    when 'countdowns' then return true;
    when 'daily'    then return true;
    when 'releases' then return private.has_perm('releases_view');
    when 'sessions' then return private.has_perm('sessions_view');
    when 'findtime' then return private.has_perm('events_view');
    when 'warns'    then return private.has_perm('warn') or d->>'target' = u;
    when 'modnotes' then return private.has_perm('modnotes');
    when 'scheduled' then return d->>'by' = u;
    when 'events'  then return private.has_perm('events_view');
    when 'log'     then return private.has_perm('view_log');
    when 'reports' then return private.has_perm('reports') or d->>'by' = u;
    else return false;
  end case;
end $$;

-- ---------- Wer darf was schreiben / löschen? ----------
create or replace function private.can_write(op text, p text, d jsonb) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare
  u  text := auth.uid()::text;
  n  int := coalesce(array_length(string_to_array(p, '/'), 1), 0);
  s1 text := split_part(p, '/', 1);
  s2 text := split_part(p, '/', 2);
  s3 text := split_part(p, '/', 3);
begin
  if u is null then return false; end if;

  if s1 = 'data' then return s2 = 'users' and s3 = u; end if;

  if s1 = 'profiles' then
    if n <> 2 then return false; end if;
    if op = 'delete' then return private.is_admin() or (s2 <> u and private.has_perm('remove_members')
                                  and not exists (select 1 from public.site_admins where uid::text = s2) and private.outranks(s2)); end if;
    if private.is_banned() and not private.is_admin() then return false; end if;
    return s2 = u or private.is_admin();
  end if;

  if s1 = 'inbox' then
    if n <> 4 or s3 <> 'm' then return false; end if;
    if op = 'insert' then
      return d->>'from' = u and private.has_perm('dm') and (s2 = u or d->>'to' = s2)
         and (s2 = u or private.automod_ok(d->>'text'))
         and (d->>'gif' is null or private.has_perm('gifs'))
         and (d->>'stk' is null or private.has_perm('stickers_use'))
         and (d->>'img' is null or private.has_perm('upload_images'))
         and (d->>'audio' is null or private.has_perm('voice'))
         and not private.timed_out();
    end if;
    if op = 'delete' then return s2 = u or d->>'from' = u; end if;
    return s2 = u;
  end if;

  if s1 = 'reports' then
    if op = 'insert' then return d->>'by' = u and private.is_member(); end if;
    return private.has_perm('reports');
  end if;

  if s1 = 'log' then return op = 'insert' and d->>'by' = u and private.is_member(); end if;

  if not private.is_member() then return false; end if;

  if s1 = 'config' then
    return case s2
      when 'roles'    then private.has_perm('manage_roles') and (private.is_admin() or exists (select 1 from public.docs where path = 'config/roles'))
      when 'channels' then private.has_perm('manage_channels')
      when 'announce' then private.has_perm('announce')
      when 'welcome'  then private.has_perm('manage_welcome')
      when 'rules'    then private.has_perm('manage_rules')
      when 'forumcats' then private.has_perm('manage_channels')
      when 'autoroles' then private.has_perm('manage_autoroles') and (private.is_admin() or not exists (
                              select 1 from jsonb_array_elements(case when jsonb_typeof(d->'rules') = 'array' then d->'rules' else '[]'::jsonb end) r
                               where private.role_rank(r->>'to') <= private.user_rank(u) or private.role_rank(r->>'from') <= private.user_rank(u)))
      when 'emojis'    then private.has_perm('emojis')
      when 'stickers'  then private.has_perm('stickers_manage')
      when 'warncfg'   then private.has_perm('warn')
      when 'automod'   then private.has_perm('automod_config')
      when 'gameroles' then private.has_perm('manage_groles')
      when 'maint'     then private.has_perm('maint_toggle')
      when 'levelup'   then private.has_perm('site_settings')
      when 'site'      then private.has_perm('site_settings')
      else private.is_admin() end;
  end if;

  if s1 = 'assign' then
    return n = 2 and private.has_perm('assign_roles') and (s2 <> u or private.is_admin())
       and (private.is_admin() or (not exists (select 1 from public.site_admins where uid::text = s2)
            and private.outranks(s2) and private.role_rank(d->>'role') > private.user_rank(u)));
  end if;

  if s1 = 'banned' then
    return n = 2 and private.has_perm('remove_members') and s2 <> u
       and not exists (select 1 from public.site_admins where uid::text = s2) and private.outranks(s2);
  end if;

  if s1 = 'seen' then return n = 2 and s2 = u; end if;

  if s1 = 'warns' then
    if n = 2 and op = 'delete' then return private.has_perm('warns_delete') and private.outranks(d->>'target'); end if;
    if n <> 2 or not private.has_perm('warn') then return false; end if;
    if op = 'insert' then
      return d->>'by' = u and d->>'target' is distinct from u
         and not exists (select 1 from public.site_admins where uid::text = d->>'target') and private.outranks(d->>'target');
    end if;
    return op = 'delete' and private.outranks(d->>'target');
  end if;

  if s1 = 'modnotes' then
    if n <> 2 or not private.has_perm('modnotes') then return false; end if;
    return op <> 'insert' or (d->>'by' = u and not exists (select 1 from public.site_admins where uid::text = d->>'target') and private.outranks(d->>'target'));
  end if;

  if s1 = 'timeouts' then
    return n = 2 and private.has_perm('timeout') and s2 <> u
       and not exists (select 1 from public.site_admins where uid::text = s2) and private.outranks(s2);
  end if;

  if s1 = 'scheduled' then
    if n <> 2 or d->>'by' is distinct from u then return false; end if;
    if op in ('insert', 'update') then
      if not private.has_perm('schedule') then return false; end if;
      return case d->>'kind'
        when 'ann' then private.has_perm('announce')
        when 'dm' then private.has_perm('dm') and d->>'to' is distinct from u and private.member_id(d->>'to')
        when 'group' then private.has_perm('dm') and private.in_group(d->>'gid')
        else private.has_perm('chat_write') and private.ch_visible(d->>'ch') and not private.ch_archived(d->>'ch') end;
    end if;
    return true;
  end if;

  if s1 = 'chat' then
    if n <> 2 then return false; end if;
    if op = 'insert' then
      if d->>'sys' = 'welcome' then return (d->>'by' = u or private.has_perm('assign_roles')) and coalesce(d->>'text', '') = '' and private.ch_visible(d->>'ch'); end if;
      return d->>'by' = u and coalesce(d->>'sys', '') not in ('bot', 'anniv', 'game') and private.has_perm('chat_write') and private.ch_visible(d->>'ch')
         and (d->'poll' is null or private.has_perm('polls'))
         and (d->>'img' is null or private.has_perm('upload_images'))
         and (d->>'audio' is null or private.has_perm('voice'))
         and (d->>'gif' is null or private.has_perm('gifs'))
         and (d->>'stk' is null or private.has_perm('stickers_use'))
         and (d->>'th' is null or private.has_perm('chat_threads'))
         and not private.timed_out() and not private.ch_archived(d->>'ch') and private.slow_ok(d->>'ch')
         and private.automod_ok(d->>'text')
         and ((d->'menAll' is null and d->'menRoles' is null and coalesce(jsonb_array_length(case when jsonb_typeof(d->'men') = 'array' then d->'men' end), 0) <= 15)
              or private.has_perm('mention_all')
              or (d->'menAll' is null and d->'menRoles' is null and jsonb_typeof(d->'menG') = 'array'
                  and (select count(*) from jsonb_array_elements_text(case when jsonb_typeof(d->'men') = 'array' then d->'men' else '[]'::jsonb end) m
                       where not exists (select 1 from public.docs pr where pr.path = 'profiles/' || m
                                           and jsonb_typeof(pr.data->'groles') = 'array'
                                           and pr.data->'groles' ?| array(select jsonb_array_elements_text(d->'menG')))) <= 15));
    elsif op = 'delete' then
      return d->>'by' = u or ((private.has_perm('moderate') or private.has_perm('reports')) and private.outranks(d->>'by'));
    end if;
    return private.has_perm('chat_read') and private.ch_visible(d->>'ch') and not private.ch_archived(d->>'ch');
  end if;

  if s1 = 'groups' then
    if n = 2 then
      if op = 'insert' then
        return d->>'by' = u and private.has_perm('groups_create') and coalesce(d->'members' ? u, false);
      elsif op = 'delete' then
        return d->>'by' = u;
      end if;
      return coalesce(d->'members' ? u, false) or private.in_group(s2);
    end if;
    if n <> 4 or s3 <> 'm' then return false; end if;
    if op = 'insert' then
      return d->>'from' = u and private.has_perm('dm') and private.in_group(s2)
         and private.automod_ok(d->>'text')
         and (d->>'gif' is null or private.has_perm('gifs'))
         and (d->>'stk' is null or private.has_perm('stickers_use'))
         and (d->>'img' is null or private.has_perm('upload_images'))
         and (d->>'audio' is null or private.has_perm('voice'))
         and not private.timed_out();
    elsif op = 'delete' then
      return d->>'from' = u;
    end if;
    return private.in_group(s2) and private.has_perm('react');
  end if;

  if s1 = 'invites' then
    if n <> 2 then return false; end if;
    if op in ('insert', 'update') then
      return private.has_perm('invite')
         and (d->>'role' = coalesce(private.sh_doc('config/roles')->>'def', 'member') or private.has_perm('assign_roles'))
         and (private.is_admin() or private.role_rank(d->>'role') > private.user_rank(u));
    end if;
    return private.has_perm('invite');
  end if;

  if s1 = 'threads' then
    if not (n = 2 or (n = 4 and s3 = 'replies')) then return false; end if;
    if op = 'insert' then
      return d->>'by' = u
         and private.has_perm(case when n = 2 then 'forum_new' else 'forum_reply' end)
         and private.automod_ok(concat_ws(' ', d->>'title', d->>'body', d->'poll'->>'q'))
         and (d->>'img' is null or private.has_perm('upload_images'))
         and not private.timed_out()
         and (n = 4 or (private.cat_visible(d->>'cat') and (d->'poll' is null or private.has_perm('polls'))))
         and (n = 2 or coalesce((private.sh_doc('threads/' || s2)->>'archived')::boolean, false) = false);
    elsif op = 'delete' then
      return d->>'by' = u or ((private.has_perm('moderate') or private.has_perm('reports')) and private.outranks(d->>'by'));
    end if;
    return private.has_perm('forum_read');
  end if;

  if s1 = 'lfg' then
    if n <> 2 then return false; end if;
    if op = 'insert' then
      return d->>'by' = u and private.has_perm('lfg') and not private.timed_out()
         and private.automod_ok(concat_ws(' ', d->>'game', d->>'text'));
    elsif op = 'delete' then
      return d->>'by' = u or (private.has_perm('moderate') and private.outranks(d->>'by'));
    end if;
    return private.has_perm('lfg');
  end if;

  -- Profil-Pinnwand
  if s1 = 'wall' then
    if n <> 2 then return false; end if;
    if op = 'insert' then
      return d->>'by' = u and private.has_perm('wall_post') and not private.timed_out()
         and exists (select 1 from public.docs pr where pr.path = 'profiles/' || (d->>'to'))
         and length(coalesce(d->>'text', '')) between 1 and 500 and private.automod_ok(d->>'text');
    elsif op = 'delete' then
      return d->>'by' = u or d->>'to' = u or (private.has_perm('moderate') and private.outranks(d->>'by'));
    end if;
    return false;
  end if;
  -- Spiele-Wunschliste (jeder darf sich ein- und austragen)
  if s1 = 'wish' then
    if n <> 2 then return false; end if;
    if op = 'delete' then return d->>'by' = u or (private.has_perm('moderate') and private.outranks(d->>'by')); end if;
    return private.has_perm('wish') and not private.timed_out() and (op <> 'insert' or d->>'by' = u)
       and length(coalesce(d->>'game', '')) between 1 and 60 and jsonb_typeof(coalesce(d->'users', '[]'::jsonb)) = 'array'
       and private.automod_ok(concat_ws(' ', d->>'game', d->>'note'));
  end if;
  -- Clip-Ecke (Bewertungen darf jeder abgeben)
  if s1 = 'clips' then
    if n <> 2 then return false; end if;
    if op = 'delete' then return d->>'by' = u or (private.has_perm('moderate') and private.outranks(d->>'by')); end if;
    if op = 'insert' then
      return d->>'by' = u and private.has_perm('clips_post') and not private.timed_out()
         and coalesce(d->>'url', '') ~ '^https://[^ ]+$' and length(d->>'url') between 12 and 500
         and length(coalesce(d->>'title', '')) <= 100 and private.automod_ok(concat_ws(' ', d->>'title', d->>'game'));
    end if;
    return private.has_perm('clips_view') and not private.timed_out();
  end if;
  -- Server-Infos
  if s1 = 'servers' then
    if n <> 2 then return false; end if;
    if op = 'delete' then return private.has_perm('servers_edit'); end if;
    return private.has_perm('servers_edit') and (op <> 'insert' or d->>'by' = u)
       and length(coalesce(d->>'name', '')) between 1 and 60 and length(coalesce(d->>'info', '')) <= 4000;
  end if;
  -- To-dos pro Spiel
  if s1 = 'todos' then
    if n <> 2 then return false; end if;
    if op = 'delete' then return private.has_perm('todos'); end if;
    return private.has_perm('todos') and not private.timed_out() and (op <> 'insert' or d->>'by' = u)
       and length(coalesce(d->>'game', '')) between 1 and 60 and length(coalesce(d->>'text', '')) between 1 and 200
       and private.automod_ok(concat_ws(' ', d->>'game', d->>'text'));
  end if;
  -- Event-Countdowns (Startseite)
  if s1 = 'countdowns' then
    if n <> 2 then return false; end if;
    if op = 'delete' then return d->>'by' = u or private.has_perm('countdown_edit'); end if;
    return private.has_perm('countdown_edit') and (op <> 'insert' or d->>'by' = u)
       and coalesce(d->>'at', '') ~ '^\d{4}-\d{2}-\d{2}' and length(coalesce(d->>'title', '')) between 1 and 80
       and private.automod_ok(d->>'title');
  end if;

  -- Crew-Wiki: alle mit „Wiki bearbeiten“ dürfen Seiten anlegen und ändern
  if s1 = 'wiki' then
    if n <> 2 then return false; end if;
    if op = 'delete' then return d->>'by' = u or (private.has_perm('moderate') and private.outranks(d->>'by')); end if;
    return private.has_perm('wiki_edit') and not private.timed_out()
       and (op <> 'insert' or d->>'by' = u)
       and length(coalesce(d->>'title', '')) between 1 and 120 and length(coalesce(d->>'body', '')) <= 40000
       and private.automod_ok(concat_ws(' ', d->>'title', d->>'body'));
  end if;
  -- Release-Countdown
  if s1 = 'releases' then
    if n <> 2 then return false; end if;
    if op = 'delete' then return d->>'by' = u or (private.has_perm('releases_edit') and private.outranks(d->>'by')); end if;
    return private.has_perm('releases_edit') and (op <> 'insert' or d->>'by' = u)
       and coalesce(d->>'date', '') ~ '^\d{4}-\d{2}-\d{2}$' and length(coalesce(d->>'title', '')) between 1 and 80
       and private.automod_ok(d->>'title');
  end if;
  -- Session-Log
  if s1 = 'sessions' then
    if n <> 2 then return false; end if;
    if op = 'delete' then return d->>'by' = u or (private.has_perm('moderate') and private.outranks(d->>'by')); end if;
    return d->>'by' = u and private.has_perm('sessions_post') and not private.timed_out()
       and length(coalesce(d->>'game', '')) between 1 and 60
       and private.automod_ok(concat_ws(' ', d->>'game', d->>'note', d->>'result'));
  end if;

  if s1 = 'gallery' then
    if n <> 2 then return false; end if;
    if op = 'insert' then
      return d->>'by' = u and private.has_perm('gallery_post') and not private.timed_out()
         and (d->>'img' is not null or coalesce(d->>'url', '') ~ '^https://')
         and (d->>'url' is null or (d->>'url' ~ '^https://[^ ]+$' and length(d->>'url') between 12 and 500))
         and private.automod_ok(concat_ws(' ', d->>'title', d->>'game'));
    elsif op = 'delete' then
      return d->>'by' = u or (private.has_perm('moderate') and private.outranks(d->>'by'));
    end if;
    return d->>'by' = u and private.has_perm('gallery_post');
  end if;

  if s1 = 'findtime' then
    if n <> 2 then return false; end if;
    if op = 'insert' then
      return d->>'by' = u and private.has_perm('events_create') and private.automod_ok(d->>'title');
    elsif op = 'delete' then
      return d->>'by' = u or (private.has_perm('moderate') and private.outranks(d->>'by'));
    end if;
    return private.has_perm('events_view');
  end if;

  if s1 = 'events' then
    if n <> 2 then return false; end if;
    if op = 'insert' then return d->>'by' = u and private.has_perm('events_create'); end if;
    if op = 'delete' then return d->>'by' = u or (private.has_perm('moderate') and private.outranks(d->>'by')); end if;
    return private.has_perm('events_view');
  end if;

  return false;
end $$;

-- ---------- Feinprüfung bei Änderungen fremder Beiträge ----------
create or replace function private.docs_before_insert() returns trigger
language plpgsql set search_path = public as $$
begin
  new.parent := regexp_replace(new.path, '/[^/]*$', '');
  if new.parent = new.path then new.parent := ''; end if;
  new.id := regexp_replace(new.path, '^.*/', '');
  new.created_by := auth.uid();
  new.created_at := now();
  new.updated_at := now();
  return new;
end $$;

create or replace function private.docs_before_update() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  u text := auth.uid()::text;
  s1 text := split_part(new.path, '/', 1);
  changed text[];
  k text;
  mr int;
  i int;
begin
  new.path := old.path; new.parent := old.parent; new.id := old.id;
  new.created_by := old.created_by; new.created_at := old.created_at;
  new.updated_at := now();
  -- Systemänderungen aus geprüften Server-Funktionen (z. B. Konto löschen)
  if current_setting('sh.sys', true) = '1' then return new; end if;
  if u is null or private.is_admin() then return new; end if;
  if s1 = 'groups' then
    if split_part(new.path, '/', 3) <> '' then
      -- Gruppennachrichten: nur die eigene Reaktion darf sich ändern
      if (new.data - 're') is distinct from (old.data - 're') then raise exception 'Gruppennachrichten können nicht geändert werden'; end if;
      if exists (
        select 1 from (select jsonb_object_keys(coalesce(new.data->'re', '{}'::jsonb)) k
                       union select jsonb_object_keys(coalesce(old.data->'re', '{}'::jsonb))) z
         where (select coalesce(jsonb_agg(x order by x), '[]'::jsonb) from jsonb_array_elements_text(coalesce(new.data->'re'->z.k, '[]'::jsonb)) x where x <> u)
               is distinct from
               (select coalesce(jsonb_agg(x order by x), '[]'::jsonb) from jsonb_array_elements_text(coalesce(old.data->'re'->z.k, '[]'::jsonb)) x where x <> u)
      ) then raise exception 'Nur die eigene Reaktion darf geändert werden'; end if;
      return new;
    end if;
    if new.data->>'by' is distinct from old.data->>'by' then raise exception 'Der Ersteller kann nicht geändert werden'; end if;
    if exists (select 1 from jsonb_array_elements_text(coalesce(old.data->'members', '[]'::jsonb)) x
               where not coalesce(new.data->'members' ? x, false) and x <> u) then
      raise exception 'Andere kannst du nicht aus der Gruppe entfernen';
    end if;
    if (coalesce(new.data->'seen', '{}'::jsonb) - u) is distinct from (coalesce(old.data->'seen', '{}'::jsonb) - u) then
      raise exception 'Nur der eigene Lesestand darf geändert werden';
    end if;
    return new;
  end if;
  if s1 in ('wish', 'clips') then
    if new.data->>'by' is distinct from old.data->>'by' then raise exception 'Der Ersteller kann nicht geändert werden'; end if;
    if old.data->>'by' is distinct from u then
      if (new.data - 'users' - 'r') is distinct from (old.data - 'users' - 'r') then raise exception 'Nur die eigene Stimme darf geändert werden'; end if;
      if (coalesce(new.data->'r', '{}'::jsonb) - u) is distinct from (coalesce(old.data->'r', '{}'::jsonb) - u) then raise exception 'Nur die eigene Bewertung darf geändert werden'; end if;
      if (select coalesce(jsonb_agg(x order by x), '[]'::jsonb) from jsonb_array_elements_text(coalesce(new.data->'users', '[]'::jsonb)) x where x <> u)
         is distinct from (select coalesce(jsonb_agg(x order by x), '[]'::jsonb) from jsonb_array_elements_text(coalesce(old.data->'users', '[]'::jsonb)) x where x <> u)
      then raise exception 'Nur der eigene Eintrag darf geändert werden'; end if;
    end if;
    return new;
  end if;
  if new.path = 'config/roles' then
    -- Rollen auf oder über der eigenen Stufe dürfen nicht verändert oder verschoben werden
    mr := private.user_rank(u);
    for i in 0..least(mr, 60) loop
      if (old.data->'roles'->i) is distinct from (new.data->'roles'->i) then
        raise exception 'Du kannst nur Rollen unterhalb deiner eigenen ändern';
      end if;
    end loop;
    if (select (o - 1)::int from jsonb_array_elements(new.data->'roles') with ordinality t(r, o) where r->>'id' = new.data->>'def' limit 1) <= mr then
      raise exception 'Die Standardrolle muss unter deiner eigenen liegen';
    end if;
    return new;
  end if;
  if s1 = 'profiles' then
    if coalesce(old.data->>'tag', '') <> '' and new.data->>'tag' is distinct from old.data->>'tag' and not private.has_perm('nick_change') then
      raise exception 'Du darfst deinen Gamertag nicht ändern';
    end if;
    if coalesce(new.data->>'avatar', '') <> '' and new.data->>'avatar' is distinct from old.data->>'avatar' and not private.has_perm('avatar') then
      raise exception 'Du darfst kein Profilbild hochladen';
    end if;
    if coalesce(new.data->>'banner', '') <> '' and new.data->>'banner' is distinct from old.data->>'banner' and not private.has_perm('avatar') then
      raise exception 'Du darfst kein Profilbild hochladen';
    end if;
    return new;
  end if;
  if s1 in ('lfg', 'findtime') and old.data->>'by' = u
     and (new.data->>'game', new.data->>'text', new.data->>'title') is distinct from (old.data->>'game', old.data->>'text', old.data->>'title')
     and not private.automod_ok(concat_ws(' ', new.data->>'game', new.data->>'text', new.data->>'title')) then
    raise exception 'Der Text enthält ein gesperrtes Wort';
  end if;
  if s1 = 'lfg' and old.data->>'by' is distinct from u then
    if (new.data - 'joined') is distinct from (old.data - 'joined') then raise exception 'Fremde Gesuche können nicht geändert werden'; end if;
    if (select coalesce(jsonb_agg(x order by x), '[]'::jsonb) from jsonb_array_elements_text(coalesce(new.data->'joined', '[]'::jsonb)) x where x <> u)
       is distinct from
       (select coalesce(jsonb_agg(x order by x), '[]'::jsonb) from jsonb_array_elements_text(coalesce(old.data->'joined', '[]'::jsonb)) x where x <> u) then
      raise exception 'Nur die eigene Teilnahme darf geändert werden';
    end if;
    if coalesce(new.data->'joined' ? u, false) and not coalesce(old.data->'joined' ? u, false) then
      if jsonb_array_length(coalesce(old.data->'joined', '[]'::jsonb)) >= coalesce((old.data->>'slots')::int, 1) then raise exception 'Das Gesuch ist schon voll'; end if;
      if coalesce((old.data->>'until')::numeric, 0) < extract(epoch from now()) * 1000 then raise exception 'Das Gesuch ist abgelaufen'; end if;
    end if;
    return new;
  end if;
  if s1 = 'findtime' and old.data->>'by' is distinct from u then
    if (new.data - 'votes') is distinct from (old.data - 'votes') then raise exception 'Fremde Terminfindungen können nicht geändert werden'; end if;
    if (coalesce(new.data->'votes', '{}'::jsonb) - u) is distinct from (coalesce(old.data->'votes', '{}'::jsonb) - u) then
      raise exception 'Nur die eigene Stimme darf geändert werden';
    end if;
    if old.data->'closed' is not null then raise exception 'Die Terminfindung ist abgeschlossen'; end if;
    return new;
  end if;
  if s1 not in ('chat', 'threads', 'events') then return new; end if;

  if new.data->>'by' is distinct from old.data->>'by' then
    raise exception 'Der Autor kann nicht geändert werden';
  end if;

  select array_agg(key) into changed from (
    select n.key from jsonb_each(new.data) n where n.value is distinct from old.data->n.key
    union
    select o.key from jsonb_each(old.data) o where not (new.data ? o.key)
  ) x;
  if changed is null then return new; end if;

  if s1 = 'threads' and split_part(new.path, '/', 3) = '' and coalesce((old.data->>'archived')::boolean, false)
     and not (changed <@ array['archived']) then
    raise exception 'Dieses Thema ist archiviert';
  end if;

  -- eigene Beiträge: alles außer Anpinnen ohne Recht
  if old.data->>'by' = u then
    if 'pinned' = any(changed) and not private.has_perm('pin') then raise exception 'Keine Berechtigung zum Anpinnen'; end if;
    if s1 = 'chat' and (new.data->>'ch' is distinct from old.data->>'ch' or new.data->>'sys' is distinct from old.data->>'sys'
                        or new.data->>'th' is distinct from old.data->>'th') then
      raise exception 'Kanal oder Art einer Nachricht kann nicht geändert werden';
    end if;
    if new.data->>'img' is not null and new.data->>'img' is distinct from old.data->>'img' and not private.has_perm('upload_images') then
      raise exception 'Keine Berechtigung für Bilder';
    end if;
    if new.data->>'audio' is not null and new.data->>'audio' is distinct from old.data->>'audio' and not private.has_perm('voice') then
      raise exception 'Keine Berechtigung für Sprachnachrichten';
    end if;
    if new.data->'poll' is not null and old.data->'poll' is null and not private.has_perm('polls') then
      raise exception 'Keine Berechtigung für Umfragen';
    end if;
    if (new.data->>'text', new.data->>'title', new.data->>'body') is distinct from (old.data->>'text', old.data->>'title', old.data->>'body')
       and not private.automod_ok(concat_ws(' ', new.data->>'text', new.data->>'title', new.data->>'body')) then
      raise exception 'Der Text enthält ein gesperrtes Wort';
    end if;
    return new;
  end if;

  -- fremde Termine bearbeiten
  if not private.outranks(old.data->>'by') and exists (select 1 from unnest(changed) c where c in ('text', 'body', 'title', 'edited', 'editedBy', 'cat', 'game', 'desc', 'start', 'repeat', 'limit', 'changed', 'changedBy', 'archived', 'poll')) then
    raise exception 'Beiträge von Leuten mit gleicher oder höherer Rolle kannst du nicht bearbeiten';
  end if;

  if s1 = 'events' and private.has_perm('events_edit')
     and changed <@ array['title', 'game', 'desc', 'start', 'repeat', 'limit', 'rsvp', 'rs', 'edited', 'editedBy', 'changed', 'changedBy'] then
    if new.data->>'editedBy' is distinct from u then raise exception 'editedBy muss die eigene Kennung sein'; end if;
    return new;
  end if;

  foreach k in array changed loop
    if k = 're' then
      if not private.has_perm('react') then raise exception 'Keine Berechtigung zum Reagieren'; end if;
    elsif k = 'votes' then
      if (coalesce(new.data->'votes', '{}'::jsonb) - u) is distinct from (coalesce(old.data->'votes', '{}'::jsonb) - u) then
        raise exception 'Nur die eigene Stimme darf geändert werden';
      end if;
      if (old.data->'poll'->>'end') is not null
         and (old.data->'poll'->>'end')::numeric <= extract(epoch from now()) * 1000 then
        raise exception 'Die Umfrage ist beendet';
      end if;
    elsif k = 'pinned' then
      if not private.has_perm('pin') then raise exception 'Keine Berechtigung zum Anpinnen'; end if;
    elsif k = 'archived' and s1 = 'threads' then
      if not private.has_perm('moderate') then raise exception 'Keine Berechtigung zum Archivieren'; end if;
    elsif k in ('text', 'body', 'title', 'edited', 'editedBy', 'cat') and s1 in ('chat', 'threads') then
      if not private.has_perm('edit_others') then raise exception 'Keine Berechtigung, fremde Beiträge zu bearbeiten'; end if;
      if k = 'editedBy' and new.data->>'editedBy' is distinct from u then raise exception 'editedBy muss die eigene Kennung sein'; end if;
    elsif k = 'poll' then
      if not private.has_perm('polls_close')
         or (new.data->'poll') - 'end' is distinct from (old.data->'poll') - 'end' then
        raise exception 'Keine Berechtigung für diese Umfrage';
      end if;
    elsif k in ('last', 'lastBy') and s1 = 'threads' then
      if not private.has_perm('forum_reply') then raise exception 'Keine Berechtigung'; end if;
    elsif k = 'rsvp' and s1 = 'events' then
      if (coalesce(new.data->'rsvp', '{}'::jsonb) - u) is distinct from (coalesce(old.data->'rsvp', '{}'::jsonb) - u) then
        raise exception 'Nur die eigene Zusage darf geändert werden';
      end if;
    elsif k = 'rs' and s1 = 'events' then
      if exists (
        select 1 from (
          select jsonb_object_keys(coalesce(new.data->'rs', '{}'::jsonb)) as key
          union select jsonb_object_keys(coalesce(old.data->'rs', '{}'::jsonb))
        ) z
        where (coalesce(new.data->'rs'->z.key, '{}'::jsonb) - u) is distinct from (coalesce(old.data->'rs'->z.key, '{}'::jsonb) - u)
      ) then
        raise exception 'Nur die eigene Zusage darf geändert werden';
      end if;
    else
      raise exception 'Fremde Beiträge dürfen nicht bearbeitet werden (%)', k;
    end if;
  end loop;
  return new;
end $$;

-- Wird ein Forenthema gelöscht, verschwinden auch seine Antworten
create or replace function private.docs_after_delete() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if old.path ~ '^threads/[^/]+$' then
    delete from public.docs where parent = old.path || '/replies';
  elsif old.path ~ '^groups/[^/]+$' then
    delete from public.docs where parent = old.path || '/m';
  end if;
  return old;
end $$;

drop trigger if exists docs_bi on public.docs;
create trigger docs_bi before insert on public.docs for each row execute function private.docs_before_insert();
drop trigger if exists docs_bu on public.docs;
create trigger docs_bu before update on public.docs for each row execute function private.docs_before_update();
drop trigger if exists docs_ad on public.docs;
create trigger docs_ad after delete on public.docs for each row execute function private.docs_after_delete();

-- ---------- Row Level Security ----------
alter table public.docs enable row level security;
alter table public.site_admins enable row level security;

drop policy if exists docs_select on public.docs;
drop policy if exists docs_insert on public.docs;
drop policy if exists docs_update on public.docs;
drop policy if exists docs_delete on public.docs;
create policy docs_select on public.docs for select to authenticated using (private.can_read(path, data));
create policy docs_insert on public.docs for insert to authenticated with check (private.can_write('insert', path, data));
create policy docs_update on public.docs for update to authenticated
  using (private.can_read(path, data) and private.can_write('update', path, data))
  with check (private.can_write('update', path, data));
create policy docs_delete on public.docs for delete to authenticated using (private.can_write('delete', path, data));

drop policy if exists admins_select on public.site_admins;
create policy admins_select on public.site_admins for select to authenticated using (true);

revoke all on public.docs from anon;
revoke all on public.site_admins from anon;
grant select, insert, update, delete on public.docs to authenticated;
grant select on public.site_admins to authenticated;

-- ---------- Aufrufbare Funktionen ----------
-- Teil-Update (wie "update" im Browser): oberste Felder zusammenführen
create or replace function public.merge_doc(p text, patch jsonb) returns void
language plpgsql security invoker set search_path = public as $$
begin
  update public.docs set data = data || patch where path = p;
  if not found then raise exception 'Dokument nicht gefunden oder keine Berechtigung: %', p; end if;
end $$;

-- Der erste angemeldete Mensch wird automatisch Besitzer (Admin)
create or replace function public.claim_owner() returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return false; end if;
  if not exists (select 1 from public.site_admins) then
    insert into public.site_admins (uid) values (auth.uid());
  end if;
  return private.is_admin();
end $$;

revoke execute on function public.merge_doc(text, jsonb) from public, anon;
revoke execute on function public.claim_owner() from public, anon;
revoke execute on all functions in schema private from public, anon;
grant execute on all functions in schema private to authenticated;
grant execute on function public.merge_doc(text, jsonb) to authenticated;
grant execute on function public.claim_owner() to authenticated;

-- ---------- Live-Updates ----------
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'docs') then
    alter publication supabase_realtime add table public.docs;
  end if;
end $$;

-- ---------- Bilder (Storage) ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('uploads', 'uploads', false, 10485760, array['image/png', 'image/jpeg', 'image/gif', 'image/webp', 'audio/webm', 'audio/ogg', 'audio/mp4', 'audio/mpeg', 'audio/aac', 'audio/x-m4a'])
on conflict (id) do update set public = true, file_size_limit = 10485760,
  allowed_mime_types = array['image/png', 'image/jpeg', 'image/gif', 'image/webp', 'audio/webm', 'audio/ogg', 'audio/mp4', 'audio/mpeg', 'audio/aac', 'audio/x-m4a'];

drop policy if exists sh_uploads_insert on storage.objects;
drop policy if exists sh_uploads_delete on storage.objects;
create policy sh_uploads_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'uploads' and (storage.foldername(name))[1] = auth.uid()::text and private.is_member());
create or replace function public.trust_device(label text) returns text
language plpgsql security definer set search_path = public as $$
declare tok text := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''); did uuid;
begin
  if auth.uid() is null or coalesce(auth.jwt()->>'aal', 'aal1') <> 'aal2' then raise exception 'Nur direkt nach Eingabe des Codes möglich'; end if;
  insert into private.mfa_devices (uid, token_hash, label, expires_at)
  values (auth.uid(), encode(sha256(convert_to(tok, 'UTF8')), 'hex'), left(coalesce(label, 'Gerät'), 60), now() + interval '30 days')
  returning id into did;
  -- höchstens 10 gemerkte Geräte pro Konto
  delete from private.mfa_devices where uid = auth.uid() and id not in (
    select id from private.mfa_devices where uid = auth.uid() order by created_at desc limit 10);
  insert into private.mfa_sessions (session_id, uid, device_id, expires_at)
  values (auth.jwt()->>'session_id', auth.uid(), did, now() + interval '30 days')
  on conflict (session_id) do update set device_id = excluded.device_id, expires_at = excluded.expires_at;
  return tok;
end $$;
create or replace function public.device_login(token text) returns boolean
language plpgsql security definer set search_path = public as $$
declare dv private.mfa_devices;
begin
  if auth.uid() is null or coalesce(auth.jwt()->>'session_id', '') = '' or coalesce(token, '') = '' then return false; end if;
  select * into dv from private.mfa_devices
   where uid = auth.uid() and token_hash = encode(sha256(convert_to(token, 'UTF8')), 'hex') and expires_at > now();
  if dv.id is null then return false; end if;
  update private.mfa_devices set last_used = now() where id = dv.id;
  insert into private.mfa_sessions (session_id, uid, device_id, expires_at)
  values (auth.jwt()->>'session_id', auth.uid(), dv.id, dv.expires_at)
  on conflict (session_id) do update set device_id = excluded.device_id, expires_at = excluded.expires_at;
  return true;
end $$;
create or replace function public.my_devices() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', d.id, 'label', d.label, 'created', d.created_at, 'expires', d.expires_at, 'used', d.last_used,
           'current', exists (select 1 from private.mfa_sessions s where s.device_id = d.id and s.session_id = auth.jwt()->>'session_id'))
         order by d.created_at desc), '[]'::jsonb)
    from private.mfa_devices d where d.uid = auth.uid() and d.expires_at > now()
$$;
create or replace function public.forget_device(dev uuid) returns boolean
language sql security definer set search_path = public as $$
  delete from private.mfa_devices where uid = auth.uid() and (dev is null or id = dev) returning true
$$;
revoke execute on function public.trust_device(text), public.device_login(text), public.my_devices(), public.forget_device(uuid) from public, anon;
grant execute on function public.trust_device(text), public.device_login(text), public.my_devices(), public.forget_device(uuid) to authenticated;


-- Aktivitätspunkte (XP) aller Mitglieder: Chat 1, Forenthema 5, Antwort 2, Termin 5, Gesuch 3, Terminfindung 3, Galerie 3
create or replace function public.xp_board() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not private.is_member() then return '{}'::jsonb; end if;
  return (select coalesce(jsonb_object_agg(uid, xp), '{}'::jsonb) from (
    select uid, sum(xp) xp from (
    select data->>'by' uid,
           sum(case when parent = 'chat' then 1 when parent = 'threads' then 5 when parent = 'events' then 5
                    when parent in ('lfg', 'findtime', 'gallery') then 3 else 2 end) xp
      from public.docs
     where data->>'by' is not null and data->>'sys' is null
       and (parent in ('chat', 'threads', 'events', 'lfg', 'findtime', 'gallery') or parent like 'threads/%/replies')
     group by 1
    union all
    select split_part(path, '/', 2), 2 * coalesce((data->>'total')::int, 0) from public.docs where parent = 'daily') x0
    group by 1) x
    where exists (select 1 from public.docs a where a.path = 'assign/' || x.uid)
       or exists (select 1 from public.site_admins s where s.uid::text = x.uid));
end $$;
revoke execute on function public.xp_board() from public, anon;
grant execute on function public.xp_board() to authenticated;

-- Zahlen für das Admin-Dashboard (Recht „Admin-Dashboard sehen“)
create or replace function public.dash_stats() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare since timestamptz := date_trunc('day', now() at time zone 'Europe/Berlin') at time zone 'Europe/Berlin' - interval '6 days';
begin
  if auth.uid() is null or not private.has_perm('dashboard_view') then raise exception 'Keine Berechtigung'; end if;
  return jsonb_build_object(
    'days', (select jsonb_agg(jsonb_build_object('d', to_char(g.d, 'YYYY-MM-DD'),
               'msg', coalesce(x.msg, 0), 'forum', coalesce(x.forum, 0), 'users', coalesce(x.users, 0)) order by g.d)
               from (select gs::date d from generate_series(((now() at time zone 'Europe/Berlin')::date - 6)::timestamp,
                                                            ((now() at time zone 'Europe/Berlin')::date)::timestamp, interval '1 day') gs) g
               left join (select (created_at at time zone 'Europe/Berlin')::date dd,
                                 count(*) filter (where parent = 'chat') msg,
                                 count(*) filter (where parent <> 'chat') forum,
                                 count(distinct data->>'by') users
                            from public.docs
                           where created_at >= since and data->>'sys' is null
                             and (parent = 'chat' or parent = 'threads' or parent like 'threads/%/replies')
                           group by 1) x on x.dd = g.d),
    'newMembers', (select count(*) from public.docs where parent = 'assign' and created_at >= since),
    'deleted', (select count(*) from public.docs where parent = 'deleted' and coalesce((data->>'t')::numeric, 0) >= extract(epoch from since) * 1000),
    'topCh', (select coalesce(jsonb_agg(jsonb_build_object('ch', ch, 'n', n) order by n desc), '[]'::jsonb) from (
                select coalesce(data->>'ch', 'allgemein') ch, count(*) n from public.docs
                 where parent = 'chat' and created_at >= since and data->>'sys' is null group by 1 order by 2 desc limit 5) t),
    'topUsers', (select coalesce(jsonb_agg(jsonb_build_object('id', uid, 'n', n) order by n desc), '[]'::jsonb) from (
                select data->>'by' uid, count(*) n from public.docs
                 where created_at >= since and data->>'sys' is null and data->>'by' is not null
                   and (parent = 'chat' or parent = 'threads' or parent like 'threads/%/replies') group by 1 order by 2 desc limit 5) t),
    'storage', (select jsonb_build_object('bytes', coalesce(sum((metadata->>'size')::bigint), 0), 'files', count(*))
                  from storage.objects where bucket_id = 'uploads'),
    'mfa', (select coalesce(jsonb_agg(jsonb_build_object('id', uid, 'on', on_) order by uid), '[]'::jsonb) from (
              select u.uid::text uid, exists (select 1 from auth.mfa_factors f where f.user_id = u.uid and f.status = 'verified') on_
                from (select uid from public.site_admins
                      union
                      select (split_part(a.path, '/', 2))::uuid from public.docs a
                       cross join lateral (select r from jsonb_array_elements(coalesce(private.sh_doc('config/roles')->'roles', '[]'::jsonb)) r
                                            where r->>'id' = a.data->>'role') rr
                       where a.parent = 'assign' and (coalesce((rr.r->'perms'->>'moderate')::boolean, false)
                                                      or coalesce((rr.r->'perms'->>'manage_roles')::boolean, false)
                                                      or coalesce((rr.r->'perms'->>'assign_roles')::boolean, false))) u) m)
  );
end $$;
revoke execute on function public.dash_stats() from public, anon;
grant execute on function public.dash_stats() to authenticated;


-- Umfrage-Archiv: alle beendeten Umfragen aus Chat und Forum, die man sehen darf
create or replace function public.poll_archive() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is null or not private.is_member() then return '[]'::jsonb; end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('path', path, 'data', data) order by (data->'poll'->>'end')::numeric desc nulls last), '[]'::jsonb)
            from (select path, data from public.docs
                   where (parent = 'chat' or parent = 'threads') and jsonb_typeof(data->'poll') = 'object'
                     and coalesce((data->'poll'->>'end')::numeric, 0) between 1 and extract(epoch from now()) * 1000
                     and private.can_read(path, data)
                   order by (data->'poll'->>'end')::numeric desc limit 200) x);
end $$;
revoke execute on function public.poll_archive() from public, anon;
grant execute on function public.poll_archive() to authenticated;

-- Release-Countdown: am Erscheinungstag (ab 9 Uhr) eine Meldung im Chat
create or replace function private.release_run() returns integer
language plpgsql security definer set search_path = public as $$
declare loc timestamp := now() at time zone 'Europe/Berlin'; today text := to_char(loc, 'YYYY-MM-DD'); r record; ch text; n int := 0;
begin
  if extract(hour from loc) < 9 then return 0; end if;
  select e->>'id' into ch from jsonb_array_elements(coalesce(private.sh_doc('config/channels')->'list', '[]'::jsonb)) e
   where coalesce(jsonb_array_length(e->'roles'), 0) = 0 and coalesce(jsonb_array_length(e->'users'), 0) = 0 and not coalesce((e->>'archived')::boolean, false) limit 1;
  for r in select id, data from public.docs where parent = 'releases' and data->>'date' = today loop
    begin
      insert into public.push_sent (key) values ('rel:' || today || ':' || r.id);
    exception when unique_violation then continue;
    end;
    insert into public.docs (path, data) values ('chat/rel-' || replace(today, '-', '') || '-' || left(r.id, 12),
      jsonb_build_object('sys', 'release', 'text', '', 'by', r.data->>'by', 'title', r.data->>'title', 'pl', r.data->>'pl', 'rid', r.id,
                         't', floor(extract(epoch from now()) * 1000), 'ch', coalesce(ch, 'allgemein')))
    on conflict (path) do nothing;
    n := n + 1;
  end loop;
  return n;
end $$;
revoke execute on function private.release_run() from public, anon, authenticated;

-- Muss dieses Konto die Zwei-Faktor-Anmeldung nutzen? (Owner immer, sonst per Rollenrecht)
create or replace function public.mfa_needed() returns boolean
language sql stable security definer set search_path = public as $$
  select auth.uid() is not null and (exists (select 1 from public.site_admins where uid = auth.uid())
    or coalesce((private.my_role()->'perms'->>'mfa_required')::boolean, false))
$$;
revoke execute on function public.mfa_needed() from public, anon;
grant execute on function public.mfa_needed() to authenticated;

-- Lesen nur für Berechtigte (Bucket ist privat, die Seite holt sich kurzlebige Links)
create or replace function public.site_logo_path() returns text
language sql stable security definer set search_path = public as $$
  select coalesce((select data->>'logo' from public.docs where path = 'config/site'), '')
$$;
grant execute on function public.site_logo_path() to anon, authenticated;
create index if not exists docs_img_idx on public.docs ((data->>'img')) where data ? 'img';
create index if not exists docs_audio_idx on public.docs ((data->>'audio')) where data ? 'audio';
create index if not exists docs_avatar_idx on public.docs ((data->>'avatar')) where data ? 'avatar';
create or replace function private.upload_ok(n text) returns boolean
language sql stable security definer set search_path = public as $$
  select auth.uid() is not null and (
       split_part(n, '/', 1) = auth.uid()::text
    or (private.is_member() and (
         exists (select 1 from public.docs d where d.data ? 'img' and d.data->>'img' = n and private.can_read(d.path, d.data))
      or exists (select 1 from public.docs d where d.data ? 'audio' and d.data->>'audio' = n and private.can_read(d.path, d.data))
      or exists (select 1 from public.docs d where d.data ? 'avatar' and d.data->>'avatar' = n and d.parent = 'profiles')
      or coalesce(private.sh_doc('config/emojis')->'list', '[]'::jsonb) @> jsonb_build_array(jsonb_build_object('img', n))
      or coalesce(private.sh_doc('config/stickers')->'list', '[]'::jsonb) @> jsonb_build_array(jsonb_build_object('img', n))
      or exists (select 1 from public.docs d where d.parent = 'profiles' and d.data->>'banner' = n)
      or n = public.site_logo_path())))
$$;
drop policy if exists sh_uploads_select on storage.objects;
create policy sh_uploads_select on storage.objects for select to authenticated
  using (bucket_id = 'uploads' and private.upload_ok(name));
drop policy if exists sh_uploads_select_logo on storage.objects;
create policy sh_uploads_select_logo on storage.objects for select to anon
  using (bucket_id = 'uploads' and name = public.site_logo_path());
update storage.buckets set public = false where id = 'uploads';

create policy sh_uploads_delete on storage.objects for delete to authenticated
  using (bucket_id = 'uploads' and (storage.foldername(name))[1] = auth.uid()::text);

-- ---------- Aufräum-Funktionen (Chat/Forum leeren, DM-Gespräch löschen, Mitglied endgültig löschen) ----------
create or replace function public.clear_chat(ch text) returns integer
language plpgsql security definer set search_path = public as $$
declare n int; c text := coalesce(nullif(ch, ''), 'allgemein');
begin
  if auth.uid() is null or not private.has_perm('clear_chat') or not private.ch_visible(c) then
    raise exception 'Keine Berechtigung, den Chat zu leeren';
  end if;
  delete from public.docs where parent = 'chat' and coalesce(data->>'ch', 'allgemein') = c;
  get diagnostics n = row_count;
  return n;
end $$;

drop function if exists public.clear_forum();
create or replace function public.clear_forum(cat text default null) returns integer
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if auth.uid() is null or not private.has_perm('clear_forum') then
    raise exception 'Keine Berechtigung, das Forum zu leeren';
  end if;
  if cat is null then
    delete from public.docs where parent like 'threads/%/replies';
    delete from public.docs where parent = 'threads';
  else
    -- Antworten verschwinden über den Lösch-Trigger mit
    delete from public.docs where parent = 'threads' and coalesce(data->>'cat', '') = cat;
  end if;
  get diagnostics n = row_count;
  return n;
end $$;

-- Löscht ein ganzes Gespräch nur im eigenen Postfach
create or replace function public.delete_dm_conv(peer text) returns integer
language plpgsql security invoker set search_path = public as $$
declare n int;
begin
  if auth.uid() is null then return 0; end if;
  delete from public.docs
   where parent = 'inbox/' || auth.uid()::text || '/m'
     and (data->>'from' = peer or data->>'to' = peer);
  get diagnostics n = row_count;
  return n;
end $$;

-- Entferntes Mitglied endgültig löschen (Profil, Rolle, Sperre, DMs, Einstellungen, Login-Konto)
create or replace function public.purge_member(target uuid) returns boolean
language plpgsql security definer set search_path = public as $$
declare t text := target::text;
begin
  if auth.uid() is null or not private.has_perm('purge_members') then
    raise exception 'Keine Berechtigung, Mitglieder endgültig zu löschen';
  end if;
  if target = auth.uid() or exists (select 1 from public.site_admins where uid = target) or not private.outranks(t) then
    raise exception 'Dieses Konto kann nicht gelöscht werden';
  end if;
  if not exists (select 1 from public.docs where path = 'banned/' || t) then
    raise exception 'Nur entfernte Mitglieder können endgültig gelöscht werden';
  end if;
  delete from public.docs
   where path in ('profiles/' || t, 'assign/' || t, 'banned/' || t)
      or path like ('data/users/' || t || '/%')
      or parent = ('inbox/' || t || '/m')
      or (parent like 'inbox/%/m' and data->>'from' = t);
  delete from auth.users where id = target;
  return true;
end $$;

revoke execute on function public.clear_chat(text) from public, anon;
revoke execute on function public.clear_forum(text) from public, anon;
revoke execute on function public.delete_dm_conv(text) from public, anon;
revoke execute on function public.purge_member(uuid) from public, anon;
grant execute on function public.clear_chat(text) to authenticated;
grant execute on function public.clear_forum(text) to authenticated;
grant execute on function public.delete_dm_conv(text) to authenticated;
grant execute on function public.purge_member(uuid) to authenticated;

-- ---------- Einladungslinks ----------
create or replace function public.redeem_invite(code text) returns text
language plpgsql security definer set search_path = public as $$
declare u text := auth.uid()::text; inv jsonb; ms numeric := floor(extract(epoch from now()) * 1000);
begin
  if u is null then raise exception 'Bitte zuerst anmelden'; end if;
  if exists (select 1 from public.docs where path = 'banned/' || u) then raise exception 'Du wurdest aus der Crew entfernt'; end if;
  if exists (select 1 from public.docs where path = 'assign/' || u) then return 'schon'; end if;
  select data into inv from public.docs where path = 'invites/' || code for update;
  if inv is null or coalesce((inv->>'revoked')::boolean, false) then raise exception 'Dieser Einladungslink ist ungültig'; end if;
  if (inv->>'until') is not null and (inv->>'until')::numeric < ms then raise exception 'Dieser Einladungslink ist abgelaufen'; end if;
  if (inv->>'max') is not null and (inv->>'max')::int > 0 and coalesce((inv->>'used')::int, 0) >= (inv->>'max')::int then
    raise exception 'Dieser Einladungslink wurde schon zu oft benutzt';
  end if;
  insert into public.docs (path, data) values ('assign/' || u, jsonb_build_object('role', inv->>'role', 'via', code));
  update public.docs set data = data || jsonb_build_object('used', coalesce((inv->>'used')::int, 0) + 1) where path = 'invites/' || code;
  return coalesce(inv->>'role', '');
end $$;
revoke execute on function public.redeem_invite(text) from public, anon;
grant execute on function public.redeem_invite(text) to authenticated;

-- ---------- Lesestand in Gruppen ----------
create or replace function public.group_seen(gid text, t numeric) returns void
language sql security invoker set search_path = public as $$
  update public.docs
     set data = jsonb_set(data, '{seen}', coalesce(data->'seen', '{}'::jsonb) || jsonb_build_object(auth.uid()::text, t))
   where path = 'groups/' || gid;
$$;
revoke execute on function public.group_seen(text, numeric) from public, anon;
grant execute on function public.group_seen(text, numeric) to authenticated;

-- ---------- Gruppe verlassen ----------
create or replace function public.leave_group(gid text) returns void
language plpgsql security definer set search_path = public as $$
declare u text := auth.uid()::text; m jsonb;
begin
  if u is null then return; end if;
  select data->'members' into m from public.docs where path = 'groups/' || gid for update;
  if m is null or not (m ? u) then return; end if;
  m := m - u;
  if jsonb_array_length(m) = 0 then
    delete from public.docs where path = 'groups/' || gid;
  else
    update public.docs set data = jsonb_set(data, '{members}', m) - ('seen') || jsonb_build_object('seen', coalesce(data->'seen', '{}'::jsonb) - u)
     where path = 'groups/' || gid;
  end if;
end $$;
revoke execute on function public.leave_group(text) from public, anon;
grant execute on function public.leave_group(text) to authenticated;

-- =====================================================================
--  Push-Meldungen (auch bei geschlossener App)
--  Benötigt die Erweiterungen pg_net und pg_cron sowie die Edge Function "push".
--  Die Schlüssel stehen in private.push_cfg (siehe README, nicht im Repository).
-- =====================================================================
create extension if not exists pg_net;
create extension if not exists pg_cron;

create table if not exists public.push_subs (
  id     text primary key,
  uid    uuid not null default auth.uid(),
  sub    jsonb not null,
  prefs  jsonb not null default '{}'::jsonb,
  t      timestamptz not null default now()
);
alter table public.push_subs enable row level security;
drop policy if exists push_subs_own on public.push_subs;
create policy push_subs_own on public.push_subs for all to authenticated
  using (uid = (select auth.uid())) with check (uid = (select auth.uid()) and private.is_member());
revoke all on public.push_subs from anon;
grant select, insert, update, delete on public.push_subs to authenticated;

create table if not exists public.push_sent (key text primary key, t timestamptz not null default now());
alter table public.push_sent enable row level security;
revoke all on public.push_sent from anon, authenticated;

grant select on public.docs, public.site_admins to service_role;
grant select, insert, update, delete on public.push_subs, public.push_sent to service_role;

create table if not exists private.push_cfg (k text primary key, v text not null);
revoke all on private.push_cfg from public, anon, authenticated;

-- Nur für die Edge Function (service_role)
create or replace function public.push_config() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_object_agg(k, v), '{}'::jsonb) from private.push_cfg
$$;
revoke execute on function public.push_config() from public, anon, authenticated;
grant execute on function public.push_config() to service_role;

create or replace function private.push_call(body jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare url text; sec text;
begin
  select v into url from private.push_cfg where k = 'url';
  select v into sec from private.push_cfg where k = 'secret';
  if url is null or sec is null then return; end if;
  perform net.http_post(url := url, body := body,
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-sh-secret', sec),
    timeout_milliseconds := 8000);
end $$;
revoke execute on function private.push_call(jsonb) from public, anon, authenticated;

create or replace function private.docs_push() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' and new.parent = 'chat' and jsonb_typeof(new.data->'men') = 'array' and jsonb_array_length(new.data->'men') > 0 then
    perform private.push_call(jsonb_build_object('type', 'chat', 'path', new.path, 'data', new.data));
  elsif tg_op = 'INSERT' and new.parent ~ '^inbox/[^/]+/m$' and split_part(new.path, '/', 2) <> coalesce(new.data->>'from', '') then
    perform private.push_call(jsonb_build_object('type', 'dm', 'path', new.path, 'data',
      case when coalesce((new.data->>'burn')::boolean, false) then new.data || '{"text":"🔥 Geheime Nachricht – öffne Squad Hub zum Lesen"}'::jsonb else new.data end));
  elsif tg_op = 'INSERT' and new.parent ~ '^groups/[^/]+/m$' then
    perform private.push_call(jsonb_build_object('type', 'group', 'path', new.path, 'data', new.data));
  elsif new.path = 'config/announce' and coalesce(new.data->>'text', '') <> ''
        and (tg_op = 'INSERT' or old.data->>'t' is distinct from new.data->>'t') then
    perform private.push_call(jsonb_build_object('type', 'ann', 'path', new.path, 'data', new.data));
  end if;
  return null;
exception when others then
  return null; -- Push darf das Speichern nie verhindern
end $$;
drop trigger if exists docs_push on public.docs;
create trigger docs_push after insert or update on public.docs for each row execute function private.docs_push();

-- Termin-Erinnerungen alle 5 Minuten prüfen
do $$
begin
  if exists (select 1 from cron.job where jobname = 'sh-reminders') then
    perform cron.unschedule('sh-reminders');
  end if;
  perform cron.schedule('sh-reminders', '*/5 * * * *', 'select private.push_call(''{"type":"reminders"}''::jsonb)');
end $$;

-- =====================================================================
--  Warteliste bei Terminen mit Teilnehmerlimit
--  Zusage "w:<Zeit>" = auf der Warteliste. Wird ein Platz frei, rückt der Erste nach.
-- =====================================================================
create or replace function private.wl_apply(m jsonb, o jsonb, lim int, ms numeric, out m2 jsonb, out promoted text[])
language plpgsql immutable as $$
declare y int; r record;
begin
  m2 := coalesce(m, '{}'::jsonb); promoted := '{}';
  if lim is null or lim <= 0 then return; end if;
  select count(*) into y from jsonb_each_text(m2) where value = 'yes';
  -- neue Zusagen über dem Limit kommen auf die Warteliste
  if y > lim then
    for r in select key from jsonb_each_text(m2) where value = 'yes' and coalesce(o->>key, '') <> 'yes' loop
      exit when y <= lim;
      m2 := m2 || jsonb_build_object(r.key, 'w:' || ms::bigint); y := y - 1;
    end loop;
  end if;
  -- freie Plätze mit der Warteliste auffüllen (älteste zuerst)
  for r in select key from jsonb_each_text(m2) where value like 'w:%' order by substr(value, 3)::numeric, key loop
    exit when y >= lim;
    m2 := m2 || jsonb_build_object(r.key, 'yes'); promoted := promoted || r.key; y := y + 1;
  end loop;
end $$;
alter function private.wl_apply(jsonb, jsonb, integer, numeric) set search_path = '';
revoke execute on function private.wl_apply(jsonb, jsonb, integer, numeric) from public;

create or replace function private.events_limit() returns trigger
language plpgsql security definer set search_path = public as $$
declare lim int; ms numeric := floor(extract(epoch from now()) * 1000); res record; k text; pr jsonb; p text;
begin
  if new.parent <> 'events' then return new; end if;
  lim := nullif(new.data->>'limit', '')::int;
  if lim is null or lim <= 0 then return new; end if;
  pr := coalesce(new.data->'pr', '{}'::jsonb);
  if coalesce(new.data->>'repeat', '') <> '' then
    for k in select jsonb_object_keys(coalesce(new.data->'rs', '{}'::jsonb)) loop
      select * into res from private.wl_apply(new.data->'rs'->k, case when tg_op = 'UPDATE' then old.data->'rs'->k end, lim, ms);
      new.data := jsonb_set(new.data, array['rs', k], res.m2);
      foreach p in array res.promoted loop pr := pr || jsonb_build_object(p, jsonb_build_object('t', ms, 'occ', k)); end loop;
    end loop;
  else
    select * into res from private.wl_apply(new.data->'rsvp', case when tg_op = 'UPDATE' then old.data->'rsvp' end, lim, ms);
    new.data := jsonb_set(new.data, '{rsvp}', res.m2);
    foreach p in array res.promoted loop pr := pr || jsonb_build_object(p, jsonb_build_object('t', ms, 'occ', '')); end loop;
  end if;
  if pr <> '{}'::jsonb then new.data := jsonb_set(new.data, '{pr}', pr); end if;
  return new;
end $$;
create or replace trigger docs_bv_limit before insert or update on public.docs for each row execute function private.events_limit();

-- =====================================================================
--  Geplante Nachrichten, Geburtstage, automatische Rollen (laufen per Zeitplan)
-- =====================================================================
create or replace function private.member_id(u text) returns boolean
language sql stable security definer set search_path = public as $$
  select (exists (select 1 from public.site_admins where uid::text = u)
          or exists (select 1 from public.docs where path = 'assign/' || u))
     and not exists (select 1 from public.docs where path = 'banned/' || u)
$$;

create or replace function private.run_scheduled() returns integer
language plpgsql security definer set search_path = public as $$
declare r record; ms numeric := floor(extract(epoch from now()) * 1000); a jsonb; h jsonb; n int := 0;
begin
  for r in select path, id, data from public.docs where parent = 'scheduled'
            and coalesce((data->>'at')::numeric, 0) <= ms order by (data->>'at')::numeric limit 50 loop
    delete from public.docs where path = r.path;
    if not private.member_id(r.data->>'by') then continue; end if;
    if exists (select 1 from public.docs where path = 'timeouts/' || (r.data->>'by')
               and coalesce((data->>'until')::numeric, 0) > ms) then continue; end if;
    if r.data->>'kind' = 'ann' then
      select data into a from public.docs where path = 'config/announce';
      h := jsonb_build_array(jsonb_build_object('text', r.data->>'text', 'by', r.data->>'by', 't', ms))
           || coalesce(a->'hist', case when coalesce(a->>'text', '') <> '' then jsonb_build_array(jsonb_build_object('text', a->>'text', 'by', a->>'by', 't', a->'t')) else '[]'::jsonb end);
      select coalesce(jsonb_agg(x), '[]'::jsonb) into h from (select x from jsonb_array_elements(h) with ordinality t(x, i) order by i limit 30) z;
      insert into public.docs (path, data) values ('config/announce', jsonb_build_object('text', r.data->>'text', 'by', r.data->>'by', 't', ms, 'hist', h))
        on conflict (path) do update set data = excluded.data;
    elsif r.data->>'kind' = 'dm' then
      if not private.member_id(r.data->>'to') then continue; end if;
      insert into public.docs (path, data) values ('inbox/' || (r.data->>'to') || '/m/' || r.id,
        jsonb_build_object('from', r.data->>'by', 'to', r.data->>'to', 'text', r.data->>'text', 't', ms, 'sched', true)) on conflict (path) do nothing;
      insert into public.docs (path, data) values ('inbox/' || (r.data->>'by') || '/m/' || r.id,
        jsonb_build_object('from', r.data->>'by', 'to', r.data->>'to', 'text', r.data->>'text', 't', ms, 'sched', true, 'seen', true)) on conflict (path) do nothing;
    elsif r.data->>'kind' = 'group' then
      if not exists (select 1 from public.docs where path = 'groups/' || (r.data->>'gid') and data->'members' ? (r.data->>'by')) then continue; end if;
      insert into public.docs (path, data) values ('groups/' || (r.data->>'gid') || '/m/' || r.id,
        jsonb_build_object('from', r.data->>'by', 'text', r.data->>'text', 't', ms, 'sched', true)) on conflict (path) do nothing;
      update public.docs set data = data || jsonb_build_object('last', ms, 'lastBy', r.data->>'by', 'lastText', left(r.data->>'text', 80),
                                                     'seen', coalesce(data->'seen', '{}'::jsonb) || jsonb_build_object(r.data->>'by', ms))
       where path = 'groups/' || (r.data->>'gid');
    else
      if private.ch_archived(r.data->>'ch') then continue; end if;
      insert into public.docs (path, data) values ('chat/' || r.id,
        jsonb_build_object('text', r.data->>'text', 'by', r.data->>'by', 't', ms, 'ch', coalesce(r.data->>'ch', 'allgemein'),
                           'men', coalesce(r.data->'men', '[]'::jsonb), 'sched', true))
        on conflict (path) do nothing;
    end if;
    n := n + 1;
  end loop;
  return n;
end $$;

create or replace function private.birthday_run() returns integer
language plpgsql security definer set search_path = public as $$
declare loc timestamp := now() at time zone 'Europe/Berlin'; today text := to_char(loc, 'MM-DD'); p record; ch text; n int := 0;
begin
  if extract(hour from loc) < 8 then return 0; end if;
  select e->>'id' into ch from jsonb_array_elements(coalesce(private.sh_doc('config/channels')->'list', '[]'::jsonb)) e
   where coalesce(jsonb_array_length(e->'roles'), 0) = 0 and coalesce(jsonb_array_length(e->'users'), 0) = 0 and not coalesce((e->>'archived')::boolean, false) limit 1;
  for p in select id, data from public.docs where parent = 'profiles' and data->>'bday' = today loop
    if not private.member_id(p.id) then continue; end if;
    begin
      insert into public.push_sent (key) values ('bday:' || to_char(loc, 'YYYY-MM-DD') || ':' || p.id);
    exception when unique_violation then continue;
    end;
    insert into public.docs (path, data) values ('chat/bday-' || to_char(loc, 'YYYYMMDD') || '-' || left(p.id, 8),
      jsonb_build_object('sys', 'bday', 'text', '', 'by', p.id, 't', floor(extract(epoch from now()) * 1000), 'ch', coalesce(ch, 'allgemein')))
      on conflict (path) do nothing;
    perform private.push_call(jsonb_build_object('type', 'bday', 'uid', p.id));
    n := n + 1;
  end loop;
  -- Mitglieds-Jubiläum (jedes volle Jahr seit Beitritt)
  for p in select id, created_at from public.docs where parent = 'assign'
            and to_char(created_at at time zone 'Europe/Berlin', 'MM-DD') = today
            and (created_at at time zone 'Europe/Berlin')::date < loc::date loop
    if not private.member_id(p.id) then continue; end if;
    begin
      insert into public.push_sent (key) values ('anniv:' || to_char(loc, 'YYYY-MM-DD') || ':' || p.id);
    exception when unique_violation then continue;
    end;
    insert into public.docs (path, data) values ('chat/anniv-' || to_char(loc, 'YYYYMMDD') || '-' || left(p.id, 8),
      jsonb_build_object('sys', 'anniv', 'text', '', 'by', p.id, 'years', extract(year from age(loc::date, (p.created_at at time zone 'Europe/Berlin')::date))::int,
                         't', floor(extract(epoch from now()) * 1000), 'ch', coalesce(ch, 'allgemein')))
      on conflict (path) do nothing;
    n := n + 1;
  end loop;
  return n;
end $$;

create or replace function private.autoroles_run() returns integer
language plpgsql security definer set search_path = public as $$
declare r jsonb; a record; ok boolean; c int; n int := 0; ms numeric := floor(extract(epoch from now()) * 1000); rn text;
begin
  for r in select e from jsonb_array_elements(coalesce(private.sh_doc('config/autoroles')->'rules', '[]'::jsonb)) e loop
    if coalesce(r->>'from', '') = '' or coalesce(r->>'to', '') = '' or r->>'from' = r->>'to' then continue; end if;
    select e->>'name' into rn from jsonb_array_elements(coalesce(private.sh_doc('config/roles')->'roles', '[]'::jsonb)) e where e->>'id' = r->>'to';
    if rn is null then continue; end if;
    for a in select id, data, created_at from public.docs where parent = 'assign' and data->>'role' = r->>'from' loop
      if exists (select 1 from public.docs where path = 'banned/' || a.id) then continue; end if;
      ok := true;
      if coalesce((r->>'days')::int, 0) > 0 and a.created_at > now() - make_interval(days => (r->>'days')::int) then ok := false; end if;
      if ok and coalesce((r->>'msgs')::int, 0) > 0 then
        select count(*) into c from public.docs where parent = 'chat' and data->>'by' = a.id and data->>'sys' is null;
        if c < (r->>'msgs')::int then ok := false; end if;
      end if;
      if ok and coalesce((r->>'events')::int, 0) > 0 then
        select count(*) into c from public.docs e,
          lateral (select 1 from jsonb_each_text(coalesce(e.data->'rsvp', '{}'::jsonb)) v where v.key = a.id and v.value = 'yes' and coalesce(e.data->>'repeat', '') = ''
                   union all
                   select 1 from jsonb_each(coalesce(e.data->'rs', '{}'::jsonb)) rr, jsonb_each_text(rr.value) v where v.key = a.id and v.value = 'yes') x
         where e.parent = 'events';
        if c < (r->>'events')::int then ok := false; end if;
      end if;
      if ok then
        update public.docs set data = data || jsonb_build_object('role', r->>'to', 'auto', ms) where path = 'assign/' || a.id;
        insert into public.docs (path, data) values ('log/auto-' || md5(a.id || ms::text),
          jsonb_build_object('t', ms, 'by', a.id, 'act', 'hat automatisch eine neue Rolle bekommen:', 'target', '', 'detail', rn));
        n := n + 1;
      end if;
    end loop;
  end loop;
  return n;
end $$;
revoke execute on function private.run_scheduled() from public, anon, authenticated;

-- Speicher aufräumen: Dateien, die nirgends mehr verwendet werden (älter als 24 Std.)
create or replace function public.unused_uploads(lim int default 500) returns setof text
language sql stable security definer set search_path = public, storage as $$
  select o.name from storage.objects o
   where o.bucket_id = 'uploads' and o.created_at < now() - interval '24 hours'
     and not exists (select 1 from public.docs d where strpos(d.data::text, o.name) > 0)
   limit lim
$$;
revoke execute on function public.unused_uploads(int) from public, anon, authenticated;
grant execute on function public.unused_uploads(int) to service_role;
revoke execute on function private.birthday_run() from public, anon, authenticated;
revoke execute on function private.autoroles_run() from public, anon, authenticated;


-- =====================================================================
--  Level-Aufstieg: Meldung im Chat, wenn jemand ein neues Level erreicht (config/levelup: on, ch)
-- =====================================================================
create index if not exists docs_by_idx on public.docs ((data->>'by'));
create table if not exists private.levels (uid text primary key, lvl int not null);
revoke all on private.levels from public, anon, authenticated;
create or replace function private.xp_of(t text) returns int
language sql stable security definer set search_path = public as $$
  select coalesce(sum(case when parent = 'chat' then 1 when parent = 'threads' then 5 when parent = 'events' then 5
                           when parent in ('lfg', 'findtime', 'gallery') then 3 else 2 end), 0)::int
    from public.docs
   where data->>'by' = t and data->>'sys' is null
     and (parent in ('chat', 'threads', 'events', 'lfg', 'findtime', 'gallery') or parent like 'threads/%/replies')
$$;
create or replace function private.levelup_after_insert() returns trigger
language plpgsql security definer set search_path = public as $$
declare t text := new.data->>'by'; l int; old_l int; cfg jsonb; ch text;
begin
  if not (new.parent in ('chat', 'threads', 'events', 'lfg', 'findtime', 'gallery') or new.parent like 'threads/%/replies') then return null; end if;
  l := floor(sqrt(private.xp_of(t) / 50.0))::int + 1;
  select lvl into old_l from private.levels where uid = t;
  if old_l is null then insert into private.levels values (t, l) on conflict (uid) do nothing; return null; end if;
  if l <= old_l then return null; end if;
  update private.levels set lvl = l where uid = t;
  cfg := coalesce(private.sh_doc('config/levelup'), '{}'::jsonb);
  if not coalesce((cfg->>'on')::boolean, true) or not private.member_id(t) then return null; end if;
  ch := nullif(cfg->>'ch', '');
  if ch is null then
    select e->>'id' into ch from jsonb_array_elements(coalesce(private.sh_doc('config/channels')->'list', '[]'::jsonb)) e
     where coalesce(jsonb_array_length(e->'roles'), 0) = 0 and coalesce(jsonb_array_length(e->'users'), 0) = 0
       and not coalesce((e->>'archived')::boolean, false) limit 1;
  end if;
  insert into public.docs (path, data) values ('chat/lvl-' || left(t, 8) || '-' || l,
    jsonb_build_object('sys', 'levelup', 'text', '', 'by', t, 'lvl', l, 't', floor(extract(epoch from now()) * 1000), 'ch', coalesce(ch, 'allgemein')))
  on conflict (path) do nothing;
  return null;
exception when others then
  return null; -- darf das Speichern nie verhindern
end $$;
drop trigger if exists docs_levelup on public.docs;
create trigger docs_levelup after insert on public.docs
  for each row when (new.data ? 'by' and not (new.data ? 'sys')) execute function private.levelup_after_insert();
-- Startwerte, damit beim Einführen keine Flut an Meldungen entsteht
insert into private.levels (uid, lvl)
select uid, floor(sqrt(private.xp_of(uid) / 50.0))::int + 1
  from (select distinct data->>'by' uid from public.docs where data->>'by' is not null) u
on conflict (uid) do nothing;

-- =====================================================================
--  Automatische Sicherung: jede Nacht, die letzten 7 bleiben (ohne DMs, Gruppen, Einstellungen, Einladungen)
-- =====================================================================
create table if not exists private.backups (
  id bigserial primary key,
  created_at timestamptz not null default now(),
  n int not null,
  data jsonb not null
);
revoke all on private.backups from public, anon, authenticated;
create or replace function private.backup_run() returns int
language plpgsql security definer set search_path = public as $$
declare cnt int;
begin
  insert into private.backups (n, data)
  select count(*), jsonb_build_object('app', 'Squad Hub', 'exportiert', now(), 'automatisch', true,
           'hinweis', 'Direktnachrichten, Gruppen, persönliche Einstellungen und Einladungslinks sind nicht enthalten.',
           'anzahl', count(*), 'admins', (select coalesce(jsonb_agg(uid), '[]'::jsonb) from public.site_admins),
           'docs', coalesce(jsonb_agg(jsonb_build_object('path', path, 'data', data, 'created_at', created_at, 'updated_at', updated_at) order by path), '[]'::jsonb))
    from public.docs where path !~ '^(inbox|data|groups|invites)/'
  returning n into cnt;
  delete from private.backups where id not in (select id from private.backups order by created_at desc limit 7);
  return cnt;
end $$;
revoke execute on function private.backup_run() from public, anon, authenticated;
create or replace function public.list_backups() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is null or not private.has_perm('backup') then raise exception 'Keine Berechtigung'; end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('id', id, 't', created_at, 'n', n, 'size', pg_column_size(data)) order by created_at desc), '[]'::jsonb)
            from private.backups);
end $$;
create or replace function public.get_backup(bid bigint) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is null or not private.has_perm('backup') then raise exception 'Keine Berechtigung'; end if;
  return (select data from private.backups where id = bid);
end $$;
revoke execute on function public.list_backups(), public.get_backup(bigint) from public, anon;
grant execute on function public.list_backups(), public.get_backup(bigint) to authenticated;

-- =====================================================================
--  Zeitpläne (pg_cron): geplante Nachrichten, Geburtstage, automatische Rollen
-- =====================================================================
do $$
declare j text;
begin
  foreach j in array array['sh-scheduled', 'sh-birthdays', 'sh-autoroles', 'sh-cleanup', 'sh-backup', 'sh-releases', 'sh-tidy'] loop
    if exists (select 1 from cron.job where jobname = j) then perform cron.unschedule(j); end if;
  end loop;
  perform cron.schedule('sh-scheduled', '* * * * *', 'select private.run_scheduled()');
  perform cron.schedule('sh-birthdays', '7 * * * *', 'select private.birthday_run()');
  perform cron.schedule('sh-autoroles', '17 3 * * *', 'select private.autoroles_run()');
  perform cron.schedule('sh-cleanup', '43 3 * * *', 'select private.push_call(''{"type":"cleanup"}''::jsonb)');
  perform cron.schedule('sh-backup', '23 2 * * *', 'select private.backup_run()');
  perform cron.schedule('sh-releases', '11 * * * *', 'select private.release_run()');
  perform cron.schedule('sh-tidy', '37 4 * * *', 'select private.tidy_run()');
end $$;

-- =====================================================================
--  Verwarnungen: ab X aktiven Verwarnungen automatisch Timeout
-- =====================================================================
create or replace function private.warn_after_insert() returns trigger
language plpgsql security definer set search_path = public as $$
declare cfgw jsonb; lim int; dur numeric; days int; cnt int; ms numeric := floor(extract(epoch from now()) * 1000); tgt text;
begin
  if new.parent <> 'warns' then return null; end if;
  tgt := new.data->>'target';
  cfgw := coalesce(private.sh_doc('config/warncfg'), '{}'::jsonb);
  lim := coalesce((cfgw->>'limit')::int, 3);
  dur := coalesce((cfgw->>'dur')::numeric, 86400000);
  days := coalesce((cfgw->>'days')::int, 90);
  if lim <= 0 or tgt is null then return null; end if;
  select count(*) into cnt from public.docs
   where parent = 'warns' and data->>'target' = tgt
     and (days <= 0 or coalesce((data->>'t')::numeric, 0) > ms - days::numeric * 86400000);
  if cnt >= lim and cnt % lim = 0 then
    insert into public.docs (path, data) values ('timeouts/' || tgt,
      jsonb_build_object('until', ms + dur, 'by', new.data->>'by', 'why', 'Automatisch nach ' || cnt || ' Verwarnungen', 't', ms, 'auto', true))
    on conflict (path) do update set data = excluded.data;
  end if;
  return null;
end $$;
create or replace trigger docs_warn_ai after insert on public.docs for each row execute function private.warn_after_insert();

-- =====================================================================
--  Kalender-Abo: persönlicher, geheimer Link
-- =====================================================================
create table if not exists public.cal_tokens (token text primary key, uid uuid not null unique, t timestamptz not null default now());
alter table public.cal_tokens enable row level security;
revoke all on public.cal_tokens from anon, authenticated;
grant select on public.cal_tokens to service_role;

create or replace function public.cal_token(renew boolean default false) returns text
language plpgsql security definer set search_path = public as $$
declare tok text;
begin
  if auth.uid() is null or not private.is_member() or not private.has_perm('events_view') then
    raise exception 'Keine Berechtigung für den Kalender';
  end if;
  if renew then delete from public.cal_tokens where uid = auth.uid(); end if;
  select token into tok from public.cal_tokens where uid = auth.uid();
  if tok is null then
    tok := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
    insert into public.cal_tokens (token, uid) values (tok, auth.uid());
  end if;
  return tok;
end $$;
revoke execute on function public.cal_token(boolean) from public, anon;
grant execute on function public.cal_token(boolean) to authenticated;

-- =====================================================================
--  Eigenes Konto löschen + Entscheidung über die Beiträge in der Verwaltung
-- =====================================================================
create or replace function public.delete_my_account(confirm_tag text) returns boolean
language plpgsql security definer set search_path = public as $$
-- Löscht das Konto samt aller Inhalte und Spuren (Beiträge, DMs, Reaktionen, Stimmen, Zusagen).
-- Übrig bleibt nur ein Hinweis für die Verwaltung (Gamertag + Anzahl gelöschter Beiträge).
declare u uuid := auth.uid(); t text := auth.uid()::text; tag text; nc int; nt int; nr int; n int;
begin
  if u is null then raise exception 'Nicht angemeldet'; end if;
  if exists (select 1 from public.site_admins where uid = u) then
    raise exception 'Das Konto des Owners kann nicht gelöscht werden';
  end if;
  tag := coalesce((select data->>'tag' from public.docs where path = 'profiles/' || t), '');
  if tag = '' or lower(trim(coalesce(confirm_tag, ''))) <> lower(tag) then
    raise exception 'Der eingegebene Gamertag stimmt nicht';
  end if;
  select count(*) into nc from public.docs where parent = 'chat' and data->>'by' = t and data->>'sys' is null;
  select count(*) into nt from public.docs where parent = 'threads' and data->>'by' = t;
  select count(*) into nr from public.docs where parent like 'threads/%/replies' and data->>'by' = t;
  perform set_config('sh.sys', '1', true);
  -- eigene Themen samt Antworten darin
  delete from public.docs d using public.docs th
   where th.parent = 'threads' and th.data->>'by' = t and d.parent like 'threads/' || th.id || '/%';
  with x as (
    delete from public.docs
     where path in ('profiles/' || t, 'assign/' || t, 'seen/' || t, 'timeouts/' || t, 'daily/' || t)
        or path like ('data/users/' || t || '/%')
        or parent like ('inbox/' || t || '/%')
        or (parent like 'inbox/%/m' and data->>'from' = t)
        or (parent like 'groups/%/m' and data->>'by' = t)
        or (parent in ('chat', 'threads', 'lfg', 'findtime', 'events', 'scheduled', 'reports', 'gallery', 'wiki', 'releases', 'sessions', 'wall', 'wish', 'clips', 'todos', 'countdowns') and data->>'by' = t)
        or (parent = 'wall' and data->>'to' = t)
        or (parent like 'threads/%/replies' and data->>'by' = t)
        or (parent in ('warns', 'modnotes') and data->>'target' = t)
     returning 1)
  select count(*) into n from x;
  -- Reaktionen, Stimmen, Zusagen und Teilnahmen entfernen
  update public.docs set data = jsonb_set(data, '{re}', (select coalesce(jsonb_object_agg(k, v2), '{}'::jsonb) from (
      select e.key k, (select coalesce(jsonb_agg(x), '[]'::jsonb) from jsonb_array_elements(e.value) x where x <> to_jsonb(t)) v2
        from jsonb_each(data->'re') e where jsonb_typeof(e.value) = 'array') q where jsonb_array_length(v2) > 0))
   where jsonb_typeof(data->'re') = 'object' and (data->'re')::text like '%' || t || '%';
  update public.docs set data = data #- array['votes', t] where jsonb_typeof(data->'votes') = 'object' and data->'votes' ? t;
  update public.docs set data = data #- array['r', t] where parent = 'clips' and jsonb_typeof(data->'r') = 'object' and data->'r' ? t;
  update public.docs set data = jsonb_set(data, '{users}', coalesce((select jsonb_agg(x) from jsonb_array_elements(data->'users') x where x <> to_jsonb(t)), '[]'::jsonb))
   where parent = 'wish' and jsonb_typeof(data->'users') = 'array' and data->'users' ? t;
  update public.docs set data = data #- array['rsvp', t] where jsonb_typeof(data->'rsvp') = 'object' and data->'rsvp' ? t;
  update public.docs set data = jsonb_set(data, '{rs}', (select coalesce(jsonb_object_agg(e.key, case when jsonb_typeof(e.value) = 'object' then e.value - t else e.value end), '{}'::jsonb) from jsonb_each(data->'rs') e))
   where parent = 'events' and jsonb_typeof(data->'rs') = 'object' and (data->'rs')::text like '%' || t || '%';
  update public.docs set data = jsonb_set(data, '{joined}', coalesce((select jsonb_agg(x) from jsonb_array_elements(data->'joined') x where x <> to_jsonb(t)), '[]'::jsonb))
   where jsonb_typeof(data->'joined') = 'array' and data->'joined' ? t;
  update public.docs set data = jsonb_set(data, '{members}', coalesce((select jsonb_agg(x) from jsonb_array_elements_text(data->'members') x where x <> t), '[]'::jsonb))
   where parent = 'groups' and coalesce(data->'members' ? t, false);
  delete from public.docs where parent = 'groups' and jsonb_typeof(data->'members') = 'array' and jsonb_array_length(data->'members') = 0;
  -- Hinweis für die Verwaltung (Bilder/Sprachnachrichten löscht die nächtliche Aufräumrunde, weil sie nun zu keinem Beitrag mehr gehören)
  insert into public.docs (path, data) values ('deleted/' || t,
    jsonb_build_object('tag', tag, 't', floor(extract(epoch from now()) * 1000), 'chat', nc, 'threads', nt, 'replies', nr,
                       'status', 'purged', 'self', true, 'removed', nc + nt + nr))
  on conflict (path) do update set data = excluded.data;
  insert into public.docs (path, data) values ('log/del-' || t,
    jsonb_build_object('t', floor(extract(epoch from now()) * 1000), 'by', t, 'act', 'hat das eigene Konto mit allen Daten gelöscht', 'target', '', 'detail', tag))
  on conflict (path) do nothing;
  delete from public.push_subs where uid = u;
  delete from public.cal_tokens where uid = u;
  delete from private.levels where uid = t;
  delete from auth.users where id = u;
  return true;
end $$;

create or replace function public.resolve_deleted(target text, purge boolean) returns integer
language plpgsql security definer set search_path = public as $$
declare n int := 0; d jsonb;
begin
  if auth.uid() is null or not private.has_perm('deleted_manage') then
    raise exception 'Keine Berechtigung';
  end if;
  d := private.sh_doc('deleted/' || target);
  if d is null then raise exception 'Eintrag nicht gefunden'; end if;
  if purge then
    with x as (delete from public.docs where (parent = 'chat' and data->>'by' = target)
                 or (parent like 'threads/%/replies' and data->>'by' = target)
                 or (parent = 'threads' and data->>'by' = target) returning 1)
    select count(*) into n from x;
  end if;
  update public.docs set data = data || jsonb_build_object('status', case when purge then 'purged' else 'kept' end,
      'doneBy', auth.uid()::text, 'doneT', floor(extract(epoch from now()) * 1000), 'removed', n)
   where path = 'deleted/' || target;
  insert into public.docs (path, data) values ('log/' || replace(gen_random_uuid()::text, '-', ''),
    jsonb_build_object('t', floor(extract(epoch from now()) * 1000), 'by', auth.uid()::text,
      'act', case when purge then 'hat die Beiträge gelöscht von' else 'hat die Beiträge behalten von' end, 'target', target, 'detail', d->>'tag'));
  return n;
end $$;

revoke execute on function public.delete_my_account(text) from public, anon;
revoke execute on function public.resolve_deleted(text, boolean) from public, anon;
grant execute on function public.delete_my_account(text) to authenticated;
grant execute on function public.resolve_deleted(text, boolean) to authenticated;


-- =====================================================================
--  Automod-Treffer (automatische Verwarnung) und Abzeichen-Statistik
-- =====================================================================
create or replace function public.automod_hit(word text) returns boolean
language plpgsql security definer set search_path = public as $$
declare t text := auth.uid()::text; c jsonb; ms numeric := floor(extract(epoch from now()) * 1000);
begin
  if t is null or not private.is_member() or private.is_admin() or private.has_perm('moderate') then return false; end if;
  c := coalesce(private.sh_doc('config/automod'), '{}'::jsonb);
  if not coalesce((c->>'autoWarn')::boolean, false) then return false; end if;
  if not exists (select 1 from jsonb_array_elements_text(case when jsonb_typeof(c->'words') = 'array' then c->'words' else '[]'::jsonb end) w
                 where length(trim(w)) > 0 and position(lower(trim(w)) in lower(coalesce(word, ''))) > 0) then return false; end if;
  if exists (select 1 from public.docs where parent = 'warns' and data->>'target' = t and data->>'by' = 'automod'
             and coalesce((data->>'t')::numeric, 0) > ms - 600000) then return false; end if;
  insert into public.docs (path, data) values ('warns/' || replace(gen_random_uuid()::text, '-', ''),
    jsonb_build_object('target', t, 'by', 'automod', 'why', 'Automod: gesperrtes Wort verwendet', 't', ms));
  return true;
end $$;

create or replace function public.badge_stats(target text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare r jsonb; pr jsonb; since timestamptz; rank int;
begin
  if auth.uid() is null or not private.is_member() then raise exception 'Keine Berechtigung'; end if;
  if target <> auth.uid()::text and not private.has_perm('members_view') then raise exception 'Keine Berechtigung'; end if;
  pr := private.sh_doc('profiles/' || target);
  select least(coalesce((select created_at from public.docs where path = 'assign/' || target), now()),
               coalesce((select created_at from public.docs where path = 'profiles/' || target), now())) into since;
  select count(*) + 1 into rank from public.docs where parent = 'profiles'
     and created_at < coalesce((select created_at from public.docs where path = 'profiles/' || target), now());
  select jsonb_build_object(
    'msgs',   count(*) filter (where data->>'sys' is null),
    'voice',  count(*) filter (where data->>'audio' is not null),
    'night',  count(*) filter (where data->>'sys' is null and extract(hour from to_timestamp((data->>'t')::numeric / 1000) at time zone 'Europe/Berlin') < 5),
    'early',  count(*) filter (where data->>'sys' is null and extract(hour from to_timestamp((data->>'t')::numeric / 1000) at time zone 'Europe/Berlin') between 5 and 7),
    'polls',  count(*) filter (where data->'poll' is not null),
    'react',  coalesce(sum((select coalesce(sum(jsonb_array_length(v.value)), 0) from jsonb_each(case when jsonb_typeof(data->'re') = 'object' then data->'re' else '{}'::jsonb end) v where jsonb_typeof(v.value) = 'array')), 0)
  ) into r from public.docs where parent = 'chat' and data->>'by' = target and (data->>'t') ~ '^[0-9.]+$';
  r := r || jsonb_build_object(
    'threads', (select count(*) from public.docs where parent = 'threads' and data->>'by' = target),
    'tpolls',  (select count(*) from public.docs where parent = 'threads' and data->>'by' = target and data->'poll' is not null),
    'replies', (select count(*) from public.docs where parent like 'threads/%/replies' and data->>'by' = target),
    'events',  (select count(*) from public.docs where parent = 'events' and data->'rsvp'->>target = 'yes')
             + (select count(*) from public.docs e, jsonb_each(case when jsonb_typeof(e.data->'rs') = 'object' then e.data->'rs' else '{}'::jsonb end) o
                where e.parent = 'events' and o.value->>target = 'yes'),
    'lfg',     (select count(*) from public.docs where parent = 'lfg' and coalesce(data->'joined' ? target, false)),
    'org',     (select count(*) from public.docs where parent in ('events', 'findtime') and data->>'by' = target),
    'days',    floor(extract(epoch from now() - since) / 86400),
    'rank',    rank,
    'gallery',  (select count(*) from public.docs where parent = 'gallery' and data->>'by' = target),
    'sessions', (select count(*) from public.docs where parent = 'sessions' and (data->>'by' = target or coalesce(data->'with' ? target, false))),
    'wiki',     (select count(*) from public.docs where parent = 'wiki' and (data->>'by' = target or data->>'editedBy' = target)),
    'complete', pr is not null and coalesce(pr->>'avatar', '') <> '' and coalesce(pr->>'bio', '') <> ''
                and jsonb_typeof(pr->'lib') = 'array' and jsonb_array_length(pr->'lib') > 0
                and jsonb_typeof(pr->'plats') = 'array' and jsonb_array_length(pr->'plats') > 0);
  return r;
end $$;

revoke execute on function public.automod_hit(text) from public, anon;
revoke execute on function public.badge_stats(text) from public, anon;
grant execute on function public.automod_hit(text) to authenticated;
grant execute on function public.badge_stats(text) to authenticated;

-- ---------- Enten-Bot im Chat: der Zufall kommt vom Server ----------
create or replace function public.bot_cmd(ch text, cmd text, arg text default null) returns text
language plpgsql security definer set search_path = public as $$
declare u text := auth.uid()::text; res text; sides int; pick text; nid text := replace(gen_random_uuid()::text, '-', '');
begin
  if u is null or not private.has_perm('bot') or not private.has_perm('chat_write') or not private.ch_visible(ch)
     or private.timed_out() or private.ch_archived(ch) or not private.slow_ok(ch) then raise exception 'Keine Berechtigung'; end if;
  if cmd = 'dice' then
    sides := least(greatest(coalesce(nullif(regexp_replace(coalesce(arg, ''), '\D', '', 'g'), '')::int, 6), 2), 1000);
    res := (1 + floor(random() * sides))::int::text || '/' || sides;
  elsif cmd = 'coin' then
    res := case when random() < 0.5 then 'Kopf' else 'Zahl' end;
  elsif cmd = 'who' then
    select a.id into pick from public.docs a where a.parent = 'assign' and private.member_id(a.id) order by random() limit 1;
    res := coalesce(pick, u);
  else raise exception 'Unbekannter Befehl';
  end if;
  insert into public.docs (path, data) values ('chat/' || nid,
    jsonb_build_object('sys', 'bot', 'text', '', 'by', u, 'cmd', cmd, 'res', res, 'ch', ch, 't', floor(extract(epoch from now()) * 1000)));
  return res;
end $$;
revoke execute on function public.bot_cmd(text, text, text) from public, anon;
grant execute on function public.bot_cmd(text, text, text) to authenticated;

-- ---------- Mini-Spiele im Chat (Tic-Tac-Toe, Schere-Stein-Papier, Quiz) ----------
create table if not exists public.game_secret (path text primary key, data jsonb not null default '{}'::jsonb, t timestamptz not null default now());
alter table public.game_secret enable row level security;
revoke all on public.game_secret from anon, authenticated;

create or replace function private.quiz_bank() returns jsonb
language sql immutable set search_path = public as $$
  select '[
    {"q":"In welchem Jahr erschien Minecraft offiziell in Version 1.0?","o":["2011","2009","2013","2010"]},
    {"q":"Wie heißt der Klempner-Held von Nintendo?","o":["Mario","Luigi","Wario","Link"]},
    {"q":"Welches Studio entwickelt die GTA-Reihe?","o":["Rockstar Games","Ubisoft","EA","Bethesda"]},
    {"q":"In welcher Stadt spielt GTA V hauptsächlich?","o":["Los Santos","Liberty City","Vice City","San Fierro"]},
    {"q":"Wie viele Spieler hat ein Team in Valorant?","o":["5","4","6","3"]},
    {"q":"Woraus baut man in Minecraft ein Nether-Portal?","o":["Obsidian","Bruchstein","Diamant","Glowstone"]},
    {"q":"Welche Farbe hat Pac-Man?","o":["Gelb","Rot","Blau","Grün"]},
    {"q":"Wie heißt der Held in The Legend of Zelda?","o":["Link","Zelda","Ganon","Epona"]},
    {"q":"In welchem Spiel heißt der Sieg „Victory Royale“?","o":["Fortnite","PUBG","Apex Legends","Warzone"]},
    {"q":"Welche Konsole hat Sony im Jahr 2020 veröffentlicht?","o":["PlayStation 5","PlayStation 4 Pro","PS Vita","PSP"]},
    {"q":"Wie heißt der blaue Igel von SEGA?","o":["Sonic","Shadow","Knuckles","Tails"]},
    {"q":"Wofür steht „LS“ bei Spielen wie LS 25?","o":["Landwirtschafts-Simulator","Lager-Simulator","Lauf-Spiel","Liga-Spiel"]},
    {"q":"Wie heißt die Hauptfigur in Red Dead Redemption 2?","o":["Arthur Morgan","John Marston","Dutch van der Linde","Micah Bell"]},
    {"q":"Welche Firma stellt die Xbox her?","o":["Microsoft","Sony","Nintendo","SEGA"]},
    {"q":"Welches grüne Minecraft-Monster explodiert?","o":["Creeper","Zombie","Enderman","Slime"]},
    {"q":"Welches Studio hat Minecraft entwickelt?","o":["Mojang","Re-Logic","Roblox Corporation","Epic Games"]},
    {"q":"Welche Spielereihe hat den „Master Chief“ als Helden?","o":["Halo","Gears of War","Destiny","Doom"]},
    {"q":"Wie heißt Marios grüner Dino-Freund?","o":["Yoshi","Bowser","Toad","Birdo"]},
    {"q":"Welcher Taktik-Shooter stammt von Riot Games?","o":["Valorant","Overwatch","Counter-Strike 2","Rainbow Six Siege"]},
    {"q":"Welches Pokémon ist das bekannteste Elektro-Pokémon?","o":["Pikachu","Glumanda","Bisasam","Schiggy"]},
    {"q":"In welchem Jahr erschien die erste PlayStation in Japan?","o":["1994","1990","1998","2000"]},
    {"q":"Welche Farbe hat der Geist Blinky in Pac-Man?","o":["Rot","Pink","Blau","Orange"]},
    {"q":"Welches Battle Royale stammt von Respawn Entertainment?","o":["Apex Legends","Warzone","PUBG","Fortnite"]},
    {"q":"Was sammelt Sonic in seinen Spielen?","o":["Ringe","Münzen","Sterne","Diamanten"]},
    {"q":"Wie heißt der Erzfeind von Mario?","o":["Bowser","Ganon","Dr. Eggman","Ridley"]}
  ]'::jsonb
$$;

create or replace function public.game_new(ch text, kind text, opp text default null) returns text
language plpgsql security definer set search_path = public as $$
declare u text := auth.uid()::text; gid text := 'g' || replace(gen_random_uuid()::text, '-', ''); g jsonb; q jsonb; o jsonb; a int;
begin
  if u is null or not private.has_perm('games_play') or not private.has_perm('chat_write') or not private.ch_visible(ch)
     or private.timed_out() or private.ch_archived(ch) or not private.slow_ok(ch) then raise exception 'Keine Berechtigung'; end if;
  if opp is not null and (opp = u or not private.member_id(opp)) then opp := null; end if;
  if kind = 'ttt' then
    g := jsonb_build_object('b', '.........', 'x', u, 'o', opp, 'turn', 'x', 'st', 'open');
  elsif kind = 'rps' then
    g := jsonb_build_object('p', case when opp is null then jsonb_build_array(u) else jsonb_build_array(u, opp) end, 'chose', '[]'::jsonb, 'st', 'open');
  elsif kind = 'quiz' then
    q := private.quiz_bank() -> floor(random() * jsonb_array_length(private.quiz_bank()))::int;
    select jsonb_agg(x order by random()) into o from jsonb_array_elements_text(q->'o') x;
    select (ord - 1)::int into a from jsonb_array_elements_text(o) with ordinality t(x, ord) where x = q->'o'->>0;
    g := jsonb_build_object('q', q->>'q', 'opts', o, 'wrong', '[]'::jsonb, 'st', 'open');
    insert into public.game_secret (path, data) values ('chat/' || gid, jsonb_build_object('a', a));
  else raise exception 'Unbekanntes Spiel';
  end if;
  insert into public.docs (path, data) values ('chat/' || gid,
    jsonb_build_object('sys', 'game', 'kind', kind, 'text', '', 'by', u, 'ch', ch, 'g', g, 't', floor(extract(epoch from now()) * 1000)));
  return gid;
end $$;

create or replace function public.game_move(gid text, mv text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u text := auth.uid()::text; d jsonb; g jsonb; sym text; b text; i int; w text; ln int[]; sec jsonb; p jsonb; c jsonb; x text; y text;
begin
  if u is null or not private.has_perm('games_play') then raise exception 'Keine Berechtigung'; end if;
  select data into d from public.docs where path = 'chat/' || gid for update;
  if d is null or d->>'sys' is distinct from 'game' or not private.ch_visible(d->>'ch') then raise exception 'Spiel nicht gefunden'; end if;
  g := d->'g';
  if g->>'st' = 'done' then raise exception 'Das Spiel ist schon vorbei'; end if;
  if d->>'kind' = 'ttt' then
    if u = g->>'x' then sym := 'x';
    elsif g->>'o' is null then g := jsonb_set(g, '{o}', to_jsonb(u)); sym := 'o';
    elsif u = g->>'o' then sym := 'o';
    else raise exception 'Du spielst hier nicht mit'; end if;
    if g->>'turn' <> sym then raise exception 'Du bist nicht dran'; end if;
    i := mv::int; b := g->>'b';
    if i < 0 or i > 8 or substr(b, i + 1, 1) <> '.' then raise exception 'Feld ist belegt'; end if;
    b := overlay(b placing sym from i + 1 for 1);
    g := jsonb_set(jsonb_set(g, '{b}', to_jsonb(b)), '{turn}', to_jsonb(case when sym = 'x' then 'o' else 'x' end));
    foreach ln slice 1 in array array[[1,2,3],[4,5,6],[7,8,9],[1,4,7],[2,5,8],[3,6,9],[1,5,9],[3,5,7]] loop
      if substr(b, ln[1], 1) = sym and substr(b, ln[2], 1) = sym and substr(b, ln[3], 1) = sym then w := u; end if;
    end loop;
    if w is not null then g := g || jsonb_build_object('st', 'done', 'win', w);
    elsif position('.' in b) = 0 then g := g || jsonb_build_object('st', 'done', 'win', 'draw'); end if;
  elsif d->>'kind' = 'rps' then
    if mv not in ('r', 'p', 's') then raise exception 'Ungültige Wahl'; end if;
    p := g->'p';
    if not p ? u then
      if jsonb_array_length(p) >= 2 then raise exception 'Du spielst hier nicht mit'; end if;
      p := p || to_jsonb(u); g := jsonb_set(g, '{p}', p);
    end if;
    if g->'chose' ? u then raise exception 'Du hast schon gewählt'; end if;
    insert into public.game_secret (path, data) values ('chat/' || gid, jsonb_build_object(u, mv))
      on conflict (path) do update set data = public.game_secret.data || excluded.data returning data into sec;
    g := jsonb_set(g, '{chose}', (g->'chose') || to_jsonb(u));
    if jsonb_array_length(g->'chose') = 2 and jsonb_array_length(p) = 2 then
      x := p->>0; y := p->>1;
      w := case when sec->>x = sec->>y then 'draw'
                when (sec->>x, sec->>y) in (('r','s'), ('s','p'), ('p','r')) then x else y end;
      g := g || jsonb_build_object('st', 'done', 'win', w, 'pick', jsonb_build_object(x, sec->>x, y, sec->>y));
    end if;
  elsif d->>'kind' = 'quiz' then
    if g->'wrong' ? u then raise exception 'Du hast schon geraten'; end if;
    select data into sec from public.game_secret where path = 'chat/' || gid;
    if mv::int = (sec->>'a')::int then g := g || jsonb_build_object('st', 'done', 'win', u, 'ans', (sec->>'a')::int);
    else g := jsonb_set(g, '{wrong}', (g->'wrong') || to_jsonb(u)); end if;
  end if;
  perform set_config('sh.sys', '1', true);
  update public.docs set data = jsonb_set(data, '{g}', g) where path = 'chat/' || gid;
  if g->>'st' = 'done' then delete from public.game_secret where path = 'chat/' || gid; end if;
  return g;
end $$;
revoke execute on function public.game_new(text, text, text) from public, anon;
revoke execute on function public.game_move(text, text) from public, anon;
grant execute on function public.game_new(text, text, text) to authenticated;
grant execute on function public.game_move(text, text) to authenticated;

-- ---------- Täglicher Login-Bonus (Streak) ----------
create or replace function public.daily_claim() returns jsonb
language plpgsql security definer set search_path = public as $$
declare u text := auth.uid()::text; today date := (now() at time zone 'Europe/Berlin')::date; d jsonb; st int; tot int; fresh boolean := false;
begin
  if u is null or not private.is_member() then return null; end if;
  select data into d from public.docs where path = 'daily/' || u for update;
  if d is null or d->>'last' is distinct from today::text then
    st := case when d->>'last' = (today - 1)::text then coalesce((d->>'streak')::int, 0) + 1 else 1 end;
    tot := coalesce((d->>'total')::int, 0) + 1; fresh := true;
    d := jsonb_build_object('last', today::text, 'streak', st, 'total', tot, 'best', greatest(st, coalesce((d->>'best')::int, 0)));
    perform set_config('sh.sys', '1', true);
    insert into public.docs (path, data) values ('daily/' || u, d) on conflict (path) do update set data = excluded.data;
  end if;
  return d || jsonb_build_object('fresh', fresh);
end $$;
revoke execute on function public.daily_claim() from public, anon;
grant execute on function public.daily_claim() to authenticated;

-- ---------- Aktivitäts-Heatmap (Wochentag × Stunde, letzte 60 Tage) ----------
create or replace function public.activity_heat() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not private.has_perm('stats_view') then raise exception 'Keine Berechtigung'; end if;
  return (select coalesce(jsonb_agg(jsonb_build_array(dw, hr, n)), '[]'::jsonb) from (
    select extract(isodow from created_at at time zone 'Europe/Berlin')::int dw, extract(hour from created_at at time zone 'Europe/Berlin')::int hr, count(*) n
      from public.docs
     where created_at > now() - interval '60 days' and data->>'sys' is null
       and (parent in ('chat', 'threads', 'lfg', 'sessions', 'gallery') or parent like 'threads/%/replies' or parent like 'groups/%/m')
     group by 1, 2) x);
end $$;
revoke execute on function public.activity_heat() from public, anon;
grant execute on function public.activity_heat() to authenticated;

-- ---------- Geheime Nachrichten: nach dem Lesen auf beiden Seiten löschen ----------
create or replace function public.burn_dm(mid text) returns integer
language plpgsql security definer set search_path = public as $$
declare u text := auth.uid()::text; d jsonb; n int;
begin
  if u is null then return 0; end if;
  select data into d from public.docs where path = 'inbox/' || u || '/m/' || mid;
  if d is null or d->>'to' is distinct from u or not coalesce((d->>'burn')::boolean, false) then return 0; end if;
  delete from public.docs where path in ('inbox/' || u || '/m/' || mid, 'inbox/' || (d->>'from') || '/m/' || mid)
     and coalesce((data->>'burn')::boolean, false) and data->>'to' = u;
  get diagnostics n = row_count;
  return n;
end $$;
revoke execute on function public.burn_dm(text) from public, anon;
grant execute on function public.burn_dm(text) to authenticated;

-- ---------- Gebündeltes Laden: mehrere Listen in einer Anfrage (Rechte wie bei normalen Abfragen) ----------
create or replace function public.docs_batch(qs jsonb) returns jsonb
language plpgsql stable security invoker set search_path = public as $$
declare q jsonb; i int := 0; res jsonb := '[]'::jsonb; r jsonb;
begin
  if jsonb_typeof(qs) <> 'array' or jsonb_array_length(qs) > 60 then raise exception 'Ungültige Anfrage'; end if;
  for q in select value from jsonb_array_elements(qs) loop
    select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'data', x.data) order by x.rn), '[]'::jsonb) into r from (
      select d.id, d.data, row_number() over (order by
               case when q->>'d' = 'desc' then d.data -> (q->>'o') end desc nulls last,
               case when coalesce(q->>'d', 'asc') <> 'desc' then d.data -> (q->>'o') end asc nulls last) rn
        from public.docs d where d.parent = q->>'p'
       order by rn
       limit least(greatest(coalesce((q->>'l')::int, 1000), 1), 1000)) x;
    res := res || jsonb_build_array(r);
  end loop;
  return res;
end $$;
revoke execute on function public.docs_batch(jsonb) from public, anon;
grant execute on function public.docs_batch(jsonb) to authenticated;

-- ---------- Aufräumen: alte Mini-Spiele und abgelaufene Countdowns ----------
create or replace function private.tidy_run() returns jsonb
language plpgsql security definer set search_path = public as $$
declare g int; c int; s int;
begin
  perform set_config('sh.sys', '1', true);
  delete from public.docs where parent = 'chat' and data->>'sys' = 'game' and data->'g'->>'st' = 'done' and created_at < now() - interval '30 days';
  get diagnostics g = row_count;
  delete from public.game_secret where t < now() - interval '30 days';
  get diagnostics s = row_count;
  delete from public.docs where parent = 'countdowns' and coalesce(data->>'at', '') ~ '^\d{4}-\d{2}-\d{2}'
     and (data->>'at')::timestamptz < now() - interval '7 days';
  get diagnostics c = row_count;
  return jsonb_build_object('games', g, 'countdowns', c, 'secrets', s);
end $$;
revoke execute on function private.tidy_run() from public, anon, authenticated;

-- ---------- Hinweise der Supabase-Prüfung ----------
-- Tabellen, die nur der Server über eigene Funktionen benutzt: ausdrücklich kein direkter Zugriff
do $$ declare t text; begin
  foreach t in array array['cal_tokens', 'push_sent', 'game_secret'] loop
    if to_regclass('public.' || t) is not null and not exists (select 1 from pg_policies where schemaname = 'public' and tablename = t and policyname = 'nur_server') then
      execute format('create policy nur_server on public.%I for all to anon, authenticated using (false) with check (false)', t);
    end if;
  end loop;
end $$;
-- Indizes für Fremdschlüssel der Zwei-Faktor-Geräte
create index if not exists mfa_devices_uid_idx on private.mfa_devices (uid);
create index if not exists mfa_sessions_uid_idx on private.mfa_sessions (uid);
create index if not exists mfa_sessions_device_idx on private.mfa_sessions (device_id);
