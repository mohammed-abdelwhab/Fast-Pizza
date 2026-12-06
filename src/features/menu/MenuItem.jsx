import { useDispatch, useSelector } from "react-redux";
import QuantityStepper from "../cart/QuantityStepper";
import { formatCurrency } from "../../utils/helpers";
import { addItem, removeItem, getCurrentQuantityById } from "../cart/cartSlice";

function MenuItem({ pizza }) {
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;
  const dispatch = useDispatch();
  const quantity = useSelector(getCurrentQuantityById(id));

  function handleAdd() {
    dispatch(addItem({ pizzaId: id, name, unitPrice, imageUrl, quantity: 1 }));
  }

  return (
    <li className="group flex flex-col overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-square w-full overflow-hidden bg-surface-container">
        <img
          src={imageUrl}
          alt={name}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
            soldOut ? "grayscale" : ""
          }`}
        />
        {soldOut && (
          <div className="absolute inset-0 flex items-center justify-center bg-inverse-surface/65">
            <span className="rounded-full bg-inverse-surface px-3.5 py-1.5 font-label-caps text-label-caps uppercase text-inverse-on-surface shadow-md">
              Sold out
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-space-md p-space-md">
        <div className="flex min-w-0 flex-col gap-space-xs">
          <h3 className="truncate font-headline-sm text-headline-sm text-on-surface">
            {name}
          </h3>
          <p className="line-clamp-2 font-body-sm text-body-sm text-on-surface-variant">
            {ingredients.join(", ")}
          </p>
        </div>

        <div className="flex flex-col gap-space-sm pt-space-xs md:flex-row md:items-center md:justify-between">
          <span
            className={`font-price-tabular text-price-tabular tabular-nums ${
              soldOut ? "text-outline" : "text-on-surface"
            }`}
          >
            {formatCurrency(unitPrice)}
          </span>

          {soldOut ? (
            <button
              disabled
              className="w-full cursor-not-allowed rounded-full bg-surface-container-high px-4 py-2 font-label-base text-label-base text-outline md:w-auto"
            >
              Unavailable
            </button>
          ) : quantity > 0 ? (
            <QuantityStepper
              pizzaId={id}
              quantity={quantity}
              onDelete={() => dispatch(removeItem(id))}
              className="w-full md:w-auto"
            />
          ) : (
            <button
              onClick={handleAdd}
              className="w-full whitespace-nowrap rounded-full bg-primary px-4 py-2 font-label-base text-label-base text-on-primary shadow-sm transition-all hover:bg-primary-container focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 active:scale-95 md:w-auto"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </li>
  );
}

export default MenuItem;
