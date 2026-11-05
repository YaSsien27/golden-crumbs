-- =====================================================================
-- Golden Crumbs – update 002: keep each sweet's name on its order items
-- Why: if a sweet is later hidden from the menu, customers' old orders
-- still show its name.
--
-- Run once AFTER 001_schema.sql: Supabase → SQL Editor → New query → Run.
-- Safe to run more than once.
-- =====================================================================

alter table order_items add column if not exists product_name text;

-- Fill in names for any order items that already exist
update order_items oi
  set product_name = p.name
  from products p
  where p.id = oi.product_id and oi.product_name is null;

-- Same as place_order in 001, but also saves the sweet's name
create or replace function place_order(
  p_items jsonb,
  p_receiver_name text,
  p_phone text,
  p_address text,
  p_city text,
  p_postal_code text,
  p_needed_by date,
  p_notes text default null
)
returns text
language plpgsql security definer set search_path = public
as $$
declare
  v_user uuid := auth.uid();
  v_today date := (now() at time zone 'Asia/Colombo')::date;
  v_settings shop_settings;
  v_item jsonb;
  v_product products;
  v_qty int;
  v_subtotal numeric := 0;
  v_order_id bigint;
  v_order_number text;
begin
  if v_user is null then
    raise exception 'Please log in to place an order.';
  end if;

  select * into v_settings from shop_settings where id = 1;
  if not v_settings.accepting_orders then
    raise exception 'We are not taking new orders right now. Please check back soon.';
  end if;

  if p_items is null or jsonb_array_length(p_items) = 0 then
    raise exception 'Your cart is empty.';
  end if;

  if coalesce(trim(p_receiver_name), '') = '' or coalesce(trim(p_phone), '') = ''
     or coalesce(trim(p_address), '') = '' or coalesce(trim(p_city), '') = '' then
    raise exception 'Please fill in the receiver''s name, phone number, address and city.';
  end if;

  if p_needed_by is null or p_needed_by < v_today + v_settings.min_notice_days then
    raise exception 'Please choose a date at least % days from today, so we can bake and post it in time.',
      v_settings.min_notice_days;
  end if;

  insert into orders (user_id, receiver_name, phone, delivery_address, city, postal_code,
                      needed_by, notes)
  values (v_user, p_receiver_name, p_phone, p_address, p_city, p_postal_code,
          p_needed_by, p_notes)
  returning id, order_number into v_order_id, v_order_number;

  for v_item in select * from jsonb_array_elements(p_items) loop
    v_qty := (v_item ->> 'quantity')::int;
    if v_qty is null or v_qty < 1 then
      raise exception 'Each item needs a quantity of at least 1.';
    end if;

    select * into v_product from products
      where id = (v_item ->> 'product_id')::bigint and is_active;
    if not found then
      raise exception 'One of the items is no longer on the menu. Please remove it from your cart.';
    end if;

    insert into order_items (order_id, product_id, product_name, quantity, price)
    values (v_order_id, v_product.id, v_product.name, v_qty, v_product.price);

    v_subtotal := v_subtotal + v_product.price * v_qty;
  end loop;

  update orders set subtotal = v_subtotal where id = v_order_id;

  return v_order_number;
end;
$$;

revoke execute on function place_order(jsonb, text, text, text, text, text, date, text) from anon;
