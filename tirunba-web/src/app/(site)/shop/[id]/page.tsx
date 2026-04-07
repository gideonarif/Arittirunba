"use client";
import { PRODUCTS } from "@/lib/mock-data";
import { bundleDetailHeroSrc } from "@/lib/shop-product-utils";
import { notFound } from "next/navigation";
import { useState } from "react";
import { DetailBackNav } from "@/design-system/top-navigation";

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = PRODUCTS.find(p => p.id === params.id);
  const [qty, setQty] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  if (!product) notFound();
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
  const bundleIngredients = product.bundleIngredients ?? [];
  const showBundleHero = Boolean(product.bundleImageSeed || product.bundleCardAsset || product.bundleDetailAsset);

  return (
    <div className="bg-[#f9f9f9]/50 min-h-screen">
      <DetailBackNav href="/shop" label="Shop" />
      <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
        {/* Image */}
        {showBundleHero ? (
          <div className="relative min-h-[400px] overflow-hidden rounded-[24px] bg-[#f2f2f2]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={bundleDetailHeroSrc(product)}
              alt=""
              className="absolute inset-0 size-full object-cover"
            />
            {product.badge && <span className="absolute left-5 top-5 z-[1] rounded-full bg-[#50ac40] px-3 py-1 text-[13px] font-semibold text-white">{product.badge}</span>}
            {discount > 0 && <span className="absolute right-5 top-5 z-[1] rounded-full bg-[#d00416] px-3 py-1 text-[13px] font-semibold text-white">−{discount}%</span>}
          </div>
        ) : (
          <div className={`${product.imageColor} rounded-[24px] min-h-[400px] relative`}>
            {product.badge && <span className="absolute top-5 left-5 text-[13px] font-semibold bg-[#50ac40] text-white px-3 py-1 rounded-full">{product.badge}</span>}
            {discount > 0 && <span className="absolute top-5 right-5 text-[13px] font-semibold bg-[#d00416] text-white px-3 py-1 rounded-full">−{discount}%</span>}
          </div>
        )}

        {/* Info */}
        <div className="flex flex-col gap-5">
          <div>
            <span className="text-[12px] font-semibold text-[#3fa8be]">{product.category}</span>
            <h1 className="text-[28px] font-bold text-[#012730] leading-[36px] mt-1">{product.name}</h1>
            <p className="text-[15px] text-[#5b7575] mt-1">by {product.seller}</p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex text-[#dfb400] text-[18px]">{"★".repeat(Math.floor(product.rating))}{"☆".repeat(5 - Math.floor(product.rating))}</div>
            <span className="text-[15px] font-semibold text-[#012730]">{product.rating}</span>
            <span className="text-[14px] text-[#5b7575]">({product.reviews} reviews)</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[32px] font-bold text-[#012730]">ETB {product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <>
                <span className="text-[18px] text-[#5b7575] line-through">ETB {product.originalPrice.toLocaleString()}</span>
                <span className="text-[14px] font-semibold bg-[#fbe6e8] text-[#d00416] px-2 py-0.5 rounded-full">−{discount}%</span>
              </>
            )}
          </div>

          <p className="text-[15px] text-[#5b7575] leading-[26px]">{product.description}</p>

          {bundleIngredients.length > 0 ? (
            <section className="rounded-2xl border border-[#e7e7e7] bg-white px-5 py-4 shadow-sm" aria-labelledby="bundle-ingredients-heading">
              <h2 id="bundle-ingredients-heading" className="text-[17px] font-semibold text-[#012730]">
                Ingredients in this bundle
              </h2>
              <p className="mt-1 text-[13px] leading-snug text-[#5b7575]">
                Everything included to shop and prepare this meal at home (weights are approximate).
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-[#012730]">
                {bundleIngredients.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>
          ) : null}

          <div className="flex items-center gap-4 py-4 border-y border-[#e7e7e7]">
            <div className="flex items-center gap-3">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="size-10 border border-[#e7e7e7] rounded-full hover:border-[#50ac40] transition-colors flex items-center justify-center text-[20px]">−</button>
              <span className="text-[18px] font-semibold text-[#012730] w-8 text-center">{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="size-10 border border-[#e7e7e7] rounded-full hover:border-[#50ac40] transition-colors flex items-center justify-center text-[20px]">+</button>
            </div>
            <span className="text-[14px] text-[#5b7575]">{product.stock} in stock</span>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setAddedToCart(true)} className={`flex-1 h-12 font-semibold text-[16px] rounded-[10px] transition-colors ${addedToCart ? "bg-[#eef7ec] text-[#50ac40] border border-[#50ac40]" : "bg-[#50ac40] hover:bg-[#408a32] text-white"}`}>
              {addedToCart ? "✓ Added to Cart" : "Add to Cart"}
            </button>
            <button className="flex-1 h-12 border border-[#e7e7e7] hover:border-[#50ac40] text-[#012730] font-semibold text-[16px] rounded-[10px] transition-colors">Buy Now</button>
          </div>

          <div className="flex gap-2 flex-wrap">
            {product.tags.map(t => <span key={t} className="text-[12px] text-[#3fa8be] bg-[#e7f5ff] px-2.5 py-1 rounded-full">#{t}</span>)}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
