import { ORDER_STEPS } from "../../data/orderSteps";
import { OUT_FOR_DELIVERY_MINUTES } from "../../utils/constants";

// Positions in ORDER_STEPS
const BAKING = 1;
const EN_ROUTE = 2;

//* The API only says "preparing" or "delivered", so the
//* other steps are an driven here from the minutes left.

function getActiveIndex(status, minutesLeft) {
  if (status === "delivered") return ORDER_STEPS.length; // past the end: all done
  if (minutesLeft > OUT_FOR_DELIVERY_MINUTES) return BAKING;
  return EN_ROUTE; // also covers "time is up but the status hasn't updated yet"
}

// Minutes until the active step ends (shown as "~6 min")
function getTimeHint(index, minutesLeft) {
  if (index === BAKING) return minutesLeft - OUT_FOR_DELIVERY_MINUTES;
  if (index === EN_ROUTE) return minutesLeft;
  return null;
}

const STATE_LABELS = {
  done: "Completed",
  active: "In progress",
  upcoming: "Up next",
};

const STATE_STYLES = {
  done: {
    circle: "bg-tertiary text-on-tertiary",
    tag: "text-tertiary",
    title: "text-on-surface",
  },
  active: {
    circle: "bg-primary text-on-primary ring-4 ring-primary/20",
    tag: "text-primary",
    title: "text-on-surface",
  },
  upcoming: {
    circle: "bg-surface-container-high text-outline",
    tag: "text-outline",
    title: "text-on-surface-variant",
  },
};

function OrderProgressBar({ status, minutesLeft }) {
  const activeIndex = getActiveIndex(status, minutesLeft);
  const isDelivered = status === "delivered";

  return (
    <section className="rounded-2xl bg-surface-container-lowest p-space-md shadow-sm sm:p-space-xl">
      <div className="mb-space-xl flex items-center justify-between gap-space-sm">
        <span className="font-label-caps text-label-caps uppercase tracking-widest text-outline">
          Preparation &amp; delivery progress
        </span>
        <span className="font-label-base text-label-base text-primary">
          {isDelivered
            ? "Completed"
            : `Step ${activeIndex + 1} of ${ORDER_STEPS.length}`}
        </span>
      </div>

      {/* Vertical list on phones, horizontal row from md up */}
      <ol className="flex flex-col md:flex-row">
        {ORDER_STEPS.map((step, index) => {
          const state =
            index < activeIndex
              ? "done"
              : index === activeIndex
                ? "active"
                : "upcoming";
          const styles = STATE_STYLES[state];
          const isLast = index === ORDER_STEPS.length - 1;
          const hint =
            state === "active" ? getTimeHint(index, minutesLeft) : null;

          return (
            <li
              key={step.key}
              aria-current={state === "active" ? "step" : undefined}
              className="relative flex gap-space-md pb-space-lg last:pb-0 md:flex-1 md:flex-col md:items-center md:gap-0 md:pb-0 md:text-center"
            >
              {/* Line to the next step: filled once this step is done.
                  Vertical on phones; on md it runs from this circle's centre
                  to the next one's. */}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-[22px] top-12 w-1 md:bottom-auto md:left-1/2 md:top-[22px] md:h-1 md:w-full ${
                    index < activeIndex
                      ? "bg-primary"
                      : "bg-surface-container-high"
                  }`}
                />
              )}

              {/* Circle (z-10 keeps it above the line) */}
              <div
                className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-colors ${styles.circle}`}
              >
                <span className="material-symbols-outlined text-[24px]">
                  {state === "done" ? "check" : step.icon}
                </span>
              </div>

              <div className="min-w-0 md:mt-space-md">
                <p
                  className={`font-label-caps text-label-caps uppercase ${styles.tag}`}
                >
                  {STATE_LABELS[state]}
                  {hint > 0 && ` • ~${hint} min`}
                </p>
                <h3
                  className={`mt-0.5 font-headline-sm text-headline-sm ${styles.title}`}
                >
                  {step.label}
                </h3>
                <p className="mt-0.5 font-body-sm text-body-sm text-on-surface-variant">
                  {step.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>

      {!isDelivered && (
        <p className="mt-space-lg font-body-sm text-body-sm text-outline">
          Progress is estimated from your delivery time.
        </p>
      )}
    </section>
  );
}

export default OrderProgressBar;
