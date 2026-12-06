import { useSelector } from "react-redux";
import { useActionData, useNavigation } from "react-router-dom";
import { formatCurrency } from "../../utils/helpers";
import { getCart, getTotalNum, getTotalPrice } from "../cart/cartSlice";
import { PRIORITY_PERCENT, PRIORITY_RATE } from "../../utils/constants";

function CheckoutSummary({ withPriority }) {
  const cart = useSelector(getCart);
  const totalNum = useSelector(getTotalNum);
  const subtotal = useSelector(getTotalPrice);

  const isSubmitting = useNavigation().state === "submitting";

  const formErrors = useActionData();
  const formError = !isSubmitting ? formErrors?.formErr : null;

  // This is a preview for the user; the order API returns the final priorityPrice.
  const priorityFee = withPriority ? subtotal * PRIORITY_RATE : 0;
  const total = subtotal + priorityFee;

  return (
    <div className="flex flex-col gap-space-lg rounded-2xl bg-surface-container-lowest p-space-md shadow-md sm:p-space-xl">
      {/* Header: section label, title and the number of pizzas */}
      <div className="flex items-center justify-between gap-space-sm">
        <div className="flex flex-col gap-0.5">
          <span className="font-label-caps text-label-caps uppercase text-outline">
            04 / Order Summary
          </span>
          <h2 className="font-headline-md text-headline-md text-on-surface">
            Your Wood-Fired Cart
          </h2>
        </div>
        <span className="shrink-0 rounded-full bg-surface-container-high px-3 py-1 font-label-caps text-label-caps uppercase text-on-surface">
          {totalNum} {totalNum === 1 ? "Item" : "Items"}
        </span>
      </div>

      {/* Line items: thumbnail, "2× Name", unit price and the line total */}
      <ul className="flex flex-col gap-space-sm">
        {cart.map((item) => (
          <li
            key={item.pizzaId}
            className="flex items-center gap-space-md rounded-xl bg-surface-container-low p-space-sm"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-surface-container shadow-sm">
              {/* Fallback icon for items without an image */}
              {item.imageUrl ? (
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="material-symbols-outlined text-[24px] text-outline">
                  local_pizza
                </span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-label-base text-label-base text-on-surface">
                {item.quantity}× {item.name}
              </p>
              <p className="truncate font-body-sm text-body-sm text-on-surface-variant">
                {formatCurrency(item.unitPrice)} each
              </p>
            </div>
            <span className="shrink-0 font-price-tabular text-price-tabular tabular-nums text-on-surface">
              {formatCurrency(item.quantity * item.unitPrice)}
            </span>
          </li>
        ))}
      </ul>

      {/* Cost breakdown: subtotal, priority fee (dimmed when unchecked), total */}
      <div className="flex flex-col gap-space-sm rounded-xl bg-surface-container-low p-space-md">
        <div className="flex items-center justify-between font-body-base text-body-base text-on-surface-variant">
          <span>Subtotal</span>
          <span className="font-price-tabular text-price-tabular tabular-nums text-on-surface">
            {formatCurrency(subtotal)}
          </span>
        </div>

        <div
          className={`flex items-center justify-between font-body-base text-body-base text-on-surface-variant transition-opacity ${
            withPriority ? "" : "opacity-40"
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <span>Priority delivery</span>
            <span className="rounded bg-secondary-fixed px-1.5 py-0.5 font-label-caps text-label-caps text-on-secondary-fixed">
              {`+${PRIORITY_PERCENT}%`}
            </span>
          </span>
          <span className="font-price-tabular text-price-tabular tabular-nums text-primary">
            {formatCurrency(priorityFee)}
          </span>
        </div>

        <div className="my-space-xs h-px bg-outline-variant/40" />

        <div className="flex items-baseline justify-between">
          <span className="font-headline-sm text-headline-sm text-on-surface">
            Total
          </span>
          <span className="font-headline-lg text-headline-lg-mobile tabular-nums text-on-surface sm:text-headline-lg">
            {formatCurrency(total)}
          </span>
        </div>
      </div>

      {/* Form-level error, right above the submit button.
          role="alert" makes screen readers announce it when it appears. */}
      {formError && (
        <div
          role="alert"
          className="flex items-start gap-space-sm rounded-xl bg-error-container p-space-md text-on-error-container"
        >
          <span className="material-symbols-outlined text-[20px]">error</span>
          <p className="font-body-sm text-body-sm">{formError}</p>
        </div>
      )}

      {/* Submit button: lives outside the <Form>, linked to it by id
          (form="checkout-form" matches <Form id="checkout-form">) */}
      <button
        type="submit"
        form="checkout-form"
        disabled={isSubmitting}
        className="flex h-[3.25rem] w-full items-center justify-center gap-space-sm rounded-full bg-primary px-6 font-label-base text-label-base text-on-primary shadow-md transition-all hover:bg-primary-container hover:shadow-lg active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-surface-container-high disabled:text-outline disabled:shadow-none"
      >
        <span className="material-symbols-outlined text-[20px]">bolt</span>
        <span>
          {isSubmitting
            ? "Creating order..."
            : `Order now for ${formatCurrency(total)}`}
        </span>
      </button>
    </div>
  );
}

export default CheckoutSummary;
