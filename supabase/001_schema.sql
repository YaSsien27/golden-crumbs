-- =====================================================================
-- Golden Crumbs – database setup (Step 0)
-- Pre-order only. Sweets are baked to order and sent by post / courier.
-- Payment: bank transfer before dispatch.
--
-- Paste this whole file into Supabase → SQL Editor → New query → Run.
-- Safe to run more than once, and safe if older versions were run before.
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. Tables
-- ---------------------------------------------------------------------

-- Customer profile, linked one-to-one with the login account.
-- Address fields are saved so repeat customers don't retype them.
create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  phone text,
  address text,
  role text not null default 'customer'
);

alter table profiles add column if not exists city text;
alter table profiles add column if not exists postal_code text;


-- Sweets on the menu (no stock counts: everything is baked to order)
create table if not exists products (
  id bigint generated always as identity primary key,
  name text not null,
  price numeric not null,
  category text,
  image_url text,
  is_active boolean not null default true,   -- false = hidden / not taking orders
  created_at timestamptz not null default now()
);

alter table products add column if not exists description text;
alter table products add column if not exists ingredients text;
alter table products add column if not exists allergens text[] not null default '{}';
alter table products add column if not exists serving_size text;
alter table products add column if not exists shelf_life_days int;   -- "Stays fresh for X days"

-- Remove stock tracking from older versions
alter table products drop column if exists stock_qty;
alter table products drop column if exists low_stock_threshold;


-- Shop-wide settings (exactly one row, id = 1)
create table if not exists shop_settings (
  id int primary key default 1 check (id = 1)
);

alter table shop_settings add column if not exists accepting_orders boolean not null default true;
alter table shop_settings add column if not exists min_notice_days int not null default 3;
alter table shop_settings add column if not exists bank_name text;
alter table shop_settings add column if not exists bank_branch text;
alter table shop_settings add column if not exists bank_account_name text;
alter table shop_settings add column if not exists bank_account_number text;
alter table shop_settings add column if not exists whatsapp_number text;   -- e.g. 94771234567

-- Remove settings from older versions (instant delivery, slots, fixed fee)
alter table shop_settings drop column if exists kitchen_open;
alter table shop_settings drop column if exists instant_cutoff_time;
alter table shop_settings drop column if exists opening_hours;
alter table shop_settings drop column if exists delivery_fee;
alter table shop_settings drop column if exists min_lead_hours;
alter table shop_settings drop column if exists cancel_cutoff_hours;

insert into shop_settings (id) values (1) on conflict (id) do nothing;


-- Orders
create sequence if not exists order_number_seq start 1001;

create table if not exists orders (
  id bigint generated always as identity primary key,
  user_id uuid references profiles(id),
  status text not null default 'pending',
  phone text,
  notes text,
  created_at timestamptz not null default now()
);

alter table orders add column if not exists order_number text unique
  default ('GC-' || nextval('order_number_seq'));
alter table orders add column if not exists receiver_name text;
alter table orders add column if not exists delivery_address text;
alter table orders add column if not exists city text;
alter table orders add column if not exists postal_code text;
alter table orders add column if not exists needed_by date;            -- date the customer needs it
alter table orders add column if not exists subtotal numeric;          -- sweets only
alter table orders add column if not exists delivery_fee numeric;      -- admin fills in after checking postage
alter table orders add column if not exists payment_method text not null default 'bank_transfer';
alter table orders add column if not exists paid_at timestamptz;
alter table orders add column if not exists courier_name text;         -- admin fills in at dispatch
alter table orders add column if not exists tracking_number text;      -- admin fills in at dispatch

-- Remove columns from older versions
alter table orders drop column if exists order_type;
alter table orders drop column if exists delivery_date;
alter table orders drop column if exists delivery_time;
alter table orders drop column if exists slot_id;
alter table orders drop column if exists time_slot;
alter table orders drop column if exists total;   -- amount to pay = subtotal + delivery_fee
drop table if exists time_slots cascade;

