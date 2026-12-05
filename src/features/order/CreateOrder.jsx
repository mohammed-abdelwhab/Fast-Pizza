import { useState } from "react";
import { Form } from "react-router-dom";
import { useSelector } from "react-redux";
import LinkBtn from "../../ui/LinkBtn";
import EmptyCart from "../cart/EmptyCart";
import { getCart } from "../cart/cartSlice";
import OrderFormFields from "./OrderFormFields";
import CheckoutSummary from "./CheckoutSummary";

// The form logic (validation + creating the order) lives in
// createOrderAction.js, which is connected to this page in the router (App.jsx).
// This component only handles the UI.

function CreateOrder() {
  const [withPriority, setWithPriority] = useState(false);
  const cart = useSelector(getCart);

  if (!cart.length) return <EmptyCart />;

  return (
    <div className="grid grid-cols-1 items-start gap-space-lg lg:grid-cols-12 lg:gap-space-xl">
      {/* Left column: heading and the checkout form */}
      <div className="flex flex-col gap-space-lg lg:col-span-7">
        <div className="flex flex-col gap-space-xs">
          <div className="mb-space-sm">
            <LinkBtn to="cart">&larr; Back to cart</LinkBtn>
          </div>
          <span className="font-label-caps text-label-caps uppercase tracking-widest text-primary">
            03 / Dispatch Details
          </span>
          <h1 className="font-headline-lg text-headline-lg-mobile text-on-surface sm:text-headline-lg">
            Ready to order? Let’s go!
          </h1>
          <p className="font-body-base text-body-base text-on-surface-variant">
            Your wood-fired pies are prepped to order. Enter your delivery
            details below for 450°C oven dispatch.
          </p>
        </div>

        {/* react-router's <Form> submits to this route's action (no pagenreload). The id lets the submit button in CheckoutSummary, which
            sits outside this form, trigger it with form="checkout-form". */}
        <Form
          id="checkout-form"
          method="POST"
          className="flex flex-col gap-space-lg rounded-2xl bg-surface-container-lowest p-space-md shadow-sm sm:p-space-xl"
        >
          <OrderFormFields
            withPriority={withPriority}
            onPriorityChange={setWithPriority}
          />
        </Form>
      </div>

      {/* Right column: order summary with the live priority fee and the submit
          button. Sticky on large screens so it stays visible while scrolling. */}
      <div className="lg:sticky lg:top-24 lg:col-span-5">
        <CheckoutSummary withPriority={withPriority} />
      </div>
    </div>
  );
}

export default CreateOrder;
