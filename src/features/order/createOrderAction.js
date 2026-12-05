import { redirect } from "react-router-dom";
import { createOrder } from "../../services/apiRestaurant";
import store from "../../store";
import { deleteCart } from "../cart/cartSlice";

/* ------------------------------------------------------------------ */
/* Validation rules and helpers                                        */
/* ------------------------------------------------------------------ */

// Egyptian mobile number: 11 digits starting with 01, then 0, 1, 2 or 5
// (010 Vodafone, 011 Etisalat, 012 Orange, 015 WE), then 8 more digits.
const EGYPT_MOBILE_REGEX = /^01[0125]\d{8}$/;

const PHONE_ERROR_MSG =
  "Please enter a valid 11-digit Egyptian mobile number (e.g. 01012345678).";
const EMPTY_CART_MSG = "Your cart is empty. Add some pizzas before ordering.";
const INVALID_CART_MSG =
  "Something is wrong with your cart. Please go back to the cart and try again.";

// Form values are strings and can be missing if someone tampers with the
// request, so: missing -> "" and trim the spaces. This also turns "   " into "".
const toText = (value) => String(value ?? "").trim();

// The cart travels through a hidden input as a JSON string. JSON.parse throws
// if that string was edited, so we catch it and return null ("no valid cart").
function parseCart(rawCart) {
  try {
    const cart = JSON.parse(rawCart);
    return Array.isArray(cart) ? cart : null;
  } catch {
    return null;
  }
}

// Every cart item must have the fields the order API needs, with sane values
function isValidCartItem(item) {
  return (
    item !== null &&
    typeof item === "object" &&
    item.pizzaId !== undefined &&
    item.pizzaId !== null &&
    typeof item.name === "string" &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0 &&
    Number.isFinite(item.unitPrice) &&
    item.unitPrice > 0
  );
}

/* ------------------------------------------------------------------ */
/* Route action                                                        */
/* ------------------------------------------------------------------ */

/**
 * React Router calls this when <Form method="POST"> on /order/new is submitted.
 * Flow: read the form -> validate -> create the order -> clear the cart ->
 * redirect to the order page.
 *
 * Returning an object (errors) keeps the user on the form: the component
 * receives it through useActionData(). Returning redirect() navigates away.
 *
 * Errors object keys: nameErr, phoneErr, addressErr (shown under the matching
 * input) and formErr (a message for the whole form).
 */
export async function createOrderAction({ request }) {
  // 1) Read the submitted fields (every value arrives as a string)
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  const customer = toText(data.customer);
  const address = toText(data.address);
  // Remove spaces and dashes so "010 1234-5678" becomes "01012345678"
  const phone = toText(data.phone).replace(/[\s-]/g, "");
  const cart = parseCart(data.cart);

  // 2) Validate. The HTML "required" attributes give instant feedback, but the
  // browser can be bypassed, so this is the check that actually counts.
  const errors = {};

  // Cart: the UI shows <EmptyCart /> when it's empty, but the cart could have
  // been cleared in another tab, or the hidden input edited.
  if (cart === null) errors.formErr = INVALID_CART_MSG;
  else if (cart.length === 0) errors.formErr = EMPTY_CART_MSG;
  else if (!cart.every(isValidCartItem)) errors.formErr = INVALID_CART_MSG;

  // Name and address: "required" accepts "   ", the trimmed value does not
  if (!customer) errors.nameErr = "Please enter your name.";
  if (!address) errors.addressErr = "Please enter your delivery address.";

  // Phone: must match the Egyptian mobile format
  if (!EGYPT_MOBILE_REGEX.test(phone)) errors.phoneErr = PHONE_ERROR_MSG;

  // Early return: stop here and send all the errors back to the component
  if (Object.keys(errors).length > 0) return errors;

  // 3) Build the order from the cleaned values. We list each field explicitly
  // instead of spreading the form data, so only fields we know reach the API.
  const order = {
    customer,
    phone,
    address,
    position: toText(data.position),
    // An unchecked checkbox sends nothing; a checked one sends "true"
    priority: data.priority === "true",
    cart: cart.map((item) => ({
      pizzaId: item.pizzaId,
      name: item.name,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      imageUrl: item.imageUrl,
      // The order API requires a per-item total, so it is calculated here from
      // the final quantity instead of being stored (and kept in sync) in Redux
      totalPrice: item.quantity * item.unitPrice,
    })),
  };

  // 4) Create the order. The network or server can fail, so we catch the error
  // and return it as a form message instead of letting the router show the
  // full-page error screen (which would also lose everything the user typed).
  let newOrder;
  try {
    newOrder = await createOrder(order);
  } catch (err) {
    console.error("createOrder failed:", err);
    // Returning here also skips the cart clearing below, so the user can retry
    return {
      formErr:
        "We couldn't place your order. Please check your connection and try again.",
    };
  }

  // 5) Success: clear the cart. An action is not a component, so useDispatch
  // isn't available and we dispatch on the store directly. (Escape hatch:
  // components should normally use the useDispatch hook.)
  store.dispatch(deleteCart());

  // 6) Redirect to the new order's page. useNavigate is a hook and can't be
  // used outside a component, so an action returns redirect() instead.
  return redirect(`/order/${newOrder.id}`);
}
