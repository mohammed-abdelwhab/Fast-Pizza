import { useFetcher } from "react-router-dom";
import { updateOrder } from "../../services/apiRestaurant";

export async function action({ params }) {
  // The updateOrder func take the orderId and an object of the data we want to update --> priority
  const data = { priority: true };
  await updateOrder(params.orderId, data);
  return null;
}

function UpdateOrder() {
  const fetcher = useFetcher();
  const isBusy = fetcher.state !== "idle"; // "submitting" or "loading"
  return (
    <fetcher.Form method="PATCH" className="w-full">
      <button
        type="submit"
        disabled={isBusy}
        className="flex h-12 w-full items-center justify-center gap-space-sm rounded-full bg-primary px-6 font-label-base text-label-base text-on-primary shadow-md transition-all hover:bg-primary-container hover:shadow-lg active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-surface-container-high disabled:text-outline disabled:shadow-none"
      >
        <span
          className="material-symbols-outlined text-[20px]"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          bolt
        </span>
        <span>{isBusy ? "Prioritizing..." : "Prioritize Order"}</span>
      </button>
    </fetcher.Form>
  );
}

export default UpdateOrder;
