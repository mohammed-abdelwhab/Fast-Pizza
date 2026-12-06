import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchInput() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  function handleSubmit(e) {
    e.preventDefault();
    navigate(`/order/${query}`);
    setQuery("");
  }
  return (
    <form onSubmit={handleSubmit} className="w-full">
      <input
        placeholder="Search order #..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full h-10 pl-9 pr-4 rounded-full bg-surface-container-lowest text-body-sm font-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
      />
    </form>
  );
}

export default SearchInput;
