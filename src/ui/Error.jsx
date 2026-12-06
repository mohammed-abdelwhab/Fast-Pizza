import { Link, useRouteError } from "react-router-dom";

function Error() {
  const error = useRouteError();
  const message =
    error?.data ||
    error?.error?.message ||
    error?.message ||
    "The page you’re looking for might have been eaten, moved, or never put in the oven.";

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="w-full max-w-md rounded-2xl bg-surface-container-lowest p-8 text-center shadow-md">
        <div className="mb-6 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-fixed text-on-primary-fixed">
            <span
              className="material-symbols-outlined text-[40px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              local_pizza
            </span>
          </div>
        </div>

        <span className="inline-flex rounded-full bg-error-container px-3 py-1 font-label-caps text-label-caps uppercase text-on-error-container">
          Error{error?.status ? ` ${error.status}` : ""}
        </span>

        <h1 className="mt-4 font-headline-lg text-headline-lg-mobile text-on-surface sm:text-headline-lg">
          Whoops! That slice went missing.
        </h1>

        <p className="mt-2 font-body-base text-body-base text-on-primary-fixed-variant">
          {message}
        </p>

        <div className="mt-6 rounded-xl bg-surface-container-low p-4 text-left">
          <p className="font-label-caps text-label-caps uppercase text-secondary">
            Looking for dinner?
          </p>
          <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
            Let’s get you back to the menu before you get hungry.
          </p>
        </div>

        <Link
          to="/menu"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 font-label-base text-label-base text-on-primary shadow-sm transition-colors hover:bg-primary-container"
        >
          Back to menu
        </Link>
      </div>
    </div>
  );
}

export default Error;
