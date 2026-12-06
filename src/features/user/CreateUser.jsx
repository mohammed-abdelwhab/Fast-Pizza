import { useState } from "react";
import { useDispatch } from "react-redux";
import { updateName } from "./userSlice";
import { useNavigate } from "react-router-dom";

function CreateUser() {
  const [username, setUsername] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!username) return;
    dispatch(updateName(username.trim()));
    navigate("/menu");
    setUsername("");
  }

  return (
    // <form onSubmit={handleSubmit}>
    //   <p className="font-display text-basil-500 mx-1 text-[clamp(1.1rem,4vw,3rem)] font-black leading-[0.9] tracking-wide md:text-[clamp(0.8rem,3.4vw,2rem)]">
    //     Please start by telling us your name:
    //   </p>

    //   <input
    //     className="placeholder:font-display mt-3 w-64 rounded-full border-2 border-stone-300 bg-white px-4 py-2 text-sm text-stone-900 transition-all duration-300 placeholder:text-stone-400 focus:w-72 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-40 md:w-80 md:focus:w-96"
    //     type="text"
    //     placeholder="Your full name"
    //     value={username}
    //     onChange={(e) => setUsername(e.target.value)}
    //   />

    //   {username !== "" && (
    //     <button className="font-body ml-1 mt-3 rounded-full bg-red-600 px-6 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75">
    //       Start ordering
    //     </button>
    //   )}
    // </form>

    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-col items-stretch gap-space-sm rounded-full bg-surface-container-lowest p-space-sm shadow-md sm:flex-row sm:items-center"
    >
      <div className="flex min-w-0 flex-1 items-center gap-space-sm px-3">
        <span className="material-symbols-outlined shrink-0 text-[20px] text-outline">
          person
        </span>
        <input
          aria-label="Your name"
          type="text"
          placeholder="Tell us your name to start ordering..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full min-w-0 bg-transparent py-2 font-body-base text-body-base text-on-surface placeholder:text-outline focus:outline-none"
        />
      </div>

      {username && (
        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center gap-space-xs rounded-full bg-primary px-6 py-3 font-label-base text-label-base text-on-primary shadow-sm transition-all hover:bg-primary-container focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 active:scale-95"
        >
          <span>Start Ordering</span>
          <span className="material-symbols-outlined text-[18px]">
            arrow_forward
          </span>
        </button>
      )}
    </form>
  );
}

export default CreateUser;
