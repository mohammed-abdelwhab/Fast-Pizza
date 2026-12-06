// The steps of an order, in order. The tracker decides which one is active.
export const ORDER_STEPS = [
  {
    key: "received",
    icon: "receipt_long",
    label: "Order Received",
    description: "Your order is confirmed by our kitchen.",
  },
  {
    key: "baking",
    icon: "local_fire_department",
    label: "Baking in Wood-Fired Oven",
    description: "Baked to order in our 450°C wood-fired oven.",
  },
  {
    key: "en-route",
    icon: "two_wheeler",
    label: "Out for Delivery",
    description: "Your courier is on the way to your door.",
  },
  {
    key: "delivered",
    icon: "home",
    label: "Delivered",
    description: "Enjoy your pizza while it's hot!",
  },
];
