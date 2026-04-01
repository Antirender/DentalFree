/**
 * Geocode providers that have null lat/lng.
 *
 * Usage:
 *   node scripts/geocodeProviders.mjs
 *
 * Requires the Nominatim (OpenStreetMap) API — no API key needed,
 * but please respect the 1-request-per-second rate limit.
 *
 * Reads src/data/providers.sample.json, geocodes missing entries,
 * and writes the result back to the same file.
 */

import { readFileSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_PATH = resolve(__dirname, '../src/data/providers.sample.json');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function geocode(address, city, province, postalCode) {
  const q = encodeURIComponent(`${address}, ${city}, ${province} ${postalCode}, Canada`);
  const url = `https://nominatim.openstreetmap.org/search?q=${q}&format=json&limit=1`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'DentalFree-Geocoder/1.0 (student project)' },
  });
  const data = await res.json();
  if (data.length > 0) {
    return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
  }
  return null;
}

async function main() {
  const providers = JSON.parse(readFileSync(DATA_PATH, 'utf-8'));
  let updated = 0;

  for (const p of providers) {
    if (p.lat !== null && p.lng !== null) continue;

    console.log(`Geocoding: ${p.providerBusinessName} — ${p.addressLine1}, ${p.city}...`);
    const result = await geocode(p.addressLine1, p.city, p.province, p.postalCode);

    if (result) {
      p.lat = result.lat;
      p.lng = result.lng;
      updated++;
      console.log(`  → ${result.lat}, ${result.lng}`);
    } else {
      console.log('  → Not found');
    }

    await sleep(1100); // respect rate limit
  }

  writeFileSync(DATA_PATH, JSON.stringify(providers, null, 2) + '\n');
  console.log(`\nDone. Updated ${updated} provider(s).`);
}

main();
