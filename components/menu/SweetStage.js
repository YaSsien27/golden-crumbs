"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef } from "react";
import ProductImage from "@/components/products/ProductImage";
import AddToCartControls from "@/components/products/AddToCartControls";
import ArrowLeftIcon from "@/components/icons/ArrowLeftIcon";
import { formatPrice } from "@/lib/format";

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const SWIPE_DISTANCE = 50;

// Where each photo sits inside the photo area, by its distance from the selected sweet:
// 0 = big at the bottom centre (cut off by the bottom edge),
// ±1 = peeking in from the left / right edge, further = waiting off-screen.
// cqw / cqh are % of the photo area's width / height, so the photos always fit under the text.
function slotStyle(distance) {
  if (distance === 0) {
    return {
      left: "50%",
      bottom: "0%",
      width: "min(70cqw, 460px, 112cqh)",
      transform: "translate(-50%, 12%)",
      opacity: 1,
      zIndex: 1,
    };
  }
  const side = Math.sign(distance);
  if (Math.abs(distance) === 1) {
    return {
      left: side < 0 ? "0%" : "100%",
      bottom: "50%",
      width: "min(28cqw, 240px, 52cqh)",
      transform: `translate(${side < 0 ? "-38%" : "-62%"}, 50%)`,
      opacity: 0.9,
      zIndex: 0,
    };
  }
  return {
    left: side < 0 ? "-30%" : "130%",
    bottom: "50%",
    width: "min(22cqw, 180px, 40cqh)",
    transform: "translate(-50%, 50%)",
    opacity: 0,
    zIndex: 0,
  };
}

// Distance from the selected sweet, wrapped around, e.g. -1 = the one before.
function wrappedDistance(index, current, count) {
  const half = Math.floor(count / 2);
  return ((((index - current) % count) + count + half) % count) - half;
}

