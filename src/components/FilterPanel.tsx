interface Props {
  cities: string[];
  provinces: string[];
  selectedCity: string;
  selectedProvince: string;
  nearCampus: boolean;
  onCityChange: (value: string) => void;
  onProvinceChange: (value: string) => void;
  onNearCampusChange: (value: boolean) => void;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
}

export default function FilterPanel({
  cities,
  provinces,
  selectedCity,
  selectedProvince,
  nearCampus,
  onCityChange,
  onProvinceChange,
  onNearCampusChange,
  onClearFilters,
  hasActiveFilters,
}: Props) {
  return (
    <div className="filter-panel">
      <div className="filter-group">
        <label htmlFor="province-filter">Province</label>
        <select
          id="province-filter"
          value={selectedProvince}
          onChange={(e) => onProvinceChange(e.target.value)}
        >
          <option value="">All provinces</option>
          {provinces.map((prov) => (
            <option key={prov} value={prov}>
              {prov}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="city-filter">City</label>
        <select
          id="city-filter"
          value={selectedCity}
          onChange={(e) => onCityChange(e.target.value)}
        >
          <option value="">All cities</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group filter-toggle">
        <label>
          <input
            type="checkbox"
            checked={nearCampus}
            onChange={(e) => onNearCampusChange(e.target.checked)}
          />
          Near McMaster (&lt;10 km)
        </label>
      </div>

      {hasActiveFilters && (
        <button className="btn btn-ghost" onClick={onClearFilters}>
          Clear filters
        </button>
      )}
    </div>
  );
}
