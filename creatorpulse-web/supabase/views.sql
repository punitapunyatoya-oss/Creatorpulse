-- CreatorPulse · searchable views over each creator's saved dashboard
-- Run after schema.sql: Supabase → SQL Editor → New query → paste → Run.
--
-- The dashboard saves one JSON document per creator (public.workspaces).
-- These views turn its lists into rows and columns you can filter, sort and count
-- in the Table Editor or SQL. security_invoker = true means each view runs with
-- the caller's rights, so the same privacy rules apply: a creator only ever sees
-- their own rows. Times in the app are milliseconds since 1970.

create or replace view public.requests_v with (security_invoker = true) as
select w.user_id,
       x->>'id'                                   as id,
       x->>'platform'                             as platform,
       x->>'fan'                                  as fan,
       x->>'text'                                 as text,
       x->>'status'                               as status,
       x->>'tag'                                  as tag,
       round(nullif(x->>'votes','')::numeric)::int                as likes,
       to_timestamp(nullif(x->>'at','')::double precision / 1000) as at,
       x->>'importId'                             as import_id
from public.workspaces w, jsonb_array_elements(coalesce(w.data->'requests','[]')) x;

create or replace view public.fans_v with (security_invoker = true) as
select w.user_id,
       x->>'id' as id, x->>'name' as name, x->>'handle' as handle, x->>'platform' as platform,
       x->>'city' as city, x->>'email' as email, x->>'phone' as phone,
       coalesce((x->>'core')::boolean, false) as core
from public.workspaces w, jsonb_array_elements(coalesce(w.data->'fans','[]')) x;

create or replace view public.talent_v with (security_invoker = true) as
select w.user_id,
       x->>'id' as id, x->>'name' as name, x->>'handle' as handle, x->>'platform' as platform,
       x->>'role' as role,
       (select string_agg(s, ', ') from jsonb_array_elements_text(coalesce(x->'skills','[]')) s) as skills,
       x->>'city' as city, x->>'email' as email, x->>'phone' as phone, x->>'url' as url,
       coalesce((x->>'aspiring')::boolean, false) as aspiring, x->>'from' as found_via
from public.workspaces w, jsonb_array_elements(coalesce(w.data->'talent','[]')) x;

create or replace view public.events_v with (security_invoker = true) as
select w.user_id,
       x->>'id' as id, x->>'title' as title, x->>'type' as type, x->>'city' as city,
       x->>'venue' as venue, x->>'address' as address,
       to_timestamp(nullif(x->>'at','')::double precision / 1000) as starts_at,
       (select count(*) from jsonb_object_keys(coalesce(x->'invites','{}'))) as invited
from public.workspaces w, jsonb_array_elements(coalesce(w.data->'events','[]')) x;

create or replace view public.brands_v with (security_invoker = true) as
select w.user_id,
       x->>'id' as id, x->>'brand' as brand, x->>'contact' as contact, x->>'via' as via,
       x->>'email' as email, x->>'ask' as ask, x->>'budget' as budget, x->>'status' as status,
       to_timestamp(nullif(x->>'due','')::double precision / 1000) as due,
       to_timestamp(nullif(x->>'at','')::double precision / 1000) as received_at
from public.workspaces w, jsonb_array_elements(coalesce(w.data->'brands','[]')) x;

create or replace view public.content_v with (security_invoker = true) as
select w.user_id,
       x->>'id' as id, x->>'title' as title, x->>'topic' as topic, x->>'status' as status,
       x->>'platform' as platform, x->>'link' as link,
       round(nullif(x->>'views','')::numeric)::bigint as views,
       to_timestamp(nullif(x->>'at','')::double precision / 1000) as at
from public.workspaces w, jsonb_array_elements(coalesce(w.data->'content','[]')) x;

-- Signed-in creators may read the views (rows limited by workspaces' policies); signed-out visitors may not.
revoke all on public.requests_v, public.fans_v, public.talent_v, public.events_v, public.brands_v, public.content_v from anon, authenticated;
grant select on public.requests_v, public.fans_v, public.talent_v, public.events_v, public.brands_v, public.content_v to authenticated;
