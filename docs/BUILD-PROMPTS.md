# Golden Crumbs – Build Prompts (one page at a time)

How to use this file:
1. Build in the order below. Don't skip ahead; later pages depend on earlier ones.
2. For each step, copy **the Project Context block** + **that step's prompt** into your AI coding tool.
3. Test the page yourself before moving to the next step.
4. Add your own extra instructions in the "My notes" line under each step, and in the
   "Further instructions" section at the bottom.

Status: ⬜ not started · 🟨 in progress · ✅ done

---

## Project Context (paste this at the top of EVERY prompt)

```
I'm building "Golden Crumbs", a sweets pre-order web app for a home bakery in Sri Lanka.
Currency: LKR (show as "Rs. 1,250"). Timezone: Asia/Colombo.

How the business works (important):
- PRE-ORDER ONLY. Nothing is kept in stock; every sweet is baked fresh for each order.
  There is no stock quantity, no "Buy now", no instant delivery and no "sold out".
- The customer picks a "needed by" date (at least shop_settings.min_notice_days ahead).
- Orders are sent by POST or COURIER, not by a delivery rider. There are no delivery times.
- The delivery fee (postage) depends on weight and location, so it is NOT known at checkout.
  The bill at checkout is for the sweets only. The admin adds the postage afterwards.
- Payment is by BANK TRANSFER before the order is baked and dispatched.

Order statuses, in order:
  pending (Placed) → awaiting_payment (postage added, waiting for transfer) → paid →
  baking → dispatched (courier + tracking number added) → delivered.   Also: cancelled.
Amount to pay = subtotal (sweets) + delivery_fee (postage, added by admin).

Tech stack (already set up, do not change):
- Next.js 16 with App Router, plain JavaScript (no TypeScript)
- Tailwind CSS v4
- Supabase (database, auth, storage). Client is in lib/supabase.js
  and uses NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY from .env.local
- Database: see supabase/001_schema.sql (tables profiles, products, shop_settings,
  orders, order_items; functions place_order, cancel_order, is_admin)
- Image bucket: "product-images" (public)
- Read AGENTS.md before writing Next.js code.

Rules for all code:
- Mobile-first design; it must look good on a phone first, then desktop
- Follow DESIGN.md (in the project root) for all colours, fonts, spacing, components and wording
- Show loading states, error messages and friendly empty states
- Keep code simple and add short comments. I'm not an expert coder, so explain
  what you changed and which files, in plain words, at the end.
- Only change the files needed for this step.

Code quality rules:
- Follow SOLID principles so the code is easy to refactor:
  - Single responsibility: each component, hook and helper does one job
  - Keep data access (Supabase calls) in /lib or /services, not inside UI components
  - Build components so they can be extended with props, not rewritten
- Write clean code: clear names, small functions, no dead or commented-out code.
- Don't repeat logic (DRY). Before writing something new, check whether a helper,
  hook or component already exists and reuse it. Put shared logic in one place
  (e.g. price formatting, date rules, order status labels, auth checks).
- Don't add unnecessary code, files, libraries or features beyond this step.

Security rules (act as a careful, security-minded developer; follow the OWASP Top 10):
- Secrets: the browser may only use NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
  (the public "publishable" key). Never use, print or ask for the Supabase secret / service role
  key, and never hardcode any key or password in code. .env* files must never be committed.
- The database is the real guard. Every table keeps Row Level Security ON with strict policies:
  customers can only read/change their own rows; admin actions are checked with is_admin().
  Hiding a button or page in the UI is NOT security.
- Validate on the server too: any rule the form checks must also be enforced in the database
  (check constraints, triggers or the place_order / cancel_order functions). Keep the limits in
  lib/fieldLimits.js and supabase/003_security_limits.sql the same.
- Never build SQL from text. Use the Supabase client methods or database functions only.
- Never use dangerouslySetInnerHTML or put user text into URLs without encodeURIComponent.
- New database functions that use "security definer" must set search_path = public and check
  auth.uid() / is_admin() themselves.
- Don't add new packages unless really needed; only use well-known packages and check the exact
  package name exists on npm (no made-up packages).
- Keep the security headers in next.config.mjs; if a new outside service is added, add only that
  exact address to the Content-Security-Policy.
- Redirects after login must only go to paths on this site (see app/login/page.js).

Working style:
- Build ONE page/step at a time. Stop when it's done; don't start the next step.
- When the page is built, explain in simple words what it does, what each new file is for,
  and how to try it.
- Git commits: do NOT add "Co-Authored-By" or any AI attribution lines.
```

---

## Step 0 – Database ✅

