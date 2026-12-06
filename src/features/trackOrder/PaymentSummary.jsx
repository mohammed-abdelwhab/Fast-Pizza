import { formatCurrency } from "../../utils/helpers";
import UpdateOrder from "./UpdateOrder";

const filled = { fontVariationSettings: "'FILL' 1" };

function PaymentSummary({ order }) {
  const { orderPrice, priorityPrice, priority, status } = order;
  const total = orderPrice + priorityPrice;

  // Upgrading only makes sense for an order that isn't priority and isn't done
  const canPrioritize = !priority && status === "preparing";

  return (
    <div className="flex flex-col gap-space-lg rounded-2xl bg-surface-container p-space-md shadow-md sm:p-space-xl">
      <span className="font-label-caps text-label-caps uppercase text-outline">
        Payment summary
      </span>

      <div className="flex flex-col gap-space-sm font-body-base text-body-base text-on-surface-variant">
        <div className="flex items-center justify-between">
          <span>Pizza price</span>
          <span className="font-price-tabular text-price-tabular tabular-nums text-on-surface">
            {formatCurrency(orderPrice)}
          </span>
        </div>

        {priority && (
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5">
              Priority fee
              <span
                className="material-symbols-outlined text-[16px] text-primary"
                style={filled}
              >
                bolt
              </span>
            </span>
            <span className="font-price-tabular text-price-tabular tabular-nums text-on-surface">
              {formatCurrency(priorityPrice)}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-space-md rounded-xl bg-surface-container-lowest p-space-md">
        <span className="font-label-caps text-label-caps uppercase text-on-surface-variant">
          Total to pay on delivery
        </span>
        <span className="font-headline-lg text-headline-lg-mobile tabular-nums text-primary sm:text-headline-lg">
          {formatCurrency(total)}
        </span>
      </div>

      {canPrioritize && <UpdateOrder />}
    </div>
  );
}

export default PaymentSummary;
