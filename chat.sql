-- =====================================================================
-- IPL Auction Room: room chat (add-on). Run this ONCE in SQL Editor if you
-- already ran schema.sql. Fresh installs: schema.sql already includes it.
-- =====================================================================
create table if not exists public.messages (
  id bigint generated always as identity primary key,
  room_id uuid not null references public.rooms(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  display_name text not null,
  body text not null check (char_length(body) between 1 and 300),
  created_at timestamptz not null default now()
);
create index if not exists messages_room on public.messages (room_id, id desc);

-- RLS: room members can read; nobody can write directly.
alter table public.messages enable row level security;
revoke all on public.messages from anon, authenticated;
grant select on public.messages to authenticated;
drop policy if exists messages_select on public.messages;
create policy messages_select on public.messages for select to authenticated using (public.is_member(room_id));

-- The only way to post: validates membership, length and flooding, keeps the latest 500 messages per room.
create or replace function public.send_message(p_room uuid, p_body text) returns void
language plpgsql security definer set search_path = public as $$
declare me room_members; v_body text := btrim(regexp_replace(coalesce(p_body, ''), '[\r\n\t]+', ' ', 'g'));
begin
  select * into me from room_members where room_id = p_room and user_id = auth.uid();
  if not found then raise exception 'You are not in this room'; end if;
  if char_length(v_body) not between 1 and 300 then raise exception 'Message must be 1 to 300 characters'; end if;
  if (select count(*) from messages where room_id = p_room and user_id = auth.uid() and created_at > now() - interval '10 seconds') >= 8 then
    raise exception 'You are sending messages too fast. Wait a few seconds.';
  end if;
  insert into messages (room_id, user_id, display_name, body) values (p_room, auth.uid(), me.display_name, v_body);
  delete from messages where room_id = p_room and id in (select id from messages where room_id = p_room order by id desc offset 500);
end $$;
revoke execute on function public.send_message(uuid, text) from public, anon, authenticated;
grant execute on function public.send_message(uuid, text) to authenticated;

-- Realtime (if this line says the table is already a member of the publication, ignore it)
alter publication supabase_realtime add table public.messages;
