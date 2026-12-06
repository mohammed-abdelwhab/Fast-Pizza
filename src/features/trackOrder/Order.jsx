import { useEffect } from "react";
import { useFetcher, useLoaderData } from "react-router-dom";
import { getOrder } from "../../services/apiRestaurant";

import LinkBtn from "../../ui/LinkBtn";
import OrderItem from "./OrderItem";
import OrderStatusCard from "./OrderStatusCard";
import PaymentSummary from "./PaymentSummary";

// Here the id sent as a param in the input search is received here with the loader function
export async function loader({ params }) {
  const id = params.orderId; // params.orderId the same param name in the route path
  const data = await getOrder(id);
  return data;
}

// Test ID: IIDSAT

function Order() {
  const order = useLoaderData();
  const { cart } = order; //this cart is comming from the api not the store

  const totalItems = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  //*** We need to display the pizza image and ingredients
  // *they aren't provided from the api so we will fetch them from the "/menu" route when the Order.jsx page first mounts  */

  const fetcher = useFetcher();

  useEffect(() => {
    if (!fetcher.data && fetcher.state === "idle") fetcher.load("/menu");
  }, [fetcher]);

  return (
    <div className="flex flex-col gap-space-lg">
      <div>
        <LinkBtn to="menu">&larr; Back to menu</LinkBtn>
      </div>

      <OrderStatusCard order={order} />

      <div className="grid grid-cols-1 items-start gap-space-lg lg:grid-cols-12 lg:gap-space-xl">
        {/* Left: itemized receipt */}
        <section className="rounded-2xl bg-surface-container-lowest p-space-md shadow-sm sm:p-space-xl lg:col-span-7">
          <div className="mb-space-lg flex items-start justify-between gap-space-sm">
            <div className="flex flex-col gap-0.5">
              <span className="font-label-caps text-label-caps uppercase text-outline">
                Itemized receipt
              </span>
              <h2 className="font-headline-md text-headline-md text-on-surface">
                Your Wood-Fired Order ({totalItems}{" "}
                {totalItems === 1 ? "Item" : "Items"})
              </h2>
            </div>
            <span className="shrink-0 rounded-full bg-surface-container-high px-3 py-1 font-label-caps text-label-caps uppercase text-on-surface-variant">
              Pay on delivery
            </span>
          </div>

          <ul className="flex flex-col gap-space-md">
            {cart.map((curr) => (
              <OrderItem
                key={curr.pizzaId}
                item={curr}
                isLoadingMenuData={fetcher.state === "loading"}
                menuData={
                  fetcher.data?.find((el) => el.id === curr.pizzaId) ?? {}
                }
              />
            ))}
          </ul>
        </section>

        {/* Right: payment (the delivery map card will go above it later) */}
        <aside className="flex flex-col gap-space-lg lg:col-span-5">
          <PaymentSummary order={order} />
        </aside>
      </div>
    </div>
  );
}

export default Order;