-- Order statuses, in order:
--   pending          → Placed (we're checking the postage)
--   awaiting_payment → Postage added, waiting for the bank transfer
--   paid             → Payment received
--   baking           → Being baked
--   dispatched       → Handed to the post / courier (tracking number added)
--   delivered        → Received
--   cancelled
alter table orders drop constraint if exists orders_status_check;
update orders set status = 'awaiting_payment' where status = 'confirmed';
update orders set status = 'dispatched' where status = 'out_for_delivery';
alter table orders add constraint orders_status_check check (status in
  ('pending', 'awaiting_payment', 'paid', 'baking', 'dispatched', 'delivered', 'cancelled'));


-- Items inside each order (price is copied at order time)
create table if not exists order_items (
  id bigint generated always as identity primary key,
  order_id bigint references orders(id) on delete cascade,
  product_id bigint references products(id),
  quantity int not null check (quantity > 0),
  price numeric not null
);


-- ---------------------------------------------------------------------
-- 2. Helper: is the logged-in user an admin?
--    (security definer = can read profiles without hitting its own rules)
-- ---------------------------------------------------------------------
create or replace function is_admin()
returns boolean
language sql stable security definer set search_path = public
as $$
  select coalesce((select role = 'admin' from profiles where id = auth.uid()), false);
$$;


-- ---------------------------------------------------------------------
-- 3. Create a profile automatically when someone signs up
--    (name and phone come from the sign-up form's metadata)
-- ---------------------------------------------------------------------
create or replace function handle_new_user()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  insert into profiles (id, full_name, phone)
  values (new.id, new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'phone')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();


-- ---------------------------------------------------------------------
-- 4. Place an order (the ONLY way orders are created)
--    p_items example: '[{"product_id": 1, "quantity": 2}]'
--    Returns the order number, e.g. 'GC-1001'.
-- ---------------------------------------------------------------------
drop function if exists place_order(text, jsonb, text, text, date, bigint, text);
drop function if exists place_order(text, jsonb, text, text, date, time, text);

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

    insert into order_items (order_id, product_id, quantity, price)
    values (v_order_id, v_product.id, v_qty, v_product.price);

    v_subtotal := v_subtotal + v_product.price * v_qty;
  end loop;

  update orders set subtotal = v_subtotal where id = v_order_id;

  return v_order_number;
end;
$$;


-- ---------------------------------------------------------------------
-- 5. Customer cancels their own order — only before they have paid
-- ---------------------------------------------------------------------
create or replace function cancel_order(p_order_number text)
returns void
language plpgsql security definer set search_path = public
as $$
declare
  v_order orders;
begin
  select * into v_order from orders
    where order_number = p_order_number and user_id = auth.uid();
  if not found then
    raise exception 'Order not found.';
  end if;

  if v_order.status not in ('pending', 'awaiting_payment') then
    raise exception 'This order is already paid, so it can''t be cancelled here. Please message us on WhatsApp.';
  end if;

  update orders set status = 'cancelled' where id = v_order.id;
end;
$$;

revoke execute on function place_order(jsonb, text, text, text, text, text, date, text) from anon;
revoke execute on function cancel_order(text) from anon;


-- ---------------------------------------------------------------------
-- 6. Security rules (Row Level Security)
-- ---------------------------------------------------------------------
alter table profiles      enable row level security;
alter table products      enable row level security;
alter table shop_settings enable row level security;
alter table orders        enable row level security;
alter table order_items   enable row level security;

-- Profiles: you see and edit your own; admins see everyone
drop policy if exists "profiles read"   on profiles;
drop policy if exists "profiles update" on profiles;
create policy "profiles read"   on profiles for select using (id = auth.uid() or is_admin());
create policy "profiles update" on profiles for update using (id = auth.uid()) with check (id = auth.uid());

-- Customers can't promote themselves to admin
revoke update on profiles from authenticated;
grant update (full_name, phone, address, city, postal_code) on profiles to authenticated;

-- Products: everyone sees active sweets; admins manage all
drop policy if exists "products read"  on products;
drop policy if exists "products admin" on products;
create policy "products read"  on products for select using (is_active or is_admin());
create policy "products admin" on products for all using (is_admin()) with check (is_admin());

-- Settings: everyone reads (the bank details are shown to customers); admins manage
drop policy if exists "settings read"  on shop_settings;
drop policy if exists "settings admin" on shop_settings;
create policy "settings read"  on shop_settings for select using (true);
create policy "settings admin" on shop_settings for all using (is_admin()) with check (is_admin());

-- Orders: customers read their own (created via place_order); admins read and update all
drop policy if exists "orders read"         on orders;
drop policy if exists "orders admin update" on orders;
create policy "orders read"         on orders for select using (user_id = auth.uid() or is_admin());
create policy "orders admin update" on orders for update using (is_admin()) with check (is_admin());

drop policy if exists "order items read" on order_items;
create policy "order items read" on order_items for select using (
  exists (select 1 from orders o
          where o.id = order_items.order_id
            and (o.user_id = auth.uid() or is_admin()))
);


-- ---------------------------------------------------------------------
-- 7. Image uploads: only admins can add/change/remove sweet photos
--    (the bucket is public, so anyone can view them)
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "product images admin insert" on storage.objects;
drop policy if exists "product images admin update" on storage.objects;
drop policy if exists "product images admin delete" on storage.objects;
create policy "product images admin insert" on storage.objects for insert
  with check (bucket_id = 'product-images' and is_admin());
create policy "product images admin update" on storage.objects for update
  using (bucket_id = 'product-images' and is_admin());
create policy "product images admin delete" on storage.objects for delete
  using (bucket_id = 'product-images' and is_admin());


-- ---------------------------------------------------------------------
-- 8. Live updates for order status (used by My Orders and Admin)
-- ---------------------------------------------------------------------
do $$
begin
  alter publication supabase_realtime add table orders;
exception when duplicate_object then null;
end $$;
