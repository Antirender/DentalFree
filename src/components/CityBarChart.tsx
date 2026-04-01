import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

interface Props {
  data: { city: string; count: number }[];
  selectedCity: string;
  onCityClick: (city: string) => void;
}

const ACCENT = '#2563eb';
const ACCENT_SELECTED = '#1d4ed8';
const NEUTRAL = '#94a3b8';

export default function CityBarChart({
  data,
  selectedCity,
  onCityClick,
}: Props) {
  const displayed = data.slice(0, 15); // top 15

  return (
    <div className="city-bar-chart">
      <h4 className="chart-title">Providers by City</h4>
      <ResponsiveContainer width="100%" height={Math.max(200, displayed.length * 32 + 40)}>
        <BarChart data={displayed} layout="vertical" margin={{ left: 4, right: 16, top: 4, bottom: 4 }}>
          <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12 }} />
          <YAxis
            type="category"
            dataKey="city"
            width={120}
            tick={{ fontSize: 12 }}
          />
          <Tooltip
            formatter={(value: number) => [`${value}`, 'Providers']}
            cursor={{ fill: 'rgba(37, 99, 235, 0.08)' }}
          />
          <Bar
            dataKey="count"
            radius={[0, 4, 4, 0]}
            onClick={(entry) => {
              if (entry && entry.city) {
                onCityClick(
                  selectedCity === entry.city ? '' : entry.city
                );
              }
            }}
            style={{ cursor: 'pointer' }}
          >
            {displayed.map((entry) => (
              <Cell
                key={entry.city}
                fill={
                  selectedCity === entry.city
                    ? ACCENT_SELECTED
                    : selectedCity
                    ? NEUTRAL
                    : ACCENT
                }
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      {selectedCity && (
        <p className="chart-hint">
          Showing <strong>{selectedCity}</strong>.{' '}
          <button className="btn-link" onClick={() => onCityClick('')}>
            Clear
          </button>
        </p>
      )}
    </div>
  );
}
