# DentalFree

**Student Dental Discount Network Finder**

A polished React + TypeScript + Vite prototype that transforms a static PDF provider directory into a searchable, map-powered interface for students to discover dental discount network providers near campus.

> **Note:** This is a student project. It does not provide medical advice, ratings, or pricing. Always contact providers directly to confirm services and participation.

---

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

The dev server runs at `http://localhost:5173` by default.

---

## Deploying to Vercel

### Option A: GitHub Integration (recommended)

1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com) and import the repository.
3. Vercel auto-detects Vite — no special configuration needed.
4. Click **Deploy**.

### Option B: Vercel CLI

```bash
npm i -g vercel
vercel
```

Follow the prompts. Vercel will detect the Vite framework and deploy automatically.

### SPA Routing

For client-side routing to work on Vercel, a `vercel.json` rewrites config is included (if not, create one):

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## Replacing Sample Data with Real Data

The app ships with sample data in `src/data/providers.sample.json`.

To use your own cleaned data from the source PDF:

1. Extract provider records from the PDF into JSON matching this shape:

```json
{
  "providerBusinessName": "string",
  "addressLine1": "string",
  "city": "string",
  "province": "string",
  "postalCode": "string",
  "phoneNo": "string",
  "lat": null,
  "lng": null
}
```

2. Save as `src/data/providers.sample.json` (replace the existing file).

3. *(Optional)* Run the geocoding script to fill in coordinates:

```bash
node scripts/geocodeProviders.mjs
```

This uses the free OpenStreetMap Nominatim API (1 request/second).  
Providers without coordinates still appear in the list and filters —  
they're just not plotted on the map.

4. Rebuild and deploy:

```bash
npm run build
```

---

## Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── CityBarChart.tsx
│   ├── EmptyState.tsx
│   ├── FilterPanel.tsx
│   ├── Footer.tsx
│   ├── Layout.tsx
│   ├── Navbar.tsx
│   ├── ProviderDetailCard.tsx
│   ├── ProviderList.tsx
│   ├── ProviderMap.tsx
│   ├── SearchBar.tsx
│   └── StatCard.tsx
├── data/
│   └── providers.sample.json  # Sample dataset
├── pages/
│   ├── AboutPage.tsx
│   ├── ExplorePage.tsx
│   └── HomePage.tsx
├── types/
│   └── provider.ts            # TypeScript types
├── utils/
│   └── providers.ts           # Filtering, grouping, distance
├── App.tsx
├── main.tsx
└── index.css
scripts/
└── geocodeProviders.mjs       # Optional geocoding helper
```

---

## Tech Stack

- **React 19** with TypeScript
- **Vite 6** for build tooling
- **React Router 7** for client-side routing
- **Leaflet** for interactive maps
- **Recharts** for data visualization
- **OpenStreetMap** tiles (no API key required)

---

## License

Student project — educational use only.
