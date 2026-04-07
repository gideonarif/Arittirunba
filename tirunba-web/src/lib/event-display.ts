/** Shared formatting for event cards (Figma ArifEvents + listing). */
export function formatEventDisplayDate(isoDate: string) {
  const d = new Date(`${isoDate}T12:00:00`);
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export type EventPriceTier = { amount: number; label: string };

/** Derive 3 display tiers from a single list price (Figma featured card). Null = free event. */
export function eventPriceTiers(price: number): EventPriceTier[] | null {
  if (price === 0) return null;
  return [
    { amount: Math.round(price * 0.75), label: "Early Bird" },
    { amount: price, label: "Standard" },
    { amount: Math.round(price * 1.25), label: "Premium" },
  ];
}
