import { useState } from "react";
import Arrow from "../assets/images/icon-arrow.svg";

interface searchBarProps {
  onSearch: (value: string) => void;
}

const SearchBar = ({ onSearch }: searchBarProps) => {
  const [query, setQuery] = useState<string>("");

  const handleSubmit = () => {
    if (!query.trim()) return;
    onSearch(query);
    setQuery("");
  };

  return (
    <>
      <main>
        <div className="flex">
          <input
            type="text"
            className="w-60 h-10 text-xs lg:text-base lg:w-96 rounded-l-md bg-white px-3 focus:ring-1 focus:outline-none"
            placeholder="Search for any IP address or domain"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <button className="bg-black w-8 h-10 flex justify-center items-center rounded-r-md cursor-pointer" onClick={handleSubmit}>
            <img src={Arrow} alt="Search"  />
          </button>
        </div>
      </main>
    </>
  );
};

export default SearchBar;
