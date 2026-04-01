import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Find dental discount providers near&nbsp;campus.
          </h1>
          <p className="hero-subtitle">
            DentalFree turns a static PDF provider directory into a searchable,
            map-powered student dental discount network finder — so you can
            quickly discover participating providers in your area.
          </p>
          <div className="hero-actions">
            <Link to="/explore" className="btn btn-primary">
              Explore Providers
            </Link>
            <Link to="/about" className="btn btn-outline">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      <section className="value-section">
        <h2>Why DentalFree?</h2>
        <div className="value-grid">
          <div className="value-card">
            <div className="value-icon">📄→🗺️</div>
            <h3>From PDF to Map</h3>
            <p>
              The student dental discount network directory is published as a
              multi-page PDF. DentalFree extracts that data and places it on an
              interactive map you can search and filter.
            </p>
          </div>
          <div className="value-card">
            <div className="value-icon">🔍</div>
            <h3>Search &amp; Filter</h3>
            <p>
              Find providers by name, city, province, or postal code. Toggle
              &ldquo;Near McMaster&rdquo; to see who&rsquo;s within 10&nbsp;km of
              campus.
            </p>
          </div>
          <div className="value-card">
            <div className="value-icon">📊</div>
            <h3>Visual Overview</h3>
            <p>
              See provider distribution at a glance. Click a chart bar to filter
              the map and list — everything is linked together.
            </p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to find a provider?</h2>
        <p>
          Browse the full directory on the Explore page. Start with the Hamilton
          area or search anywhere in the network.
        </p>
        <Link to="/explore" className="btn btn-primary">
          Start Exploring
        </Link>
      </section>
    </div>
  );
}
