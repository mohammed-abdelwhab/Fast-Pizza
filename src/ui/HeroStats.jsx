import { filledIcon } from "../data/homeContent";

function HeroStats({ status, rating }) {
  return (
    <div className="flex flex-wrap items-center gap-space-lg pt-space-xs">
      <div className="inline-flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
        <span className="h-2 w-2 animate-pulse rounded-full bg-tertiary" />
        <span>{status}</span>
      </div>
      <span className="text-outline-variant">•</span>
      <div className="inline-flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
        <span
          className="material-symbols-outlined text-[16px] text-secondary"
          style={filledIcon}
        >
          star
        </span>
        <span>{rating}</span>
      </div>
    </div>
  );
}

export default HeroStats;
