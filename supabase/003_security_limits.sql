-- =====================================================================
-- Golden Crumbs – update 003: security limits
-- Why: the website already checks these, but someone could skip the website
-- and talk to the database directly. These rules make the database refuse
-- bad data no matter where it comes from.
--
-- Run once AFTER 002: Supabase → SQL Editor → New query → Run.
-- Safe to run more than once. "not valid" = only checks NEW or CHANGED rows,
-- so any old test data won't block this update.
-- Keep the numbers in sync with lib/fieldLimits.js.
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. Order items: quantity 1 to 99
-- ---------------------------------------------------------------------
alter table order_items drop constraint if exists order_items_quantity_limit;
alter table order_items add constraint order_items_quantity_limit
  check (quantity between 1 and 99) not valid;


-- ---------------------------------------------------------------------
-- 2. Orders: phone format and maximum text lengths
-- ---------------------------------------------------------------------
alter table orders drop constraint if exists orders_phone_format;
alter table orders add constraint orders_phone_format
  check (phone ~ '^07[0-9]{8}$') not valid;

alter table orders drop constraint if exists orders_text_limits;
alter table orders add constraint orders_text_limits check (
  char_length(coalesce(receiver_name, ''))    <= 100 and
  char_length(coalesce(delivery_address, '')) <= 300 and
  char_length(coalesce(city, ''))             <= 80  and
  char_length(coalesce(postal_code, ''))      <= 10  and
  char_length(coalesce(notes, ''))            <= 500 and
  char_length(coalesce(courier_name, ''))     <= 80  and
  char_length(coalesce(tracking_number, ''))  <= 80
) not valid;

alter table orders drop constraint if exists orders_delivery_fee_positive;
alter table orders add constraint orders_delivery_fee_positive
  check (delivery_fee is null or delivery_fee >= 0) not valid;


-- ---------------------------------------------------------------------
-- 3. Profiles: phone format and maximum text lengths
-- ---------------------------------------------------------------------
alter table profiles drop constraint if exists profiles_phone_format;
alter table profiles add constraint profiles_phone_format
  check (phone is null or phone ~ '^07[0-9]{8}$') not valid;

alter table profiles drop constraint if exists profiles_text_limits;
alter table profiles add constraint profiles_text_limits check (
  char_length(coalesce(full_name, ''))   <= 100 and
  char_length(coalesce(address, ''))     <= 300 and
  char_length(coalesce(city, ''))        <= 80  and
  char_length(coalesce(postal_code, '')) <= 10
) not valid;


-- ---------------------------------------------------------------------
-- 4. Products: sensible prices, shelf life and text lengths
-- ---------------------------------------------------------------------
alter table products drop constraint if exists products_values_check;
alter table products add constraint products_values_check check (
  price > 0 and
  (shelf_life_days is null or shelf_life_days > 0) and
  char_length(name)                          <= 100  and
  char_length(coalesce(category, ''))        <= 50   and
  char_length(coalesce(description, ''))     <= 1000 and
  char_length(coalesce(ingredients, ''))     <= 1000 and
  char_length(coalesce(serving_size, ''))    <= 100  and
  coalesce(array_length(allergens, 1), 0)    <= 20
) not valid;


-- ---------------------------------------------------------------------
-- 5. Shop settings: notice days 1 to 60, WhatsApp number format
-- ---------------------------------------------------------------------
alter table shop_settings drop constraint if exists shop_settings_values_check;
alter table shop_settings add constraint shop_settings_values_check check (
  min_notice_days between 1 and 60 and
  (whatsapp_number is null or whatsapp_number ~ '^07[0-9]{8}$') and
  char_length(coalesce(bank_name, ''))           <= 100 and
  char_length(coalesce(bank_branch, ''))         <= 100 and
  char_length(coalesce(bank_account_name, ''))   <= 100 and
  char_length(coalesce(bank_account_number, '')) <= 30
) not valid;


-- ---------------------------------------------------------------------
-- 6. Anti-spam: at most 3 unpaid orders per customer at a time
-- ---------------------------------------------------------------------
create or replace function limit_unpaid_orders()
returns trigger
language plpgsql security definer set search_path = public
as $$
declare
  v_max_unpaid constant int := 3;
begin
  if (select count(*) from orders
      where user_id = new.user_id and status in ('pending', 'awaiting_payment')) >= v_max_unpaid then
    raise exception 'You already have % orders waiting for payment. Please pay or cancel one before placing another.',
      v_max_unpaid;
  end if;
  return new;
end;
$$;

drop trigger if exists orders_limit_unpaid on orders;
create trigger orders_limit_unpaid
  before insert on orders
  for each row execute function limit_unpaid_orders();


-- ---------------------------------------------------------------------
-- 7. Only logged-in customers may call the order functions.
--    (Postgres lets everyone ("public") run new functions by default,
--    so removing it from "anon" alone wasn't enough.)
-- ---------------------------------------------------------------------
revoke execute on function place_order(jsonb, text, text, text, text, text, date, text) from public, anon;
grant execute on function place_order(jsonb, text, text, text, text, text, date, text) to authenticated;

revoke execute on function cancel_order(text) from public, anon;
grant execute on function cancel_order(text) to authenticated;


-- ---------------------------------------------------------------------
-- 8. Photo uploads: images only, 5 MB maximum
-- ---------------------------------------------------------------------
update storage.buckets
  set file_size_limit = 5242880,
      allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp']
  where id = 'product-images';
