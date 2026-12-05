import { formatCurrency } from "../../utils/helpers";

function OrderItem({ item, isLoadingMenuData, menuData }) {
  const { quantity, name, totalPrice } = item;
  const imageUrl = menuData.imageUrl;
  const ingredients = menuData.ingredients ?? [];

  return (
    <li className="flex flex-wrap items-center gap-3 rounded-xl border border-stone-200 bg-white p-3 shadow-sm sm:flex-nowrap sm:gap-4 sm:p-4">
      <div className="flex w-14 shrink-0 items-center justify-center sm:w-20">
        <img
          src={imageUrl}
          alt={name}
          decoding="async"
          className="object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.2)]"
        />
      </div>
      <div className="flex-1">
        <p className="font-display text-sm font-semibold text-stone-900">
          {quantity}&times; {name}
        </p>
        {isLoadingMenuData ? (
          <span>loading.....</span>
        ) : (
          <p className="text-sm italic">{ingredients.join(",")}</p>
        )}
      </div>
      <p className="font-display text-xs text-stone-700">
        {formatCurrency(totalPrice)}
      </p>
    </li>
  );
}

export default OrderItem;