Already written: **`supabase/001_schema.sql`**. Paste it into Supabase → SQL Editor → Run.
It creates the tables, the `place_order` and `cancel_order` functions, the security rules,
the image bucket rules and live updates for orders.

Then run **`supabase/002_order_item_names.sql`** the same way (it saves each sweet's name
on its order items, so old orders keep the name even if the sweet is hidden).

Then run **`supabase/003_security_limits.sql`** (database-side limits: quantity 1–99, text
lengths, phone format, max 3 unpaid orders per customer, images only up to 5 MB).

Security checks before going live:
- `npm audit` in the terminal (checks packages for known problems)
- Supabase → Advisors → Security Advisor (checks RLS and database functions)
- Log in as customer A and open customer B's order link: it must say the order wasn't found.

To make yourself the admin (after creating your account on the site), run in SQL Editor:
`update profiles set role = 'admin' where phone = '07XXXXXXXX';` (your number)

Bank details and the WhatsApp number are set on the admin Settings page.

My notes:

---

## Step 1 – App shell, navigation and cart ✅

```
Build the shared app shell:
- app/layout.js: load the fonts from DESIGN.md, header with the "Golden Crumbs" brand,
  links (Home, Menu, My Orders), login/logout button, and a simple footer.
- app/globals.css: add the Tailwind tokens from DESIGN.md section 11.
- A cart that works for guests (no login needed) using React Context + localStorage
  (components/CartProvider.js). Each cart item: product id, name, price, image, quantity.
- A floating cart button (bottom-right on mobile) showing the item count, linking to /cart.
  Hidden on /cart and /checkout.
- An "Orders paused" banner at the top when shop_settings.accepting_orders is false.
- Shared helpers in one place: price formatting ("Rs. 1,250"), date formatting ("Sat, 14 Nov"),
  the earliest allowed needed-by date (today + min_notice_days), and order status labels.
```
My notes:

---

## Step 2 – Landing page (app/page.js) ✅

```
Build the landing page (no login needed):
- Hero: brand name, a short tagline about sweets baked fresh to order, one food photo area,
  and a big "Browse sweets" button linking to /menu.
- The "Earliest bake date" band from DESIGN.md: e.g. "Order today for delivery from Sat, 8 Nov",
  calculated from min_notice_days.
- "How it works" in 4 short steps: Order → We confirm postage → Pay by bank transfer →
  Baked fresh and posted to you.
- A few featured sweets (active products) loaded from Supabase.
```
My notes:

---

## Step 3 – Menu (app/menu/page.js) ✅

```
Build the menu page (no login needed):
- Grid of sweet cards: photo, name, price, and "Stays fresh X days" when shelf_life_days is set.
- Quantity stepper (– 1 +) and "Add to cart" on each card (no stock limit).
- Category tabs built from the categories in the data, plus a search bar.
- Clicking a card opens /menu/[id].
- Empty state when no results.
```
My notes:

---

## Step 4 – Item page (app/menu/[id]/page.js) ✅

```
Build the item page:
- Large photo, name, price, description, ingredients, allergens (warning chips),
  serving size, and "Stays fresh for X days".
- Quantity stepper and "Add to cart".
- A short note: "Baked fresh for your order and sent by post or courier."
```
My notes:

---

## Step 5 – Cart (app/cart/page.js) ✅

```
Build the cart page:
- List items with image, name, price, quantity stepper, remove button, line total.
- Sweets total.
- Note: "Postage depends on your location. We'll add it and confirm the total before you pay."
- "Checkout" button to /checkout.
- Empty state: "Your cart is empty. Browse sweets to get started." with a button to /menu.
```
My notes:

---

## Step 6 – Login / Sign up (app/login/page.js) ✅

```
Build login and sign up using Supabase Auth, without SMS costs:
- Sign up fields: Full name, Phone number, Password.
- Use the phone number as the login: convert it to an internal email like
  "0771234567@goldencrumbs.app" behind the scenes, so the customer only ever sees their phone number.
  Pass full_name and phone as sign-up metadata (the database trigger saves them to profiles).
  (I will turn off "Confirm email" in Supabase Auth settings.)
- Validate Sri Lankan phone numbers (07XXXXXXXX).
- After login, send the user back to where they came from (e.g. /checkout).
- Tabs to switch between Login and Sign up.
```
My notes:

---

## Step 7 – Checkout (app/checkout/page.js) ✅

