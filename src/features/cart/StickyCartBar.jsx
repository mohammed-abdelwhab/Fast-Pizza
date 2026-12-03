import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import { getTotalNum, getIsEmptyCart, getTotalPrice } from "./cartSlice";
import { formatCurrency } from "../../utils/helpers";
function StickyCartBar() {
  const isEmptyCart = useSelector(getIsEmptyCart);
  const totalPrice = useSelector(getTotalPrice);
  const totalNum = useSelector(getTotalNum);

  const label = totalNum === 1 ? "Pizza" : "Pizzas";

  const { pathname } = useLocation();

  // Hide on: /cart , /order. or when empty
  if (isEmptyCart || pathname === "/cart" || pathname.startsWith("/order"))
    return null;

  return (
    <div className="bg-inverse-surface fixed bottom-0 left-0 right-0 z-40 text-inverse-on-surface shadow-xl">
      <div className="h-0.5 w-full bg-primary" />
      <div className="max-w-7yl mx-auto flex h-16 items-center justify-between gap-space-md px-gutter-mobile sm:px-gutter-tablet lg:px-gutter">
        <div className="flex items-center gap-space-sm">
          <span
            className="material-symbols-outlined text-[22px] text-secondary-container"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            shopping_bag
          </span>
          <span className="font-price-tabular text-price-tabular text-inverse-on-surface">
            {totalNum} {label} ·{" "}
            <span className="text-secondary-container">
              ${formatCurrency(totalPrice)}
            </span>
          </span>
        </div>
        <Link
          to="/cart"
          className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-lowest px-5 py-2 font-label-base text-label-base text-on-surface shadow-sm transition-all hover:bg-surface-container-high active:scale-95"
        >
          Open Cart
          <span className="material-symbols-outlined text-[18px]">
            arrow_forward
          </span>
        </Link>
      </div>
    </div>
  );
}

export default StickyCartBar;
