import { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { Provider } from '../types/provider';
import { hasCoordinates, MCMASTER_COORDS } from '../utils/providers';

// Fix default marker icons in bundled builds
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const SELECTED_ICON = new L.Icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
  className: 'marker-selected',
});

interface Props {
  providers: Provider[];
  selectedProvider: Provider | null;
  onSelectProvider: (provider: Provider) => void;
}

export default function ProviderMap({
  providers,
  selectedProvider,
  onSelectProvider,
}: Props) {
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize map
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = L.map(containerRef.current).setView(MCMASTER_COORDS, 11);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map);
    markersRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Update markers when providers or selection changes
  useEffect(() => {
    const group = markersRef.current;
    if (!group) return;
    group.clearLayers();

    const mappable = providers.filter(hasCoordinates);
    mappable.forEach((p) => {
      const isSelected =
        selectedProvider?.providerBusinessName === p.providerBusinessName &&
        selectedProvider?.addressLine1 === p.addressLine1;
      const marker = L.marker([p.lat!, p.lng!], {
        icon: isSelected ? SELECTED_ICON : new L.Icon.Default(),
        zIndexOffset: isSelected ? 1000 : 0,
      });
      marker.bindPopup(
        `<strong>${p.providerBusinessName}</strong><br/>${p.addressLine1}<br/>${p.city}, ${p.province}`
      );
      marker.on('click', () => onSelectProvider(p));
      if (isSelected) marker.openPopup();
      group.addLayer(marker);
    });

    // Fit bounds if providers exist
    if (mappable.length > 0 && mapRef.current) {
      const bounds = L.latLngBounds(
        mappable.map((p) => [p.lat!, p.lng!] as [number, number])
      );
      mapRef.current.fitBounds(bounds, { padding: [40, 40], maxZoom: 13 });
    }
  }, [providers, selectedProvider, onSelectProvider]);

  return <div ref={containerRef} className="provider-map" />;
}
