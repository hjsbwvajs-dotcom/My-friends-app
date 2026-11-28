-- =====================================================================
-- IPL Auction Room: 10-second bid timer (add-on). Run ONCE in SQL Editor if you
-- already ran schema.sql. Fresh installs: schema.sql already includes it.
-- 10 seconds after the LAST bid with no new bid, the lot is sold to the leading team.
-- The deadline is set by the database (trigger), never by the browser.
-- =====================================================================
alter table public.auction_state add column if not exists bid_deadline timestamptz;

create or replace function public._bid_timer() returns trigger language plpgsql as $$
begin
  if new.lead_idx is null or new.player_idx is null then
    new.bid_deadline := null;
  elsif new.bid_count is distinct from old.bid_count
     or new.player_idx is distinct from old.player_idx
     or new.lead_idx is distinct from old.lead_idx then
    new.bid_deadline := clock_timestamp() + interval '10 seconds';   -- change 10 here to change the timer
  end if;
  return new;
end $$;
drop trigger if exists auction_bid_timer on public.auction_state;
create trigger auction_bid_timer before update on public.auction_state
  for each row execute function public._bid_timer();

-- Any room member's browser may call this when the countdown ends. The database only sells if the deadline really passed.
create or replace function public.close_expired_lot(p_room uuid) returns boolean
language plpgsql security definer set search_path = public as $$
declare ro rooms; st auction_state; pl players; tm teams;
begin
  if not is_member(p_room) then raise exception 'You are not in this room'; end if;
  select * into st from auction_state where room_id = p_room for update;     -- same row lock as place_bid
  select * into ro from rooms where id = p_room;
  if ro.status <> 'live' or st.player_idx is null or st.lead_idx is null
     or st.bid_deadline is null or st.bid_deadline > clock_timestamp() then
    return false;
  end if;
  select * into pl from players where room_id = p_room and idx = st.player_idx;
  select * into tm from teams where room_id = p_room and idx = st.lead_idx;
  update players set status = 'sold', sold_to = st.lead_idx, price = st.bid where room_id = p_room and idx = st.player_idx;
  update teams set purse_left = purse_left - st.bid where room_id = p_room and idx = st.lead_idx;
  update auction_state set last_msg = 'Sold: ' || pl.name || ' to ' || tm.code || ' for ' || _fmt(st.bid) where room_id = p_room;
  perform _pick_lot(p_room);
  return true;
end $$;

create or replace function public.server_time() returns timestamptz language sql stable as $$ select clock_timestamp() $$;

revoke execute on function public._bid_timer() from public, anon, authenticated;
revoke execute on function public.close_expired_lot(uuid) from public, anon, authenticated;
revoke execute on function public.server_time() from public, anon, authenticated;
grant execute on function public.close_expired_lot(uuid) to authenticated;
grant execute on function public.server_time() to authenticated;
