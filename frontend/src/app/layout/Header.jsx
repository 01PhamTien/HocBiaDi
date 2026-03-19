import { NavLink } from "react-router-dom";
import { ADMIN_ADDRESS } from "../../config/admin";
import useWallet from "../../hooks/useWallet";
import { VI } from "../../i18n/vi";;

const navItems = [
  { to: "/", label: VI.nav.dashboard },
  { to: "/crowdsale", label: VI.nav.crowdsale },
  { to: "/projects", label: VI.nav.projects },
  { to: "/voting", label: VI.nav.voting },
  { to: "/treasury", label: VI.nav.treasury },
  { to: "/about", label: "About us" },
  { to: "/admin", label: VI.nav.admin, adminOnly: true },
];

export default function Header() {
  const { address, isConnected } = useWallet();

  const isAdmin =
    isConnected &&
    address &&
    ADMIN_ADDRESS &&
    address.toLowerCase() === ADMIN_ADDRESS.toLowerCase();

  const visibleNavItems = navItems.filter((item) => {
    if (item.adminOnly) return isAdmin;
    return true;
  });

  return (
    <header className="app-header glass-header gold-accent-border">
      <div className="app-header__inner">
        <NavLink to="/" className="app-brand app-brand--link">
          <h1 className="app-brand__title serif-title">{VI.header.title}</h1>
          <p className="app-brand__subtitle">{VI.header.subtitle}</p>
        </NavLink>

        <nav className="app-nav" aria-label="Main navigation">
          {visibleNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `app-nav__link ${isActive ? "app-nav__link--active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}