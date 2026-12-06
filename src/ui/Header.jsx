import { Link, useLocation } from "react-router-dom";
import SearchInput from "../features/order/SearchOrder";
import logo from "../assets/icon.png";
import { useState } from "react";
import { useSelector } from "react-redux";
import { getTotalNum } from "../features/cart/cartSlice";

function Header() {
  const { pathname } = useLocation();
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const totalNum = useSelector(getTotalNum);
  const userName = useSelector((state) => state.user.userName);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/menu", label: "Menu" },
    { path: "/cart", label: "Cart" },
    { path: "/order/new", label: "New Order" },
  ];

  return (
    <header className="fixed left-0 right-0 top-0 z-50 h-16 bg-surface/85 shadow-[0_1px_8px_rgba(0,0,0,0.04)] backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-space-md px-gutter-mobile sm:px-gutter-tablet lg:px-gutter">
        {/* Logo and Company Name */}
        <div className="flex shrink-0 items-center gap-space-sm">
          <Link to="/" aria-label="Fast-Pizza Co. Home">
            <img
              src={logo}
              alt="Fast-Pizza"
              className="h-12 w-auto object-contain"
            />
          </Link>
          <span className="hidden font-headline-sm text-headline-sm tracking-tight text-on-surface sm:block">
            Fast-Pizza Co.
          </span>
        </div>

        {/* Search  */}
        <div className="mx-space-md flex max-w-xs flex-1">
          <div className="relative w-full">
            <span className="material-symbols-outlined pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-outline">
              search
            </span>
            <SearchInput />
          </div>
        </div>

        {/* Right side: Nav Links & userName & mobile hamburger menu*/}

        <div className="flex items-center gap-space-md sm:gap-space-lg">
          {/* Nav links (desktop only) */}
          <nav
            className="hidden items-center gap-space-md md:flex"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-label-base text-label-base transition-colors ${
                  pathname === link.path
                    ? "font-bold text-primary"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {link.label}
                {link.path === "/cart" && (
                  <span className="ml-1 inline-flex items-center justify-center rounded-full bg-surface-container-high px-2 py-0.5 font-label-caps text-label-caps text-on-surface">
                    {totalNum}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          {/* User Avatar */}
          {userName && (
            <div className="flex items-center">
              <span className="max-w-16 truncate font-headline-md text-[10px] capitalize tracking-tight sm:max-w-24 sm:text-xs md:max-w-32">
                {userName}
              </span>
              <div className="ml-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary">
                <span className="material-symbols-outlined text-[18px] text-on-primary">
                  person
                </span>
              </div>
            </div>
          )}

          {/** Cart link --> the only one shown in small screen and the whole links */}
          <Link
            to="/cart"
            className={`flex font-label-base text-label-base transition-colors md:hidden ${
              pathname === "/cart"
                ? "font-bold text-primary"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            Cart
            <span className="ml-1 inline-flex items-center justify-center rounded-full bg-surface-container-high px-2 py-0.5 font-label-caps text-label-caps text-on-surface">
              {totalNum}
            </span>
          </Link>

          {/* Hamburger menu (mobile) */}
          <button
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary md:hidden"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            aria-label="Toggle menu"
            aria-expanded={showMobileMenu}
          >
            <span className="material-symbols-outlined text-[18px]">menu</span>
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {showMobileMenu && (
        <nav className="absolute left-0 right-0 top-16 rounded-b-xl bg-background p-4 shadow-lg md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setShowMobileMenu(false)}
                className={`py-2 font-label-base text-label-base transition-colors ${
                  pathname === link.path
                    ? "font-bold text-primary"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;
