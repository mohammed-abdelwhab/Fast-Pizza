import FeaturedDishCard from "./FeaturedDishCard";

function HeroImage({ src, alt, dish }) {
  return (
    <div className="relative lg:col-span-5">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface-container-high shadow-xl">
        <img src={src} alt={alt} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-on-surface/50 via-transparent to-transparent" />
      </div>
      <FeaturedDishCard dish={dish} />
    </div>
  );
}

export default HeroImage;
