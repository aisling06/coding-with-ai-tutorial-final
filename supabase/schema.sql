-- Database for the shared (online) version of Pinecone Cottage.
-- Paste this whole file into Supabase → SQL Editor → Run, once per project.
--
-- Security idea: the tables have row level security ON and NO policies, so the public
-- `anon` key cannot read or write them directly. The browser can only call the functions
-- below, and each function checks the rules itself:
--   * anyone with the link sees a house and its covers, never the letters;
--   * only the owner (who holds the secret owner token) can open gifts, and only from Dec 25.

create extension if not exists pgcrypto with schema extensions;

create table if not exists houses (
  id               text primary key,
  owner_name       text not null check (char_length(owner_name) between 1 and 20),
  theme            text not null default 'pine',
  shape            text not null default 'cottage',
  year             int  not null,
  token_hash       text not null,
  ticket_kept      boolean not null default false,
  created_at       timestamptz not null default now()
);

create table if not exists gifts (
  id           uuid primary key default gen_random_uuid(),
  house_id     text not null references houses(id) on delete cascade,
  slot         int  not null check (slot between 1 and 25),
  cover_motif  text not null,
  cover_style  text not null,
  cover_color  text not null,
  gift_id      text not null,
  letter       text not null check (char_length(letter) between 1 and 500),
  from_name    text not null default '',
  anonymous    boolean not null default false,
  photo        text not null default '' check (char_length(photo) <= 400000),
  created_at   timestamptz not null default now(),
  opened_at    timestamptz,
  unique (house_id, slot)
);

-- For databases made before house shapes existed.
alter table houses add column if not exists shape text not null default 'cottage';

alter table houses enable row level security;
alter table gifts  enable row level security;

-- The box opens on Dec 25 in the owner's time zone. The server can't know that zone, so it
-- allows opening once it is Dec 25 *anywhere* (UTC+14); the app shows the exact local time.
create or replace function pc_unlocked(y int) returns boolean language sql stable as $$
  select (now() at time zone 'Pacific/Kiritimati') >= make_timestamp(y, 12, 25, 0, 0, 0);
$$;

create or replace function pc_hash(token text) returns text language sql immutable as $$
  select encode(extensions.digest(token, 'sha256'), 'hex');
$$;

create or replace function pc_owner_ok(h text, token text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from houses where id = h and token_hash = pc_hash(token));
$$;

-- Ids (theme, shape, cards, gifts) are short lowercase words, the same as in src/catalog.js.
create or replace function pc_id_ok(v text) returns boolean language sql immutable as $$
  select v ~ '^[a-z0-9]{1,24}$';
$$;

drop function if exists create_house(text, text, text, int, text);
create or replace function create_house(p_id text, p_owner_name text, p_theme text, p_shape text, p_year int, p_token text)
returns json language plpgsql security definer set search_path = public as $$
begin
  if p_id !~ '^[a-z0-9]{6,16}$' or char_length(coalesce(p_token, '')) < 16 then raise exception 'Something went wrong. Please try again'; end if;
  if not pc_id_ok(p_theme) or not pc_id_ok(p_shape) then raise exception 'Pick a color and a style'; end if;
  insert into houses (id, owner_name, theme, shape, year, token_hash)
  values (p_id, trim(p_owner_name), p_theme, p_shape, p_year, pc_hash(p_token));
  return get_house(p_id);
end $$;

create or replace function get_house(p_id text)
returns json language sql stable security definer set search_path = public as $$
  select json_build_object('id', id, 'ownerName', owner_name, 'theme', theme, 'shape', shape, 'year', year,
                           'createdAt', created_at, 'ticketKept', ticket_kept)
  from houses where id = p_id;
$$;

drop function if exists update_house(text, text, text, boolean);
create or replace function update_house(p_id text, p_token text, p_theme text, p_shape text, p_ticket_kept boolean)
returns json language plpgsql security definer set search_path = public as $$
begin
  if not pc_owner_ok(p_id, p_token) then raise exception 'Only the owner of this house can do that'; end if;
  if (p_theme is not null and not pc_id_ok(p_theme)) or (p_shape is not null and not pc_id_ok(p_shape)) then
    raise exception 'Pick a color and a style';
  end if;
  update houses set theme = coalesce(p_theme, theme), shape = coalesce(p_shape, shape), ticket_kept = coalesce(p_ticket_kept, ticket_kept)
  where id = p_id;
  return get_house(p_id);
