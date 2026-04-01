interface Props {
  query: string;
  onQueryChange: (value: string) => void;
}

export default function SearchBar({ query, onQueryChange }: Props) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search by name, city, or postal code…"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        aria-label="Search providers"
      />
    </div>
  );
}
