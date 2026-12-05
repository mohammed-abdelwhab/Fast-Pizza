import { useDispatch, useSelector } from "react-redux";
import { useActionData } from "react-router-dom";
import { getCart } from "../cart/cartSlice";
import { fetchAddress } from "../user/userSlice";
import { PRIORITY_PERCENT } from "../../utils/constants";

//* Class strings reused by the three inputs
const labelClass =
  "flex items-center justify-between font-label-base text-label-base text-on-surface";
const hintClass = "font-label-caps text-label-caps uppercase text-outline";
const iconClass =
  "material-symbols-outlined pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[20px] text-outline";
const inputClass =
  "h-12 w-full rounded-xl bg-surface-container-low pl-11 font-body-base text-body-base text-on-surface transition-all placeholder:text-outline focus:bg-surface-container-lowest focus:shadow-md focus:outline-none disabled:cursor-not-allowed disabled:opacity-60";

function OrderFormFields({ withPriority, onPriorityChange }) {
  const dispatch = useDispatch();
  const {
    userName,
    address,
    position,
    status,
    error: errorLocation,
  } = useSelector((state) => state.user);
  const cart = useSelector(getCart);

  // what the route's action returned (validation errors)
  const formErrors = useActionData();

  const isLoadingLocation = status === "loading";
  const hasPosition = Boolean(position.latitude && position.longitude);

  return (
    <>
      {/* Full name */}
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
            required
            className={`${inputClass} pr-4`}
          />
        </div>
      </div>

      {/* Phone */}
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
            placeholder="11 valid numbers"
            required
            className={`${inputClass} pr-4 ${
              formErrors?.phoneErr ? "ring-2 ring-error/50" : ""
            }`}
          />
        </div>
        {formErrors?.phoneErr && (
          <p className="font-body-sm text-body-sm text-error">
            {formErrors.phoneErr}
          </p>
        )}
      </div>

      {/* Address + Get Position */}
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
          <input
            key={address}
            id="address"
            name="address"
            type="text"
            defaultValue={address}
            placeholder="Street address, apt, or suite"
            disabled={isLoadingLocation}
            required
            className={`${inputClass} pr-36`}
          />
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
        {errorLocation && (
          <p className="font-body-sm text-body-sm text-error">
            {errorLocation}
          </p>
        )}
      </div>

      {/* Priority checkbox card */}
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

      {/* Hidden inputs (cart object && position coords): the action reads these from the form data */}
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
