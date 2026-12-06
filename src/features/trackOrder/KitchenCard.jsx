import pizzaFlame from "../../assets/pizzaFlame.jpg";

// Purely decorative card: no data, only an optional className so the parent
// can decide how many grid columns it takes.
function KitchenCard({ className = "" }) {
  return (
    <div
      className={`relative flex min-h-[200px] items-end overflow-hidden rounded-2xl shadow-md ${className}`}
    >
      {/* alt="" tells screen readers this image is decoration (the caption
          below carries the meaning). Not lazy-loaded: on desktop it's at the
          top of the page, and lazy-loading above-the-fold images delays them. */}
      <img
        src={pizzaFlame}
        alt=""
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Dark gradient so the white caption stays readable on any photo */}
      <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/35 to-transparent" />

      {/* z-10 puts the caption above the gradient */}
      <div className="relative z-10 flex w-full flex-col gap-1 p-space-lg text-inverse-on-surface">
        <span className="font-label-caps text-label-caps uppercase text-secondary-fixed">
          450°C wood-fired oven
        </span>
        <span className="font-headline-sm text-headline-sm">
          Hand-stretched &amp; stone-baked
        </span>
      </div>
    </div>
  );
}

export default KitchenCard;
