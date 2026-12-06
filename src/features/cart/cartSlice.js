import { createSlice } from "@reduxjs/toolkit";

/**
 * --- Object's structure in the cart before creating the order ---- :
 *    {
 *      pizzaId: 12,
 *      name: "Romana",
 *      quantity: 2,
 *      unitPrice: 25,
 *      totalPrice: 50
 * }
 */

const initialState = {
  cart: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action) {
      //! validating adding the same item more than once:
      // True-False value
      const isAdded = state.cart.some(
        (curr) => curr.pizzaId === action.payload.pizzaId,
      );
      if (isAdded) return;
      // payload passed later = item object --> {pizzaId, name, unitPrice, quanitity:1 (default value till editing later) }
      state.cart.push(action.payload);
    },

    removeItem(state, action) {
      // payload = item id
      state.cart = state.cart.filter((curr) => curr.pizzaId !== action.payload);
    },
    deleteCart(state) {
      state.cart = [];
    },

    incQuantity(state, action) {
      // payload = item id
      const currItem = state.cart.find(
        (items) => items.pizzaId === action.payload,
      );
      if (!currItem) return;

      currItem.quantity += 1;
    },
    decQuantity(state, action) {
      // payload = item id
      const currItem = state.cart.find(
        (items) => items.pizzaId === action.payload,
      );
      if (!currItem || currItem.quantity <= 1) return;
      currItem.quantity -= 1;
    },
  },
});

export default cartSlice.reducer;
export const { addItem, removeItem, deleteCart, incQuantity, decQuantity } =
  cartSlice.actions;

//* getter callback functions for useSelector() to get some driven state:

export const getTotalNum = (state) =>
  state.cart.cart.reduce((acc, curr) => {
    acc = acc + curr.quantity;
    return acc;
  }, 0);

export const getTotalPrice = (state) =>
  state.cart.cart.reduce((acc, curr) => {
    acc = acc + curr.unitPrice * curr.quantity;
    return acc;
  }, 0);

export const getIsEmptyCart = (state) => state.cart.cart.length === 0;

export const getCart = (state) => state.cart.cart;

export const getCurrentQuantityById = (id) => (state) =>
  state.cart.cart.find((item) => item.pizzaId === id)?.quantity ?? 0;
