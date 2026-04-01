export default function AboutPage() {
  return (
    <div className="about-page">
      <header className="about-header">
        <h1>About DentalFree</h1>
        <p className="about-lead">
          A student project turning a static dental discount network provider
          listing into a usable, searchable interface.
        </p>
      </header>

      <section className="about-section">
        <h2>What is this?</h2>
        <p>
          DentalFree is a <strong>student dental discount network finder</strong>
          . It takes a publicly available PDF directory of dental providers
          participating in a student discount program and transforms it into an
          interactive map-and-list experience.
        </p>
        <p>
          The goal is <strong>accessibility and discoverability</strong> — making
          it easier for students to find providers near campus without scrolling
          through dozens of PDF pages.
        </p>
      </section>

      <section className="about-section">
        <h2>What data is included?</h2>
        <ul>
          <li>Provider business name</li>
          <li>Street address, city, province, and postal code</li>
          <li>Phone number</li>
          <li>Approximate geographic coordinates (where available)</li>
        </ul>
      </section>

      <section className="about-section">
        <h2>What data is NOT included?</h2>
        <p>
          The source directory does <strong>not</strong> contain — and therefore
          this tool does <strong>not</strong> display — the following:
        </p>
        <ul>
          <li>Pricing or fee schedules</li>
          <li>Patient reviews or ratings</li>
          <li>Office hours or availability</li>
          <li>Specific services offered</li>
          <li>Quality or accreditation data</li>
        </ul>
        <p>
          Because of these limitations, DentalFree focuses on{' '}
          <strong>access, location, and discoverability</strong> rather than
          recommending the &ldquo;best&rdquo; or &ldquo;cheapest&rdquo;
          provider. Always contact a provider directly to confirm services,
          hours, and current participation in the discount network.
        </p>
      </section>

      <section className="about-section">
        <h2>How was this built?</h2>
        <p>
          DentalFree is built with <strong>React</strong>,{' '}
          <strong>TypeScript</strong>, and <strong>Vite</strong>. The map uses{' '}
          <strong>Leaflet</strong> with OpenStreetMap tiles. Charts are rendered
          with <strong>Recharts</strong>. The app is a static site with no
          backend — all data is bundled at build time from a local JSON file
          extracted from the original PDF directory.
        </p>
      </section>

      <section className="about-section">
        <h2>Disclaimer</h2>
        <p>
          This is a student prototype created for educational purposes. It is
          not affiliated with any dental insurance provider or educational
          institution. The information presented may not be current. This tool
          does not provide medical advice. Always verify provider participation
          directly before making appointments.
        </p>
      </section>
    </div>
  );
}
