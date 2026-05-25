import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <section className="hero-panel">
      <div className="hero-panel__copy">
        <h1>3D Chess, built to grow</h1>
        <p className="hero-panel__lede">
          This scaffold sets up the browser runtime, route structure, test
          harness, and code-quality tooling for the 3D chess experience.
        </p>
        <div className="hero-panel__actions">
          <Link
            to="/game"
            className="button button--primary"
          >
            Open the game shell
          </Link>
        </div>
      </div>

      <aside className="status-card">
        <p className="status-card__label">Included now</p>
        <ul className="status-card__list">
          <li>Typed React + Vite scaffold</li>
          <li>Landing route and game shell route</li>
          <li>Lint, test, build, and format scripts</li>
          <li>Three.js-ready dependency baseline</li>
        </ul>
      </aside>
    </section>
  );
}
