function HeroEyebrow({ label, detail }) {
  return (
    <div className="inline-flex items-center gap-space-sm">
      <span className="font-label-caps text-label-caps uppercase text-primary">
        {label}
      </span>
      <span className="h-px w-8 bg-outline-variant" />
      <span className="font-label-caps text-label-caps uppercase text-on-surface-variant">
        {detail}
      </span>
    </div>
  );
}

export default HeroEyebrow;
