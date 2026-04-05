import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Filters = () => {
  const { search, setSearch } = useContext(AppContext);

  return (
    <input
      type="text"
      placeholder="Search..."
      className="border p-2 rounded w-full"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
};

export default Filters;