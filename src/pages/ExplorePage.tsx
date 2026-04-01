import { useMemo, useState, useCallback } from 'react';
import providersData from '../data/providers.sample.json';
import type { Provider } from '../types/provider';
import {
  filterProviders,
  getUniqueCities,
  getUniqueProvinces,
  countByCity,
  hasCoordinates,
  MCMASTER_COORDS,
  distanceKm,
} from '../utils/providers';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import ProviderMap from '../components/ProviderMap';
import ProviderList from '../components/ProviderList';
import ProviderDetailCard from '../components/ProviderDetailCard';
import CityBarChart from '../components/CityBarChart';
import StatCard from '../components/StatCard';

const allProviders: Provider[] = providersData as Provider[];

export default function ExplorePage() {
  const [query, setQuery] = useState('');
  const [cityFilter, setCityFilter] = useState('');
  const [provinceFilter, setProvinceFilter] = useState('');
  const [nearCampus, setNearCampus] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(
    null
  );

  const filtered = useMemo(() => {
    let result = filterProviders(allProviders, query, cityFilter, provinceFilter);
    if (nearCampus) {
      result = result.filter((p) => {
        if (!hasCoordinates(p)) return false;
        return (
          distanceKm(p.lat!, p.lng!, MCMASTER_COORDS[0], MCMASTER_COORDS[1]) <=
          10
        );
      });
    }
    return result;
  }, [query, cityFilter, provinceFilter, nearCampus]);

  const cities = useMemo(() => getUniqueCities(allProviders), []);
  const provinces = useMemo(() => getUniqueProvinces(allProviders), []);
  const cityData = useMemo(() => countByCity(filtered), [filtered]);

  const hamiltonCount = useMemo(
    () =>
      allProviders.filter(
        (p) => p.city === 'Hamilton' || p.city === 'Stoney Creek'
      ).length,
    []
  );

  const hasActiveFilters = !!(query || cityFilter || provinceFilter || nearCampus);

  const clearFilters = useCallback(() => {
    setQuery('');
    setCityFilter('');
    setProvinceFilter('');
    setNearCampus(false);
    setSelectedProvider(null);
  }, []);

  const handleCityClick = useCallback(
    (city: string) => {
      setCityFilter(city);
      setSelectedProvider(null);
    },
    []
  );

  const handleSelectProvider = useCallback((p: Provider) => {
    setSelectedProvider(p);
  }, []);

  return (
    <div className="explore-page">
      <header className="explore-header">
        <h1>Explore Providers</h1>
        <p className="explore-subtitle">
          Browse the student dental discount network directory. Click a provider,
          chart bar, or map marker to explore.
        </p>
      </header>

      <div className="stats-row">
        <StatCard label="Total Providers" value={allProviders.length} />
        <StatCard label="Cities" value={cities.length} />
        <StatCard label="Hamilton / Stoney Creek" value={hamiltonCount} />
        <StatCard label="With Map Pin" value={allProviders.filter(hasCoordinates).length} />
      </div>

      <div className="explore-controls">
        <SearchBar query={query} onQueryChange={setQuery} />
        <FilterPanel
          cities={cities}
          provinces={provinces}
          selectedCity={cityFilter}
          selectedProvince={provinceFilter}
          nearCampus={nearCampus}
          onCityChange={setCityFilter}
          onProvinceChange={setProvinceFilter}
          onNearCampusChange={setNearCampus}
          onClearFilters={clearFilters}
          hasActiveFilters={hasActiveFilters}
        />
      </div>

      <div className="explore-body">
        <div className="explore-left">
          <ProviderMap
            providers={filtered}
            selectedProvider={selectedProvider}
            onSelectProvider={handleSelectProvider}
          />
          <CityBarChart
            data={cityData}
            selectedCity={cityFilter}
            onCityClick={handleCityClick}
          />
        </div>
        <div className="explore-right">
          {selectedProvider && (
            <ProviderDetailCard
              provider={selectedProvider}
              onClose={() => setSelectedProvider(null)}
            />
          )}
          <ProviderList
            providers={filtered}
            selectedProvider={selectedProvider}
            onSelect={handleSelectProvider}
          />
        </div>
      </div>
    </div>
  );
}
