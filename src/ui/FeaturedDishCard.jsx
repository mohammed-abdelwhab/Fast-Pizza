import { filledIcon } from "../data/homeContent";

function FeaturedDishCard({ dish }) {
  return (
    <div className="relative mx-4 -mt-12 flex items-center justify-between gap-space-md rounded-xl bg-surface-container-lowest p-space-md shadow-xl sm:mx-6">
      <div className="flex min-w-0 items-center gap-space-sm">
        <div className="text-on-primary-fixed flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-fixed">
          <span
            className="material-symbols-outlined text-[20px]"
            style={filledIcon}
          >
            local_fire_department
          </span>
        </div>
        <div className="min-w-0">
          <p className="truncate font-headline-sm text-headline-sm text-on-surface">
            {dish.name}
          </p>
          <p className="truncate font-body-sm text-body-sm text-on-surface-variant">
            {dish.detail}
          </p>
        </div>
      </div>
      <span className="shrink-0 font-price-tabular text-price-tabular tabular-nums text-primary">
        {dish.price}
      </span>
    </div>
  );
}

export default FeaturedDishCard;
