import { Link } from "react-router-dom";

function LinkBtn({ children, to, variant = "link" }) {
  if (variant === "primary") {
    return (
      <Link
        to={`/${to}`}
        className="inline-flex items-center justify-center gap-space-xs rounded-full bg-primary px-6 py-3 font-label-base text-label-base text-on-primary shadow-sm transition-all hover:bg-primary-container focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 active:scale-95"
      >
        {children}
      </Link>
    );
  }

  return (
    <Link
      to={`/${to}`}
      className="group relative whitespace-nowrap font-label-base text-label-base text-secondary transition-colors duration-300"
    >
      {children}
      <span className="absolute -bottom-0.5 left-0 h-[2px] w-full origin-left scale-x-0 bg-secondary transition-transform duration-300 ease-out group-hover:scale-x-100" />
    </Link>
  );
}

export default LinkBtn;
