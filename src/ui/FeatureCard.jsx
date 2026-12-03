import { filledIcon } from "../data/homeContent";

function FeatureCard({ feature }) {
  const { icon, iconStyle, title, text } = feature;

  return (
    <div className="flex flex-col gap-space-md rounded-xl bg-surface-container-low p-space-lg shadow-sm transition-all hover:shadow-md">
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${iconStyle}`}
      >
        <span
          className="material-symbols-outlined text-[24px]"
          style={filledIcon}
        >
          {icon}
        </span>
      </div>
      <div className="flex flex-col gap-space-xs">
        <h3 className="font-headline-md text-headline-md text-on-surface">
          {title}
        </h3>
        <p className="font-body-base text-body-base text-on-surface-variant">
          {text}
        </p>
      </div>
    </div>
  );
}

export default FeatureCard;
