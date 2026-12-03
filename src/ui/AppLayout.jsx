import { Outlet, useNavigation } from "react-router-dom";
import Header from "./Header";
import Loader from "./Loader";
import StickyCartBar from "../features/cart/StickyCartBar";

function AppLayout() {
  const { state: appState } = useNavigation();

  if (appState === "loading") return <Loader />;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 px-gutter-mobile pb-20 pt-[5.5rem] sm:px-gutter-tablet lg:px-gutter">
        <Outlet />
      </main>

      <StickyCartBar />
      {appState === "loading" && <Loader />}
    </div>
  );
}

export default AppLayout;
