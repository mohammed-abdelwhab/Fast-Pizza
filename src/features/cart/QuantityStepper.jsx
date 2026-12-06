import { useDispatch } from "react-redux";
import { decQuantity, incQuantity } from "./cartSlice";

const base =
  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:cursor-not-allowed disabled:opacity-40";

const styles = {
  // menu card: coloured buttons, optional trash inside the bar
  card: {
    wrapper: "justify-between gap-1.5",
    qty: "w-5",
    dec: "bg-surface-container-high text-on-surface enabled:hover:bg-surface-container-highest",
    inc: "bg-primary text-on-primary enabled:hover:bg-primary-container",
    icon: "text-[18px]",
  },
  // cart row: white buttons inside a soft pill
  pill: {
    wrapper: "gap-1.5 rounded-full bg-surface-container-low p-1",
    qty: "w-6",
    dec: "bg-surface-container-lowest text-on-surface shadow-sm enabled:hover:bg-primary enabled:hover:text-on-primary",
    inc: "bg-surface-container-lowest text-on-surface shadow-sm enabled:hover:bg-primary enabled:hover:text-on-primary",
    icon: "text-[16px]",
  },
};

function QuantityStepper({
  pizzaId,
  quantity,
  onDelete,
  variant = "card",
  className = "",
}) {
  const dispatch = useDispatch();
  const s = styles[variant];

  return (
    <div className={`flex items-center ${s.wrapper} ${className}`}>
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={quantity <= 1}
        onClick={() => dispatch(decQuantity(pizzaId))}
        className={`${base} ${s.dec}`}
      >
        <span className={`material-symbols-outlined ${s.icon}`}>remove</span>
      </button>

      <span
        aria-live="polite"
        className={`${s.qty} text-center font-price-tabular text-price-tabular tabular-nums text-on-surface`}
      >
        {quantity}
      </span>

      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => dispatch(incQuantity(pizzaId))}
        className={`${base} ${s.inc}`}
      >
        <span className={`material-symbols-outlined ${s.icon}`}>add</span>
      </button>

      {onDelete && (
        <button
          type="button"
          aria-label="Remove from cart"
          onClick={onDelete}
          className={`${base} bg-surface-container-low text-on-surface-variant hover:bg-error-container hover:text-on-error-container`}
        >
          <span className="material-symbols-outlined text-[18px]">delete</span>
        </button>
      )}
    </div>
  );
}

export default QuantityStepper;