// Long names get a smaller giant title so they always fit on one line.
function titleSize(name) {
  const length = Math.max(name.length, 5);
  return `clamp(2.25rem, min(${(110 / length).toFixed(1)}vw, ${Math.round(1000 / length)}px), 9rem)`;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isTypingTarget(element) {
  return element?.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(element?.tagName);
}

// The menu stage: one sweet big at the bottom, its neighbours peeking from the sides,
// and its name as a giant title. Switch with the arrows, the keyboard, a swipe,
// or by clicking a side sweet.
export default function SweetStage({ product, products, onSelect, onNext, onPrevious }) {
  const count = products.length;
  const current = Math.max(0, products.findIndex((item) => item.id === product.id));
  const previous = products[(current - 1 + count) % count];
  const next = products[(current + 1) % count];

  const titleRef = useRef(null);
  const statusRef = useRef(null);
  const lastIndexRef = useRef(null);
  const distancesRef = useRef({}); // last distance of each sweet, to spot "wrap-around" jumps
  const generationsRef = useRef({}); // bumping this re-creates a photo in place instead of flying it across
  const touchStartRef = useRef(null);
  const userSwitchRef = useRef(false);

  // Photos that jump from one side to the other (wrap-around) appear in place instead of flying across.
  const distances = {};
  products.forEach((item, index) => {
    const distance = wrappedDistance(index, current, count);
    const before = distancesRef.current[item.id];
    if (before !== undefined && Math.abs(distance - before) > 1) {
      generationsRef.current[item.id] = (generationsRef.current[item.id] ?? 0) + 1;
    }
    distances[item.id] = distance;
  });
  useEffect(() => {
    distancesRef.current = distances;
  });

  // Title letters rise in from a blur, one after another (drop from above when going back).
  useLayoutEffect(() => {
    const before = lastIndexRef.current;
    lastIndexRef.current = current;
    if (before === current || prefersReducedMotion()) return;

    const forward = before === null || wrappedDistance(current, before, count) > 0;
    const offset = forward ? "45%" : "-45%";
    titleRef.current?.querySelectorAll("[data-letter]").forEach((letter, index) =>
      letter.animate(
        [
          { opacity: 0, transform: `translateY(${offset})`, filter: "blur(12px)" },
          { opacity: 1, transform: "none", filter: "blur(0px)" },
        ],
        { duration: 900, delay: index * 50, easing: EASE, fill: "backwards" },
      ),
    );
  }, [current, count]);

  // Tell screen readers about switches the customer made.
  useEffect(() => {
    if (!userSwitchRef.current || !statusRef.current) return;
    userSwitchRef.current = false;
    statusRef.current.textContent = `${product.name}, sweet ${current + 1} of ${count}`;
  }, [product.name, current, count]);

  function goPrevious() {
    userSwitchRef.current = true;
    onPrevious();
  }
  function goNext() {
    userSwitchRef.current = true;
    onNext();
  }
  function goTo(id) {
    userSwitchRef.current = true;
    onSelect(id);
  }

  // Left / right arrow keys switch sweets (not while typing, not with Ctrl/Alt/Cmd).
  useEffect(() => {
    if (count < 2) return;
    function handleKey(event) {
      if (event.altKey || event.ctrlKey || event.metaKey || isTypingTarget(document.activeElement)) return;
      if (event.key === "ArrowRight") goNext();
      if (event.key === "ArrowLeft") goPrevious();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  function handleTouchEnd(event) {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || count < 2) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrevious();
    }
  }

  const sideButtonClass = "flex items-center gap-3 font-display text-lg font-bold md:text-2xl";
  const orbClass =
    "flex size-11 shrink-0 items-center justify-center rounded-full border border-current/50 transition-colors motion-reduce:transition-none";

  return (
    <section
      aria-label="Our sweets"
      onTouchStart={(event) => (touchStartRef.current = { x: event.touches[0].clientX, y: event.touches[0].clientY })}
      onTouchEnd={handleTouchEnd}
      className="flex bg-cream text-jaggery h-[calc(100svh-104px)] min-h-[520px] flex-col overflow-hidden md:h-[calc(100svh-60px)]"
    >
      <p ref={statusRef} aria-live="polite" className="sr-only" />

      {/* Top: giant name, then price + quantity + cart button, then "Full details" */}
      <div className="relative z-10 flex shrink-0 flex-col items-center px-4 pt-6 text-center md:pt-10">
        <h2
          ref={titleRef}
          aria-label={product.name}
          style={{ fontSize: titleSize(product.name) }}
          className="flex font-display leading-none font-bold tracking-tight whitespace-nowrap uppercase"
        >
          {[...product.name.toUpperCase()].map((letter, index) => (
            <span key={`${product.id}-${index}`} data-letter aria-hidden="true" className="inline-block whitespace-pre">
              {letter}
            </span>
          ))}
        </h2>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <p className="font-display text-2xl font-bold whitespace-nowrap">{formatPrice(product.price)}</p>
          <AddToCartControls
            key={product.id}
            product={product}
            layout="row"
            iconOnly
          />
        </div>
        <Link href={`/menu/${product.id}`} className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">
          Full details
        </Link>
      </div>

      {/* Photo area: fills the rest of the screen. Every sweet glides to its slot when the selection changes. */}
      <div style={{ containerType: "size" }} className="relative min-h-0 flex-1">
        {products.map((item) => {
          const distance = distances[item.id];
          const isCenter = distance === 0;
          const isSide = Math.abs(distance) === 1;
          return (
            <button
              key={`${item.id}-${generationsRef.current[item.id] ?? 0}`}
              type="button"
              onClick={() => goTo(item.id)}
              disabled={isCenter}
              tabIndex={isSide ? 0 : -1}
              aria-hidden={!isSide}
              aria-label={`Show ${item.name}`}
              style={{ ...slotStyle(distance), transitionTimingFunction: EASE }}
              className="absolute block transition-[left,bottom,width,transform,opacity] duration-900 starting:opacity-0 disabled:cursor-default motion-reduce:transition-none"
            >
              <ProductImage
                name={item.name}
                imageUrl={item.image_url}
                sizes={isCenter ? "(min-width: 768px) 460px, 70vw" : "240px"}
                letterClass={isCenter ? "text-9xl" : "text-5xl"}
                className="w-full rounded-[2.5rem] shadow-counter"
              />
            </button>
          );
        })}

        {/* Previous / next: round arrow + name, near the bottom on each side */}
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={goPrevious}
              aria-label={`Previous sweet: ${previous.name}`}
              className={`absolute bottom-6 left-3 z-10 md:bottom-10 md:left-8 ${sideButtonClass}`}
            >
              <span aria-hidden="true" className={orbClass}>
                <ArrowLeftIcon className="size-5" />
              </span>
              <span className="hidden max-w-48 truncate lg:inline">{previous.name}</span>
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={`Next sweet: ${next.name}`}
              className={`absolute right-3 bottom-6 z-10 md:right-8 md:bottom-10 ${sideButtonClass}`}
            >
              <span className="hidden max-w-48 truncate lg:inline">{next.name}</span>
              <span aria-hidden="true" className={orbClass}>
                <ArrowLeftIcon className="size-5 rotate-180" />
              </span>
            </button>
          </>
        )}
      </div>
    </section>
  );
}
