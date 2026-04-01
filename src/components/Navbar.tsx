import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const { pathname } = useLocation();

  const linkClass = (path: string) =>
    `navbar-link ${pathname === path ? 'active' : ''}`;

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">◆</span> DentalFree
        </Link>
        <div className="navbar-links">
          <Link to="/" className={linkClass('/')}>Home</Link>
          <Link to="/explore" className={linkClass('/explore')}>Explore</Link>
          <Link to="/about" className={linkClass('/about')}>About</Link>
        </div>
      </div>
    </nav>
  );
}
