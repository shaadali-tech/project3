function Header({ searchTerm, onSearchChange }) {
  return (
    <header>
      <h1>My Blog</h1>
      <p>Frontend insights and tutorials</p>

      <div className="search-bar">
        <label htmlFor="search">Search posts:</label>
        <input
          id="search"
          type="text"
          placeholder="Search by title or tag"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
    </header>
  );
}
export default Header;
