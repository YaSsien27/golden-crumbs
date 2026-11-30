-- =====================================================================
-- Golden Crumbs – update 004: allow deleting sweets
-- Why: past orders point at the sweet they contain, so the database refused
-- to delete any sweet that had ever been ordered. After this update, deleting
-- a sweet keeps old orders as they are: each order item already stores the
-- sweet's name and price (update 002), and only its link to the sweet is cleared.
--
-- Run once AFTER 003: Supabase → SQL Editor → New query → Run.
-- Safe to run more than once.
-- =====================================================================

-- Remove the old link rule between order items and sweets, whatever it is called
do $$
declare
  r record;
begin
  for r in
    select conname from pg_constraint
    where conrelid = 'order_items'::regclass
      and confrelid = 'products'::regclass
      and contype = 'f'
  loop
    execute format('alter table order_items drop constraint %I', r.conname);
  end loop;
end $$;

-- Add it back: when a sweet is deleted, old order items keep their name and price
alter table order_items add constraint order_items_product_id_fkey
  foreign key (product_id) references products(id) on delete set null;
