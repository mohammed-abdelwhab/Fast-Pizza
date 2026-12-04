import { useState } from "react";
import { useDispatch } from "react-redux";
import QuantityStepper from "./QuantityStepper";
import ConfirmModal from "../../ui/ConfirmModal";
import { formatCurrency } from "../../utils/helpers";
import { removeItem } from "./cartSlice";

function CartItem({ item }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { pizzaId, name, quantity, unitPrice, imageUrl } = item;
  const dispatch = useDispatch();

  return (
    <li className="flex flex-col gap-3 rounded-2xl bg-surface-container-lowest p-4 shadow-sm transition-all duration-200 hover:shadow-md sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      {/* Left: thumbnail + name */}
      <div className="flex min-w-0 items-center gap-4">
        <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-surface-container">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={name}
              decoding="async"
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="material-symbols-outlined text-[28px] text-outline">
              local_pizza
            </span>
          )}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-label-base text-label-base font-bold tabular-nums text-primary">
              {quantity}×
            </span>
            <h2 className="truncate font-headline-sm text-headline-sm text-on-surface">
              {name}
            </h2>
          </div>
          <p className="mt-0.5 truncate font-body-sm text-body-sm text-on-surface-variant">
            <span className="font-price-tabular text-price-tabular tabular-nums text-on-surface">
              {formatCurrency(unitPrice)}
            </span>{" "}
            each
          </p>
        </div>
      </div>

      {/* Right: stepper + line total + delete */}
      <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end sm:gap-4">
        <QuantityStepper variant="pill" pizzaId={pizzaId} quantity={quantity} />

        <span className="min-w-[4rem] text-right font-price-tabular text-price-tabular tabular-nums text-on-surface">
          {formatCurrency(quantity * unitPrice)}
        </span>

        <button
          type="button"
          aria-label="Remove item"
          onClick={() => setIsModalOpen(true)}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-container-low text-on-surface-variant transition-colors hover:bg-error-container hover:text-on-error-container focus:outline-none focus-visible:ring-2 focus-visible:ring-error/40 active:scale-95"
        >
          <span className="material-symbols-outlined text-[18px]">delete</span>
        </button>
      </div>

      <ConfirmModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={() => dispatch(removeItem(pizzaId))}
        title="Remove Item from Cart"
        message="Are you sure you want to remove this pizza?"
        isDestructive={false}
      />
    </li>
  );
}

export default CartItem;