```
Build the checkout page:
- If not logged in, redirect to /login and come back here afterwards. The cart must be kept.
- If shop_settings.accepting_orders is false, show the "Orders paused" message and no form.
- Receiver details: receiver's name, phone, address, city, postal code.
  Pre-fill from the saved profile; offer "Save this address for next time" (updates profiles).
- "Needed by" date picker: earliest allowed date = today + min_notice_days; past dates blocked.
- Notes field (e.g. "Happy Birthday Amma" on the cake).
- Order summary: items and sweets total only. Note:
  "Postage depends on your location. We'll add it and send you the final total."
- Payment info: "Pay by bank transfer after we confirm the total."
- "Place order" calls the place_order database function; show its error message if it fails.
- On success: clear the cart and go to /order/[orderNumber].
```
My notes:

---

## Step 8 – Order confirmation (app/order/[orderNumber]/page.js) ✅

```
Build the confirmation page:
- Success message with the order number.
- What happens next: "We'll check the postage and send you the total. Then you pay by bank
  transfer, and we bake and post your order."
- Summary: items, sweets total, needed-by date, receiver and address.
- Buttons: "View my orders" and "Continue shopping".
```
My notes:

---

## Step 9 – My Orders (app/my-orders/page.js) ✅

```
Build the customer orders page (login required):
- Progress tracker: Placed → Awaiting payment → Paid → Baking → Dispatched → Delivered
  (Cancelled shown as a separate banner). Status updates live with Supabase Realtime.
- When status is awaiting_payment: show sweets total + postage + amount to pay, the bank
  details from shop_settings, the order number to use as the payment reference, and a
  "Send payment slip on WhatsApp" button (opens wa.me/<shop whatsapp_number> with the order number).
- When dispatched: show the courier name and tracking number.
- Order history with a "Reorder" button that puts the same items back in the cart.
- "Cancel order" only while pending or awaiting_payment (calls cancel_order).
- Empty state when there are no orders.
```
My notes:

---

## Step 10 – Admin: Sweets (app/admin/products/page.js) ✅

```
Build the admin sweets page (only for profiles.role = 'admin'; others are redirected):
- Table of all sweets: image, name, category, price, shelf life, active/hidden.
- Add / Edit form: upload image (to product-images, compressed/resized before upload),
  name, price, category, description, ingredients, allergens, serving size, shelf life (days).
- "Hide" (soft delete) instead of permanent delete, with an option to show hidden items again.
- Tables become stacked cards on mobile.
```
My notes:

---

## Step 11 – Admin: Orders (app/admin/page.js) ✅

```
Build the admin order queue (admin only):
- Filters by status: New (pending), Awaiting payment, Paid, Baking, Dispatched, Completed, Cancelled.
  Sorted by needed-by date, soonest first.
- Each order card: order number, customer, receiver, phone, full address, items,
  needed-by date, notes, sweets total.
- Pending: a "Postage" box to enter delivery_fee, then "Send total" → status awaiting_payment.
- Awaiting payment: "Mark as paid" (sets paid_at) → status paid.
- Paid: "Start baking" → baking.
- Baking: courier name + tracking number boxes, then "Mark dispatched" → dispatched.
- Dispatched: "Mark delivered" → delivered.
- "Cancel" available on any order not yet dispatched.
- New orders appear live (Supabase Realtime) with a sound and a highlight.
- "Send WhatsApp update" button that opens wa.me/<customer phone> with a ready-made message
  for the current status (total to pay + bank details, or courier + tracking number).
```
My notes:

---

## Step 12 – Admin: Baking list (app/admin/baking-list/page.js) ✅

```
Build the baking list (admin only):
- Pick a date range (default: the next 7 days).
- For orders with status paid or baking, show the total of each sweet needed, grouped by
  needed-by date, e.g. "Sat, 14 Nov: 12 × Chocolate cake, 40 × Laddu".
- A second view listing those orders by needed-by date.
- Printable layout.
```
My notes:

---

## Step 13 – Admin: Settings (app/admin/settings/page.js) ✅

```
Build the settings page (admin only):
- "Accepting orders" on/off switch.
- Minimum notice (days).
- Bank details: bank name, branch, account name, account number.
- Shop WhatsApp number.
```
My notes:

---

## Step 14 – Final polish ✅

```
Review the whole app and:
- Check every page on a phone-sized screen and fix layout issues.
- Use next/image for all photos so they are compressed and load fast.
- Make sure every list has an empty state and every action shows loading/error states.
- Make sure non-admins can't open /admin pages.
- List anything still missing.
```
My notes:

---

## Later (not now)
- Reviews and star ratings
- Customers upload the payment slip on the site (instead of WhatsApp)
- Automatic WhatsApp/SMS notifications (paid API)
- Phone OTP login
- Online card payments

---

## Further instructions (add yours here)
-
