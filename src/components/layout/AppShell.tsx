import { NavLink, Outlet } from 'react-router-dom';

const navigationItems = [
  {
    label: 'Home',
    to: '/',
  },
  {
    label: 'Game Shell',
    to: '/game',
  },
];

export function AppShell() {
  return (
    <div className="app-shell">
      <header className="app-shell__header">
        <NavLink
          to="/"
          className="brand-mark"
        >
          <img
            src="/knight.svg"
            alt=""
          />
          <span>Chess 3D</span>
        </NavLink>

        <nav
          aria-label="Primary"
          className="app-shell__nav"
        >
          {navigationItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                isActive ? 'nav-link nav-link--active' : 'nav-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="app-shell__content">
        <Outlet />
      </main>
    </div>
  );
}
