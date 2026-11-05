# Golden Crumbs – Design System

Every page must follow this file. If something isn't covered here, pick the option
closest to these rules and keep it simple.

## 1. The idea

Golden Crumbs is a Sri Lankan home bakery that **bakes every order fresh and sends it by
post or courier**. The look comes from the bakery's own world:
**kithul jaggery, banana leaves, golden fried sweets and a clean rice-flour counter.**

- It should feel **fresh, local and homemade**, not like a chain store or a tech startup.
- Customers are mostly on **phones**. Clarity beats decoration.
- The one memorable thing is the **"Earliest bake date" band**: a banana-leaf green strip that
  tells customers the first date they can order for (e.g. "Order today for delivery from
  Sat, 8 Nov"). Everything else stays calm and simple.

## 2. Colours

| Name | Hex | Use for |
|---|---|---|
| Jaggery | `#3A2314` | Main text, headings, dark buttons, footer |
| Kithul Gold | `#E0A126` | Brand colour, primary buttons, active tab, cart badge, current step |
| Banana Leaf | `#2F5D3A` | "Earliest bake date" band, success, completed steps, "Delivered" |
| Rice Flour | `#F6F5F0` | Page background |
| Coconut | `#FFFFFF` | Cards, inputs, modals |
| Husk | `#8A7A6C` | Secondary text, placeholders, borders (at 30% opacity) |
| Chili | `#B8392B` | Errors, Cancel and "Cancelled" only |

Rules:
- Text on **Kithul Gold** is always **Jaggery**, never white (white fails contrast).
- Text on **Banana Leaf** and **Jaggery** is white.
- Chili is only for problems. Never use it for decoration.
- No gradients. Use flat colours.

## 3. Typography

| Role | Font (Google Fonts) | Weights |
|---|---|---|
| Headings, brand, prices | **Bricolage Grotesque** | 600, 700 |
| Body, buttons, forms | **Figtree** | 400, 500, 600 |
| Sinhala / Tamil text (later) | **Noto Sans Sinhala / Noto Sans Tamil** | 400, 600 |

Load fonts with `next/font/google` in `app/layout.js` (this replaces the default Geist fonts).

Type scale (mobile → desktop):

| Style | Size | Font | Use |
|---|---|---|---|
| Display | 36px → 56px, weight 700, tight line-height (1.05) | Bricolage | Hero headline only |
| H1 | 28px → 36px, 700 | Bricolage | Page titles |
| H2 | 22px → 26px, 600 | Bricolage | Section titles |
| H3 | 18px, 600 | Bricolage | Card titles, sweet names |
| Body | 16px, 400, line-height 1.55 | Figtree | Paragraphs |
| Small | 14px, 500 | Figtree | Helper text, chips |
| Price | 18px, 700 | Bricolage | Always shown as `Rs. 1,250` |

Rules:
- Sentence case everywhere ("Browse sweets", not "BROWSE SWEETS").
- No all-caps labels and no small labels above headings.
- Don't colour or italicise a single word in a headline.
- Keep paragraphs under about 70 characters wide (`max-w-prose`).

## 4. Spacing, shape and shadow

- Spacing uses Tailwind steps: 4, 8, 12, 16, 24, 32, 48px. Page side padding: 16px on mobile, 32px on desktop.
- Content max width: 1200px, centred.
- Corner radius by importance (not one radius for everything):
  - Buttons and chips: fully rounded (pill)
  - Product cards and panels: 20px
  - Inputs and small boxes: 12px
  - Images inside cards: 16px
- Shadow: only on cards and the floating cart button: `0 2px 0 rgba(58,35,20,0.08)` (a short,
  warm "sitting on the counter" shadow). No big blurry shadows.
- Borders: 1px Husk at 30% opacity.

## 5. Layout

Mobile first. Design for a 375px-wide phone, then widen.

**Landing page**
```
[ Header: Golden Crumbs logo ........ cart ]
[ Hero: big headline + one food photo      ]
[ "Browse sweets" button                   ]
[== Earliest bake date (Banana Leaf band) =]
[  Order today for delivery from Sat, 8 Nov ]
[==========================================]
[ How it works: Order → Postage confirmed → ]
[ Pay by bank transfer → Baked and posted   ]
[ Featured sweets (scroll sideways)         ]
[ Footer                                    ]
```

**Menu grid:** 2 columns on phones, 3 on tablets, 4 on desktop. Category tabs scroll
sideways on mobile. The search bar sits above the tabs.

**Checkout:** one column on mobile. On desktop, the form is on the left and a sticky order summary is on the right.

**Admin:** a simple top tab bar (Orders, Sweets, Baking list, Settings). Tables become stacked cards on mobile.

Alignment: text is left-aligned everywhere. Only the hero headline and empty states are centred.

## 6. Components

**Buttons**
- Primary: Kithul Gold background, Jaggery text, pill, min height 48px (easy to tap).
- Secondary: white background, Jaggery text, 1px Jaggery border.
- Danger: white background, Chili text and border (Cancel, Hide).
- Disabled: 40% opacity, and always show *why* it's disabled in small text nearby.
- Button text says exactly what happens: "Add to cart", "Place order", "Mark as paid".
  No arrows (→) in button text.

**Product card**
- Square photo (1:1), sweet name (H3), price, then "Stays fresh 5 days" (Husk) if set.
- Quantity stepper (– 1 +) + "Add to cart". There are no stock or "sold out" labels.
- The whole card is tappable and opens the item page. Buttons inside don't trigger that.

**Chips:** small pill, 14px text.
- Allergens: white with Husk border, e.g. "Contains nuts".
- Freshness: white with Banana Leaf border, e.g. "Stays fresh 5 days".

**Quantity stepper:** pill, 44px tall (easy to tap), – and + buttons with the number in the middle. Minimum 1, maximum 99.

**Inputs:** white, 12px radius, 48px tall, label above (not placeholder-only), error text below in Chili.

**Needed-by date picker (checkout):** a normal date input. Dates before the earliest bake date
are disabled, with helper text: "Earliest date: Sat, 8 Nov".

**Postage note:** a small Rice Flour box with Husk text wherever a total is shown before postage is known:
"Postage depends on your location. We'll add it and send you the final total."

**Payment box (My Orders, when awaiting payment):** white card with a 2px Kithul Gold border.
Shows sweets total, postage, **amount to pay** (Price style), bank details, the order number as
the payment reference, and a "Send payment slip on WhatsApp" button.

**Tracking box (My Orders, when dispatched):** courier name and tracking number, with the
number easy to copy.

**Order progress tracker:** horizontal on desktop, vertical on mobile.
Placed → Awaiting payment → Paid → Baking → Dispatched → Delivered.
Done steps are Banana Leaf, the current step is Kithul Gold, upcoming steps are Husk.
Cancelled is shown as a Chili banner instead.

**Floating cart button:** Jaggery circle, bottom-right, 56px, white cart icon, Kithul Gold
count badge. Hidden on the cart and checkout pages.

**Banners:** full width, below the header.
- Orders paused: Jaggery background, white text: "We're not taking new orders right now. Please check back soon."

## 7. Images

- Real photos of the sweets, warm natural light, on plain or banana-leaf backgrounds.
- Always use `next/image`, square crop for cards, with a Rice Flour placeholder while loading.
- If a sweet has no photo, show a plain Rice Flour square with the sweet's first letter in Husk.

## 8. Motion

Keep it almost still. Only:
- Cart badge does one small bounce when an item is added.
- Steppers and the progress tracker change instantly with a short 150ms fade.
- New order highlight in admin (soft Kithul Gold flash).
Respect `prefers-reduced-motion`. No fade-in-on-scroll effects.

## 9. Writing style

- Friendly, short, plain words, as if the baker is talking.
- Say what the customer gets, e.g. "Baked fresh for your order", "Posted to your door".
- Errors say what happened and what to do: "Please choose a date at least 3 days from today,
  so we can bake and post it in time."
- Empty states invite action: "Your cart is empty. Browse sweets to get started."
- Prices: `Rs. 1,250` (comma for thousands, no decimals).
- Dates: "Sat, 14 Nov". No delivery times are shown anywhere.

## 10. Accessibility checklist

- Text contrast at least 4.5:1 (the colour rules above already meet this).
- Visible keyboard focus: 2px Jaggery outline with 2px offset.
- Tap targets at least 44px.
- Every image has alt text (the sweet's name).
- Don't rely on colour alone. Statuses also use words.

## 11. Tailwind tokens

These live in `app/globals.css` (added in Step 1), so they work as Tailwind classes:

| Token | Tailwind class examples |
|---|---|
| Colours | `bg-gold`, `text-jaggery`, `bg-leaf`, `bg-rice`, `bg-coconut`, `text-husk`, `text-chili`, `border-husk/30` |
| Fonts | `font-display` (Bricolage Grotesque), `font-sans` (Figtree, the default) |
| Radius | `rounded-card` (20px), `rounded-input` (12px), `rounded-full` (pills) |
| Shadow | `shadow-counter` |
| Motion | `animate-cart-bounce` (always pair with `motion-reduce:animate-none`) |

Shared layout helper: wrap page content in `components/layout/Container.js` for the max width
and side padding, instead of repeating those classes.
