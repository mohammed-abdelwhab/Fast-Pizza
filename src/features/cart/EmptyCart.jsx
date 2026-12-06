import { Link } from "react-router-dom";

function EmptyCart() {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="flex flex-col items-center justify-center rounded-2xl bg-surface-container-low p-12 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-surface-container-highest">
          <span className="material-symbols-outlined text-[32px] text-outline">
            local_pizza
          </span>
        </div>
        <h2 className="mb-1 font-headline-md text-headline-md text-on-surface">
          Your cart is empty
        </h2>
        <p className="mb-6 max-w-sm font-body-base text-body-base text-on-surface-variant">
          Fire up the oven by adding a few artisan pies from our menu.
        </p>
        <Link
          to="/menu"
          className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 font-label-base text-label-base text-on-primary shadow-sm transition-colors hover:bg-primary-container"
        >
          Browse Menu
        </Link>
      </div>
    </div>
  );
}

export default EmptyCart;
