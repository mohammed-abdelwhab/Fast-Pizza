// Test ID: IIDSAT

import { useFetcher, useLoaderData } from "react-router-dom";
import {
  calcMinutesLeft,
  formatCurrency,
  formatDate,
} from "../../utils/helpers";
import { getOrder } from "../../services/apiRestaurant";
import LinkBtn from "../../ui/LinkBtn";
import OrderItem from "./OrderItem";
import UpdateOrder from "./UpdateOrder";
import { useEffect } from "react";

// Here the id sent as a param in the input search is received here with the loader function
export async function loader({ params }) {
  const id = params.orderId; // params.orderId the same param name in the route path
  const data = await getOrder(id);
  return data;
}

function Order() {
  // Everyone can search for all orders, so for privacy reasons we're gonna exclude names or address, these are only for the restaurant staff
  const order = useLoaderData();
  const {
    id,
    status,
    priority,
    priorityPrice,
    orderPrice,
    estimatedDelivery,
    cart,
  } = order;
  const deliveryIn = calcMinutesLeft(estimatedDelivery);

  //*** We need to display the pizza image and ingredients
  // *they aren't provided from the api so we will fetch them from the "/menu" route when the Order.jsx page first mounts  */

  const fetcher = useFetcher();

  useEffect(() => {
    if (!fetcher.data && fetcher.state === "idle") fetcher.load("/menu");
  }, [fetcher]);

  return (
    <div className="mx-auto max-w-2xl px-6 py-2 sm:py-10">
      <LinkBtn to={"menu"}>&larr; Back to menu</LinkBtn>

      <div className="mt-8">
        <p className="text-sm font-medium text-stone-500">Order #{id}</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          {priority && (
            <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
              Priority
            </span>
          )}
          <span className="bg-basil-500 font-display ml-2 rounded-full border-stone-200 px-3 py-1.5 text-xs font-bold text-stone-200">
            {status} order
          </span>
          {!priority && <UpdateOrder />}
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
        <p className="font-display text-lg font-bold text-stone-900">
          {deliveryIn >= 0
            ? `Only ${deliveryIn} minutes left 😃`
            : "Order should have arrived"}
        </p>
        <p className="mt-1 text-xs text-stone-500 sm:text-sm">
          Estimated delivery: {formatDate(estimatedDelivery)}
        </p>
      </div>

      <ul className="mt-3 space-y-2 rounded-xl border border-stone-200 bg-white p-2 shadow-sm">
        {cart.map((curr) => (
          <OrderItem
            key={curr.pizzaId}
            item={curr}
            isLoadingMenuData={fetcher.state === "loading"}
            menuData={fetcher.data?.find((el) => el.id === curr.pizzaId) ?? {}}
          />
        ))}
      </ul>

      <div className="mt-6 rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
        <h3 className="font-display text-lg font-bold text-stone-900">
          Summary
        </h3>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-stone-500">Pizzas</dt>
            <dd className="font-medium text-stone-900">
              {formatCurrency(orderPrice)}
            </dd>
          </div>
          {priority && (
            <div className="flex justify-between">
              <dt className="text-stone-500">Priority fee</dt>
              <dd className="font-medium text-stone-900">
                {formatCurrency(priorityPrice)}
              </dd>
            </div>
          )}
          <div className="flex justify-between border-t border-stone-200 pt-2">
            <dt className="font-bold text-stone-900">Total</dt>
            <dd className="font-bold text-stone-900">
              {formatCurrency(orderPrice + priorityPrice)}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

export default Order;
