import FeatureCard from "./FeatureCard";

function PromiseSection({ content, features }) {
  return (
    <section className="mt-space-lg w-full py-space-xl">
      <div className="mb-space-lg flex flex-col justify-between gap-space-md sm:flex-row sm:items-end">
        <div className="flex flex-col gap-space-xs">
          <span className="font-label-caps text-label-caps uppercase text-primary">
            {content.eyebrow}
          </span>
          <h2 className="font-headline-lg text-headline-lg-mobile text-on-surface sm:text-headline-lg">
            {content.title}
          </h2>
        </div>
        <p className="max-w-xs font-body-sm text-body-sm text-on-surface-variant">
          {content.note}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-space-lg md:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard key={feature.title} feature={feature} />
        ))}
      </div>
    </section>
  );
}

export default PromiseSection;
