function SearchBar({ searchTerm, onSearch }) {
  return (
    <input
      type="text"
      className="search-input"
      placeholder="Search users by name..."
      value={searchTerm}
      onChange={(event) => onSearch(event.target.value)}
    />
  );
}

export default SearchBar;
