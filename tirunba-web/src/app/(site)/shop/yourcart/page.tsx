import { DetailBackNav } from "@/design-system/top-navigation";
import { PRODUCTS } from "@/lib/mock-data";
import { getProductCheckoutUrl } from "@/lib/shop-product-utils";

const CART_ITEMS = [
  { product: PRODUCTS[0], qty: 1 },
  { product: PRODUCTS[3], qty: 2 },
  { product: PRODUCTS[8], qty: 1 },
].filter((row) => Boolean(row.product));

const currency = "ETB";

function formatMoney(v: number) {
  return `${currency} ${v.toLocaleString()}`;
}

export default function YourCartPage() {
  const subtotal = CART_ITEMS.reduce((sum, row) => sum + row.product.price * row.qty, 0);
  const serviceFee = Math.round(subtotal * 0.02);
  const total = subtotal + serviceFee;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <DetailBackNav href="/shop" label="Shop" />

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h1 className="mb-4 text-[20px] font-semibold text-[#012730]">Your Cart</h1>
          <div className="flex flex-col gap-4">
            {CART_ITEMS.map(({ product, qty }) => (
              <div key={product.id} className="bg-white border border-[#e7e7e7] rounded-[16px] p-5 flex gap-4 items-start">
                <div className={`${product.imageColor} size-12 rounded-[10px] shrink-0`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-[15px] font-semibold text-[#012730]">{product.name}</h2>
                    <span className="text-[12px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap bg-[#eef7ec] text-[#50ac40]">
                      Qty {qty}
                    </span>
                  </div>
                  <p className="text-[13px] text-[#5b7575]">{product.seller}</p>
                  <p className="text-[12px] text-[#5b7575] mt-1">
                    Unit {formatMoney(product.price)} · Line total {formatMoney(product.price * qty)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside>
          <h2 className="mb-4 text-[20px] font-semibold text-[#012730]">Summary</h2>
          <div className="bg-white border border-[#e7e7e7] rounded-[16px] p-5">
            <div className="space-y-2 text-[14px] text-[#5b7575]">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>{formatMoney(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Service fee</span>
                <span>{formatMoney(serviceFee)}</span>
              </div>
              <div className="mt-2 border-t border-[#e7e7e7] pt-2 flex items-center justify-between text-[#012730] font-semibold">
                <span>Total</span>
                <span>{formatMoney(total)}</span>
              </div>
            </div>

            <a
              href={getProductCheckoutUrl(CART_ITEMS[0].product)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-[10px] bg-[#50ac40] text-[14px] font-semibold text-white hover:bg-[#408a32] transition-colors"
            >
              Checkout
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
