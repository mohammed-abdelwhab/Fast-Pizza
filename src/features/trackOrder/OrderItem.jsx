import { formatCurrency } from "../../utils/helpers";

// item:      the order data comming from the api
// menuData:  the imageUrl and ingredients loaded from the fetcher hook from  "/menu"

function OrderItem({ item, isLoadingMenuData, menuData }) {
  const { quantity, name, totalPrice } = item;

  return (
    <li className="flex gap-space-md rounded-2xl bg-surface-container-low p-space-md">
      {/** menu image or icon if no image */}
      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-surface-container sm:h-24 sm:w-24">
        {menuData?.imageUrl ? (
          <img
            src={menuData.imageUrl}
            alt={name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="material-symbols-outlined text-[28px] text-outline">
            local_pizza
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-space-sm">
          <h3 className="font-headline-sm text-headline-sm text-on-surface">
            {quantity}&times; {name}
          </h3>
          <span className="shrink-0 font-price-tabular text-price-tabular tabular-nums text-on-surface">
            {formatCurrency(totalPrice)}
          </span>
        </div>

        {/* Ingredients: pulsing bar while loading, text when we have it */}
        {isLoadingMenuData ? (
          <div className="mt-2 h-4 w-3/4 animate-pulse rounded bg-surface-container" />
        ) : (
          menuData?.ingredients && (
            <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
              {menuData.ingredients.join(", ")}
            </p>
          )
        )}
      </div>
    </li>
  );
}

export default OrderItem;
