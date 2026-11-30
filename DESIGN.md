# Golden Crumbs – Design System

Every page must follow this file. If something isn't covered here, pick the option
closest to these rules and keep it simple.

## 1. The idea

Golden Crumbs is a Sri Lankan home bakery that **bakes every order fresh and sends it by
post or courier**. The look comes from the bakery's own world:
**kithul jaggery, banana leaves, golden fried sweets and a clean rice-flour counter.**

- Colours follow the **70-20-10 rule**: 70% cream, 20% chocolate, 10% gold.
  Big food photos do most of the talking.
- Customers are mostly on **phones**. Clarity beats decoration.
- The memorable thing is the **big photos**: a brownie photo in the hero and one photo per
  "How it works" step. Everything else stays calm and simple.

## 2. Colours (70-20-10)

| Share | Name | Hex | Use for |
|---|---|---|---|
| 70% | Cream | `#F7EFE3` | Page background |
| 70% | Coconut | `#FFFBF5` | Cards, inputs, modals (a lighter cream) |
| 70% | Rice Flour | `#EFE4D3` | Quiet panels, image placeholders |
| 20% | Jaggery (chocolate) | `#3B2418` | Text, header, footer, "How it works" rows, floating cart button |
| 20% | Husk | `#736354` | Secondary text, placeholders, borders (at 30% opacity) |
| 10% | Kithul Gold | `#D9A441` | Primary buttons, cart badge, active tab, current step, bake-date band, step numbers |
| 10% | Deep Gold | `#8A6418` | Gold-coloured **text** on cream (links) |
| status | Banana Leaf | `#2F5D3A` | Success, completed steps, "Delivered" |
| status | Chili | `#B8392B` | Errors, Cancel and "Cancelled" only |

Rules:
- Keep the balance: about 70% cream, 20% chocolate, 10% gold on every page.
  Gold is for things to tap or notice. Never use it for large backgrounds.
- Text on **Kithul Gold** is always **Jaggery**, never white (white fails contrast).
- Never use Kithul Gold for small text on cream; use Deep Gold instead.
- Text on **Jaggery**, **Banana Leaf** and **Chili** is Cream or white.
- Banana Leaf and Chili only appear in status messages.
- No gradients. Use flat colours.
- Printing switches to black on white (set in `globals.css`).

## 3. Typography

| Role | Font (Google Fonts) | Weights |
|---|---|---|
| Headings, brand, prices | **Schibsted Grotesk** | 600, 700 |
| Body, buttons, forms | **Figtree** | 400, 500, 600 |
| Sinhala / Tamil text (later) | **Noto Sans Sinhala / Noto Sans Tamil** | 400, 600 |

Load fonts with `next/font/google` in `app/layout.js` (this replaces the default Geist fonts).

Type scale (mobile → desktop):

| Style | Size | Font | Use |
|---|---|---|---|
| Display | 36px → 64px, weight 700, tight line-height (1.05), tight tracking | Schibsted | Hero headline only |
| H1 | 28px → 36px, 700 | Schibsted | Page titles |
| H2 | 22px → 26px, 600 | Schibsted | Section titles |
| H3 | 18px, 600 | Schibsted | Card titles, sweet names |
| Body | 16px, 400, line-height 1.55 | Figtree | Paragraphs |
| Small | 14px, 500 | Figtree | Helper text, chips |
| Price | 18px, 700 | Schibsted | Always shown as `Rs. 1,250` |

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
- Shadow: only on cards and the floating cart button: a 1px hairline ring
  `0 0 0 1px rgba(59,36,24,0.10)` (a faint chocolate edge) instead of a drop shadow. No big blurry shadows.
- Generous space is part of the look: home sections use 80–112px of vertical padding.
- Don't box everything in cards. Use cards for things you can tap (sweets, orders);
  use open layouts with a gold top rule for plain information (e.g. "How it works").
- Borders: 1px Husk at 30% opacity.

## 5. Layout

Mobile first. Design for a 375px-wide phone, then widen.

**Landing page**
```
[ Header (chocolate): Golden Crumbs logo ........ login ]
[ Hero: "Sweets, baked fresh for your order" | big brownie photo ]
[ How it works (chocolate section):                     ]
[   1  Place your order        | photo: sweets chosen   ]
[   photo: baking in the oven  | 2  Baked fresh         ]
[   3  Packed and posted       | photo: parcel wrapped  ]
[ Featured sweets (scroll sideways on phones)           ]
[ Footer (chocolate)                                    ]
```
On phones each step shows its photo above the text. Photos live in `public/hero.jpg` and
`public/steps/` (order.jpg, baking.jpg, parcel.jpg); until added, a placeholder box shows.

**Menu stage:** a carousel. The selected sweet's photo sits big at the bottom centre, cut off
by the bottom edge; the previous and next sweets peek in from the left and right edges (click
one to switch); the rest wait off-screen. The sweet's name is a giant one-line uppercase title,
with the price, "Add [name] to cart" and "Full details" under it. Previous / next buttons
(name + round arrow) sit at each side. Switch with those, the arrow keys, a swipe, or a side photo.
Switching: photos glide to their new places (0.9s), the stage colour fades, and the title letters
rise in from a blur one after another (drop from above when going back). A photo that wraps
from one side to the other appears in place instead of flying across.
With "reduce motion" turned on, everything switches instantly. No autoplay.
Best with cut-out photos (PNG, no background).
The stage colour is picked per sweet in admin from a fixed list in `lib/stageColors.js`
(Chocolate, Caramel, Cream, Gold, Berry, Pistachio), each with its own readable text colour.
Search with a filter button sits above; the filter button shows the category tabs.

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

**Payment box (My Orders, when awaiting payment):** Coconut card with a 2px Kithul Gold border.
Shows sweets total, postage, **amount to pay** (Price style), bank details, the order number as
the payment reference, and a "Send payment slip on WhatsApp" button.

**Tracking box (My Orders, when dispatched):** courier name and tracking number, with the
number easy to copy.

**Order progress tracker:** horizontal on desktop, vertical on mobile.
Placed → Awaiting payment → Paid → Baking → Dispatched → Delivered.
Done steps are Banana Leaf, the current step is Kithul Gold, upcoming steps are Husk.
Cancelled is shown as a Chili banner instead.

**Floating cart button:** Jaggery circle, bottom-right, 56px, Cream cart icon, Kithul Gold
count badge. Hidden on the cart and checkout pages.

**Banners:** full width, below the header.
- Orders paused: Jaggery background, white text: "We're not taking new orders right now. Please check back soon."

## 7. Images

- Real photos of the sweets, warm natural light, on light wood, linen or banana-leaf backgrounds.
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
| Colours | `bg-cream`, `bg-coconut`, `bg-jaggery`, `text-cream`, `text-jaggery`, `bg-gold`, `text-gold-deep`, `bg-leaf`, `bg-rice`, `bg-coconut`, `text-husk`, `text-chili`, `border-husk/30` |
| Fonts | `font-display` (Schibsted Grotesk), `font-sans` (Figtree, the default) |
| Radius | `rounded-card` (20px), `rounded-input` (12px), `rounded-full` (pills) |
| Shadow | `shadow-counter` |
| Motion | `animate-cart-bounce` (always pair with `motion-reduce:animate-none`) |

Shared layout helper: wrap page content in `components/layout/Container.js` for the max width
and side padding, instead of repeating those classes.
