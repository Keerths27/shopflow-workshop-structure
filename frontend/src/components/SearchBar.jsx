export default function SearchBar({ value, onChange, onSubmit }) {
  return (
    <form className="search-bar" onSubmit={onSubmit} data-testid="search-form">
      <label className="sr-only" htmlFor="product-search">
        Search products
      </label>
      <input
        id="product-search"
        data-testid="search-input"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search for headphones, shoes, backpack..."
      />
      <button type="submit" data-testid="search-button">
        Search
      </button>
    </form>
  );
}
