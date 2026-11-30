-- =====================================================================
-- Golden Crumbs – update 005: stage colour for each sweet
-- Why: the menu shows one sweet at a time on a coloured "stage". The admin
-- picks that colour from a short list when adding or editing a sweet.
-- Keep the list in sync with lib/stageColors.js.
--
-- Run once AFTER 004: Supabase → SQL Editor → New query → Run.
-- Safe to run more than once. Existing sweets get "chocolate".
-- =====================================================================

alter table products add column if not exists stage_color text not null default 'chocolate';

alter table products drop constraint if exists products_stage_color_check;
alter table products add constraint products_stage_color_check
  check (stage_color in ('chocolate', 'caramel', 'cream', 'gold', 'berry', 'pistachio'));
