import { formatDate } from "../../utils/helpers";

// Icon style that fills the Material Symbols glyph
const filled = { fontVariationSettings: "'FILL' 1" };

// API status -> text shown in the badge (unknown statuses fall back to the raw value)
const STATUS_LABELS = {
  preparing: "Preparing",
  delivered: "delivered",
};

// minutesLeft comes from the parent (Order.jsx), which keeps it live
function OrderStatusCard({ order, minutesLeft, className = "" }) {
  const { id, status, priority, estimatedDelivery } = order;

  const isDelivered = status === STATUS_LABELS.delivered;

  // Three cases for the headline:
  // 1) the API says delivered, 2) time is left, 3) time is up but the API hasn't switched the status yet

  let headline;
  if (isDelivered) {
    headline = "Your order has been delivered";
  } else if (minutesLeft >= 0) {
    headline = `Only ${minutesLeft} ${minutesLeft === 1 ? "minute" : "minutes"} left`;
  } else {
    headline = "Order should have arrived";
  }

  return (
    <section
      className={`flex flex-col gap-space-md rounded-2xl bg-surface-container-lowest p-space-md shadow-sm sm:p-space-xl ${className}`}
    >
      <span className="font-label-caps text-label-caps uppercase tracking-widest text-outline">
        Order tracking
      </span>

      <div className="flex flex-wrap items-center justify-between gap-space-sm">
        <h1 className="font-headline-lg text-headline-lg-mobile text-on-surface sm:text-headline-lg">
          Order #{id}
        </h1>

        <div className="flex flex-wrap items-center gap-space-sm">
          {priority && (
            <span className="inline-flex items-center gap-1 rounded-full bg-secondary-container px-3 py-1 font-label-caps text-label-caps uppercase text-on-secondary-container">
              <span
                className="material-symbols-outlined text-[14px]"
                style={filled}
              >
                bolt
              </span>
              Priority
            </span>
          )}
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-label-caps text-label-caps uppercase ${
              isDelivered
                ? "bg-surface-container-high text-on-surface"
                : "bg-tertiary text-on-tertiary"
            }`}
          >
            {!isDelivered && (
              <span className="h-2 w-2 animate-pulse rounded-full bg-on-tertiary" />
            )}
            {STATUS_LABELS[status] ?? status}
          </span>
        </div>
      </div>

      {/* Time-left box */}
      <div className="flex items-center gap-space-md rounded-xl bg-surface-container-low p-space-md">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-on-primary ${
            isDelivered ? "bg-tertiary" : "bg-primary"
          }`}
        >
          <span
            className="material-symbols-outlined text-[26px]"
            style={filled}
          >
            {isDelivered ? "check_circle" : "local_fire_department"}
          </span>
        </div>
        <div className="min-w-0">
          <p className="font-headline-sm text-headline-sm text-on-surface">
            {headline}
          </p>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Estimated delivery:{" "}
            <span className="font-label-base text-on-surface">
              {formatDate(estimatedDelivery)}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

export default OrderStatusCard;
