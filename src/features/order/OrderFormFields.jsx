import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useActionData } from "react-router-dom";
import { getCart } from "../cart/cartSlice";
import { fetchAddress } from "../user/userSlice";
import { PRIORITY_PERCENT } from "../../utils/constants";

//* Class strings reused by several fields
const labelClass =
  "flex items-center justify-between font-label-base text-label-base text-on-surface";

const hintClass = "font-label-caps text-label-caps uppercase text-outline";

const iconClass =
  "material-symbols-outlined pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[20px] text-outline";

const inputClass =
  "h-12 w-full rounded-xl bg-surface-container-low pl-11 font-body-base text-body-base text-on-surface transition-all placeholder:text-outline focus:bg-surface-container-lowest focus:shadow-md focus:outline-none disabled:cursor-not-allowed disabled:opacity-60";

const errorRingClass = "ring-2 ring-error/50";
const errorTextClass = "font-body-sm text-body-sm text-error";

//* Note: "#checkout-form" is the id of the <Form> in CreateOrder.jsx
function OrderFormFields({ withPriority, onPriorityChange }) {
  const dispatch = useDispatch();
  const {
    userName,
    address,
    position,
    status,
    error: errorLocation, // geolocation failure from the userSlice thunk
  } = useSelector((state) => state.user);
  const cart = useSelector(getCart);

  const formErrors = useActionData();

  useEffect(() => {
    if (!formErrors) return;
    document.querySelector('#checkout-form [aria-invalid="true"]')?.focus();
  }, [formErrors]);

  const isLoadingLocation = status === "loading";
  const hasPosition = Boolean(position.latitude && position.longitude);
  // Show the action's validation message, or else the geolocation failure
  const addressError = formErrors?.addressErr || errorLocation;

  return (
    <>
      {/* Full name (pre-filled with the name given on the home page) */}
      <div className="flex flex-col gap-space-sm">
        <label htmlFor="customer" className={labelClass}>
          <span>Full Name</span>
          <span className={hintClass}>Required</span>
        </label>
        <div className="relative">
          <span className={iconClass}>person</span>
          <input
            id="customer"
            name="customer"
            type="text"
            defaultValue={userName}
            placeholder="e.g. Mohamed Abdelwhab"
            autoComplete="name"
            aria-invalid={Boolean(formErrors?.nameErr)}
            required
            className={`${inputClass} pr-4 ${
              formErrors?.nameErr ? errorRingClass : ""
            }`}
          />
        </div>
        {formErrors?.nameErr && (
          <p className={errorTextClass}>{formErrors.nameErr}</p>
        )}
      </div>

      {/* Phone (Egyptian mobile, validated in createOrderAction) */}
      <div className="flex flex-col gap-space-sm">
        <label htmlFor="phone" className={labelClass}>
          <span>Phone Number</span>
          <span className={hintClass}>For courier updates</span>
        </label>
        <div className="relative">
          <span className={iconClass}>call</span>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            placeholder="e.g. 010xxxxxxxx"
            autoComplete="tel"
            aria-invalid={Boolean(formErrors?.phoneErr)}
            required
            className={`${inputClass} pr-4 ${
              formErrors?.phoneErr ? errorRingClass : ""
            }`}
          />
        </div>
        {formErrors?.phoneErr && (
          <p className={errorTextClass}>{formErrors.phoneErr}</p>
        )}
      </div>

      {/* Address + "Get Position" button */}
      <div className="flex flex-col gap-space-sm">
        <label htmlFor="address" className={labelClass}>
          <span>Delivery Address</span>
          {hasPosition && (
            <span className="font-label-caps text-label-caps uppercase text-tertiary">
              Location locked
            </span>
          )}
        </label>
        <div className="relative">
          <span className={iconClass}>location_on</span>
          {/* defaultValue is only read on mount, and not at all once the user
              has typed. key={address} makes React rebuild the input whenever
              the fetched address changes, so it always shows up.
              aria-invalid uses only the action's error: a failed geolocation
              isn't an invalid value, and must not steal focus. */}
          <input
            key={address}
            id="address"
            name="address"
            type="text"
            defaultValue={address}
            placeholder="Street address, apt, or suite"
            autoComplete="street-address"
            disabled={isLoadingLocation}
            aria-invalid={Boolean(formErrors?.addressErr)}
            required
            className={`${inputClass} pr-36 ${
              formErrors?.addressErr ? errorRingClass : ""
            }`}
          />
          {/* type="button" so it never submits the form */}
          <button
            type="button"
            onClick={() => dispatch(fetchAddress())}
            disabled={isLoadingLocation}
            className="absolute right-1.5 top-1/2 inline-flex h-9 -translate-y-1/2 items-center gap-1.5 rounded-lg bg-primary-fixed px-3.5 font-label-caps text-label-caps uppercase text-on-primary-fixed transition-all hover:bg-primary hover:text-on-primary active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span
              className={`material-symbols-outlined text-[16px] ${
                isLoadingLocation ? "animate-spin" : ""
              }`}
            >
              {isLoadingLocation ? "progress_activity" : "my_location"}
            </span>
            <span>{isLoadingLocation ? "Locating..." : "Get Position"}</span>
          </button>
        </div>
        {addressError && <p className={errorTextClass}>{addressError}</p>}
      </div>

      {/* Priority checkbox card. The real checkbox is visually hidden
          (sr-only) but still works for keyboards and screen readers; the
          styled box next to it mirrors its state. Controlled by the parent:
          checked comes in as a prop, changes go out through onPriorityChange.
          An unchecked checkbox sends nothing; a checked one sends "true". */}
      <label
        htmlFor="priority"
        className="flex cursor-pointer select-none items-start gap-space-md rounded-2xl bg-primary-fixed/40 p-space-md transition-all hover:bg-primary-fixed/60 sm:p-space-lg"
      >
        <div className="shrink-0 pt-0.5">
          <input
            id="priority"
            name="priority"
            type="checkbox"
            value="true"
            checked={withPriority}
            onChange={(e) => onPriorityChange(e.target.checked)}
            className="peer sr-only"
          />
          <div
            className={`flex h-6 w-6 items-center justify-center rounded-lg shadow-sm transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-primary/40 ${
              withPriority
                ? "bg-primary text-on-primary"
                : "bg-surface-container-lowest text-transparent"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">check</span>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-space-xs">
          <div className="flex flex-wrap items-center justify-between gap-space-sm">
            <span className="font-headline-sm text-headline-sm text-on-surface">
              Want to give your order priority?
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-container px-2.5 py-0.5 font-label-caps text-label-caps uppercase text-on-secondary-container">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              {`+${PRIORITY_PERCENT}% Express`}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Get your order prepared and dispatched ahead of the queue for an
            extra {PRIORITY_PERCENT}% of your order total.
          </p>
        </div>
      </label>

      {/* Hidden inputs (cart array && position coords): data the action needs
          that has no visible field. A form can only send strings, so the cart
          is JSON-stringified here and parsed back in the action. */}
      <input type="hidden" name="cart" value={JSON.stringify(cart)} />
      <input
        type="hidden"
        name="position"
        value={
          hasPosition
            ? `lat:${position.latitude}, lng: ${position.longitude}`
            : ""
        }
      />
    </>
  );
}

export default OrderFormFields;
