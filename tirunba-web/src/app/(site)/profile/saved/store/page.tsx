"use client";

import SavedCategoryPageShell from "../_components/SavedCategoryPageShell";
import { SAVED_CART_ITEMS, SavedStoreItemCard } from "../../_components/profile-saved-data";

export default function SavedStorePage() {
  return (
    <SavedCategoryPageShell
      title="Saved Store Items"
      description="Your complete saved products list from the marketplace."
    >
      <section className="rounded-[16px] border border-[#e7e7e7] bg-white p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {SAVED_CART_ITEMS.map((item) => (
            <SavedStoreItemCard key={item.product.id} item={item} />
          ))}
        </div>
      </section>
    </SavedCategoryPageShell>
  );
}
