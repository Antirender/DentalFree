import type { Provider } from '../types/provider';

interface Props {
  provider: Provider;
  onClose: () => void;
}

export default function ProviderDetailCard({ provider, onClose }: Props) {
  return (
    <div className="provider-detail-card">
      <div className="detail-header">
        <h3>{provider.providerBusinessName}</h3>
        <button className="btn-close" onClick={onClose} aria-label="Close">
          ×
        </button>
      </div>
      <div className="detail-body">
        <p className="detail-address">
          {provider.addressLine1}
          <br />
          {provider.city}, {provider.province} {provider.postalCode}
        </p>
        <p className="detail-phone">
          <a href={`tel:${provider.phoneNo}`}>{provider.phoneNo}</a>
        </p>
        {provider.lat === null && (
          <p className="detail-note">
            Map location unavailable for this provider.
          </p>
        )}
      </div>
      <div className="detail-footer">
        <span className="detail-disclaimer">
          Contact provider directly for hours, services, and pricing.
        </span>
      </div>
    </div>
  );
}
