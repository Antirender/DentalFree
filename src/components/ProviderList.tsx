import type { Provider } from '../types/provider';
import EmptyState from './EmptyState';

interface Props {
  providers: Provider[];
  selectedProvider: Provider | null;
  onSelect: (provider: Provider) => void;
}

export default function ProviderList({
  providers,
  selectedProvider,
  onSelect,
}: Props) {
  if (providers.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="provider-list">
      <div className="provider-list-header">
        <span className="provider-count">{providers.length} provider{providers.length !== 1 ? 's' : ''}</span>
      </div>
      <ul className="provider-list-items">
        {providers.map((p, i) => {
          const isSelected =
            selectedProvider?.providerBusinessName === p.providerBusinessName &&
            selectedProvider?.addressLine1 === p.addressLine1;
          return (
            <li
              key={`${p.providerBusinessName}-${i}`}
              className={`provider-list-item ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelect(p)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onSelect(p);
              }}
            >
              <strong>{p.providerBusinessName}</strong>
              <span className="provider-meta">
                {p.city}, {p.province}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
