import { useSelector } from "react-redux";
import CreateUser from "../features/user/CreateUser";
import LinkBtn from "./LinkBtn";
import HeroEyebrow from "./HeroEyebrow";
import HeroStats from "./HeroStats";
import HeroImage from "./HeroImage";
import PromiseSection from "./PromiseSection";
import pizzaHero from "../assets/margherita.jpg";
import { hero, featuredDish, promise, features } from "../data/homeContent";

function Home() {
  const user = useSelector((state) => state.user.userName);

  return (
    <div className="flex w-full flex-col">
      <section className="w-full py-space-lg lg:py-space-xl">
        <div className="grid grid-cols-1 items-center gap-space-xl lg:grid-cols-12">
          <div className="flex flex-col gap-space-lg lg:col-span-7">
            <HeroEyebrow label={hero.eyebrow} detail={hero.oven} />

            <h1 className="font-display-hero text-display-hero-mobile text-on-surface sm:text-display-hero">
              {hero.title}
            </h1>

            <p className="max-w-xl font-body-lg text-body-lg text-on-surface-variant">
              {hero.description}
            </p>

            <div className="w-full max-w-xl">
              {user ? (
                <LinkBtn to="menu" variant="primary">
                  Back to menu &rarr;
                </LinkBtn>
              ) : (
                <CreateUser />
              )}
            </div>

            <HeroStats status={hero.status} rating={hero.rating} />
          </div>

          <HeroImage src={pizzaHero} alt={hero.imageAlt} dish={featuredDish} />
        </div>
      </section>

      <PromiseSection content={promise} features={features} />
    </div>
  );
}

export default Home;