end $$;

create or replace function list_covers(p_house_id text)
returns json language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(json_build_object(
    'slot', slot, 'coverMotif', cover_motif, 'coverStyle', cover_style, 'coverColor', cover_color,
    'createdAt', created_at, 'opened', opened_at is not null) order by slot), '[]'::json)
  from gifts where house_id = p_house_id;
$$;

create or replace function add_gift(p_house_id text, p_slot int, p_cover_motif text, p_cover_style text,
  p_cover_color text, p_gift_id text, p_letter text, p_from_name text, p_anonymous boolean, p_photo text)
returns json language plpgsql security definer set search_path = public as $$
declare y int;
begin
  select year into y from houses where id = p_house_id;
  if y is null then raise exception 'Can''t find this house'; end if;
  if pc_unlocked(y) then raise exception 'It''s Christmas: this house is sealed'; end if;
  -- the same checks as validateGift in src/house.js
  if not (pc_id_ok(p_cover_motif) and pc_id_ok(p_cover_style) and pc_id_ok(p_cover_color) and pc_id_ok(p_gift_id)) then
    raise exception 'Pick a card and a gift';
  end if;
  if char_length(coalesce(p_from_name, '')) > 20 then raise exception 'Names can be up to 20 characters'; end if;
  if coalesce(p_photo, '') <> '' and p_photo !~ '^data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$' then
    raise exception 'That photo is too big. Try another one';
  end if;
  insert into gifts (house_id, slot, cover_motif, cover_style, cover_color, gift_id, letter,
                     from_name, anonymous, photo)
  values (p_house_id, p_slot, p_cover_motif, p_cover_style, p_cover_color, p_gift_id, trim(p_letter),
          case when p_anonymous then '' else trim(p_from_name) end, p_anonymous, coalesce(p_photo, ''));
  return json_build_object('slot', p_slot, 'coverMotif', p_cover_motif, 'coverStyle', p_cover_style,
                           'coverColor', p_cover_color, 'createdAt', now(), 'opened', false);
exception when unique_violation then
  raise exception 'Someone just took this slot. Try another one';
end $$;

create or replace function open_gifts(p_house_id text, p_token text)
returns json language plpgsql security definer set search_path = public as $$
declare y int;
begin
  if not pc_owner_ok(p_house_id, p_token) then raise exception 'Only the owner of this house can do that'; end if;
  select year into y from houses where id = p_house_id;
  if not pc_unlocked(y) then raise exception 'Not Christmas yet. Hang in there!'; end if;
  return (select coalesce(json_agg(json_build_object(
    'slot', slot, 'coverMotif', cover_motif, 'coverStyle', cover_style, 'coverColor', cover_color,
    'giftId', gift_id, 'letter', letter, 'fromName', from_name, 'anonymous', anonymous,
    'photo', photo, 'createdAt', created_at, 'opened', opened_at is not null) order by slot), '[]'::json)
    from gifts where house_id = p_house_id);
end $$;

create or replace function mark_opened(p_house_id text, p_token text, p_slot int)
returns void language plpgsql security definer set search_path = public as $$
declare y int;
begin
  if not pc_owner_ok(p_house_id, p_token) then raise exception 'Only the owner of this house can do that'; end if;
  select year into y from houses where id = p_house_id;
  if not pc_unlocked(y) then raise exception 'Not Christmas yet. Hang in there!'; end if;
  update gifts set opened_at = coalesce(opened_at, now()) where house_id = p_house_id and slot = p_slot;
end $$;

-- Only these functions are callable from the browser.
revoke all on function pc_owner_ok(text, text) from public, anon;
revoke all on function pc_hash(text) from public, anon;
grant execute on function create_house, get_house, update_house, list_covers, add_gift,
  open_gifts, mark_opened to anon;
