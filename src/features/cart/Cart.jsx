import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import LinkBtn from "../../ui/LinkBtn";
import ConfirmModal from "../../ui/ConfirmModal";
import CartItem from "./CartItem";
import EmptyCart from "./EmptyCart";
import { formatCurrency } from "../../utils/helpers";
import { deleteCart, getCart, getTotalNum, getTotalPrice } from "./cartSlice";

function Cart() {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const cart = useSelector(getCart);
  const totalNum = useSelector(getTotalNum);
  const total = useSelector(getTotalPrice);
  const userName = useSelector((state) => state.user.userName);

  function handleClear() {
    dispatch(deleteCart());
    setIsModalOpen(false);
  }

  if (cart.length === 0) return <EmptyCart />;

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="mb-6">
        <LinkBtn to="menu">&larr; Back to menu</LinkBtn>
      </div>

      {/* Heading */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="mb-1 block font-label-caps text-label-caps uppercase tracking-widest text-outline">
            Order Funnel • Step 02
          </span>
          <h1 className="font-headline-lg text-headline-lg-mobile text-on-surface sm:text-headline-lg">
            Your Cart
            {userName && (
              <>
                , <span className="capitalize">{userName}</span>
              </>
            )}
          </h1>
        </div>

        <div className="flex items-center gap-2 self-start rounded-xl bg-surface-container-low px-3.5 py-2 sm:self-auto">
          <span
            className="material-symbols-outlined text-[20px] text-primary"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            local_fire_department
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            <strong className="text-on-surface">{totalNum}</strong> wood-fired{" "}
            {totalNum === 1 ? "item" : "items"}
          </span>
        </div>
      </div>

      {/* Items */}
      <ul className="mb-8 flex flex-col gap-3">
        {cart.map((item) => (
          <CartItem key={item.pizzaId} item={item} />
        ))}
      </ul>

      {/* Summary */}
      <div className="mb-6 rounded-2xl bg-surface-container-lowest p-6 shadow-md">
        <span className="mb-4 block font-label-caps text-label-caps uppercase text-outline">
          Order Summary
        </span>

        <div className="mb-5 flex items-center justify-between font-body-base text-body-base text-on-surface-variant">
          <span>Subtotal</span>
          <span className="font-price-tabular text-price-tabular tabular-nums text-on-surface">
            {formatCurrency(total)}
          </span>
        </div>

        <div className="-mx-6 -mb-6 flex items-center justify-between rounded-b-2xl bg-surface-container-low px-6 py-4">
          <span className="font-headline-sm text-headline-sm text-on-surface">
            Total
          </span>
          <span className="font-headline-lg text-headline-lg-mobile tabular-nums text-primary sm:text-headline-lg">
            {formatCurrency(total)}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col items-center gap-3 sm:flex-row">
        <Link
          to="/order/new"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 font-label-base text-label-base text-on-primary shadow-md transition-all hover:bg-primary-container hover:shadow-lg active:scale-[0.98] sm:flex-1"
        >
          <span>Order Pizzas</span>
          <span className="material-symbols-outlined text-[18px]">
            arrow_forward
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-surface-container-high px-6 font-label-base text-label-base text-on-surface transition-colors hover:bg-error-container hover:text-on-error-container active:scale-[0.98] sm:w-auto"
        >
          <span className="material-symbols-outlined text-[18px]">
            remove_shopping_cart
          </span>
          <span>Clear Cart</span>
        </button>
      </div>

      <ConfirmModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleClear}
        title="Clear Cart"
        message="Are you sure you want to delete the cart?"
        isDestructive={true}
      />
    </div>
  );
}

export default Cart;
