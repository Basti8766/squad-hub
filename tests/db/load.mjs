import { PGlite } from '@electric-sql/pglite';import { pgcrypto } from '@electric-sql/pglite/contrib/pgcrypto';import fs from 'fs';
export async function mk(){
  const db=new PGlite({extensions:{pgcrypto}});
  await db.exec('create extension if not exists pgcrypto;');
  const X=`create function auth.jwt() returns jsonb language sql stable as $$ select jsonb_build_object('aal', coalesce(nullif(current_setting('test.aal', true),''),'aal2'), 'session_id', coalesce(nullif(current_setting('test.sid', true),''),'s1')) $$; grant execute on function auth.jwt() to authenticated, anon; create table auth.mfa_factors(id uuid primary key default gen_random_uuid(), user_id uuid, status text);`;
  await db.exec(fs.readFileSync(new URL('./pre.sql',import.meta.url),'utf8')+'; create table auth.users(id uuid primary key); create role service_role; alter table storage.objects add column if not exists created_at timestamptz default now();'+X);
  let s=fs.readFileSync(process.env.SCHEMA||new URL('../../supabase/schema.sql',import.meta.url),'utf8');
  const H='-- =====================================================================\n--  ';
  const parts=s.split(H);let out=parts[0];
  for(const p of parts.slice(1)){if(/^(Push-Meldungen|Zeitpläne)/.test(p))continue;out+=H+p}
  out=out.replace('create or replace function private.member_id',()=>'create table if not exists public.push_sent (key text primary key, t timestamptz not null default now());\ncreate or replace function private.push_call(body jsonb) returns void language sql as $$ select $$;\ncreate or replace function private.member_id');
  await db.exec(out);
  return db;
}
