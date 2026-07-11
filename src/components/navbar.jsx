import { navigationItems, profile } from '../data/profile.js';

function Navbar({ onNavigateHome }) {
  return (
    <header className="site-header">
      <div className="nav-topline">
        <a
          className="brand"
          href="/#home"
          onClick={(event) => {
            event.preventDefault();
            onNavigateHome('#home');
          }}
          aria-label="回到首页"
        >
          <span className="brand-mark">春</span>
          <span>{profile.name}</span>
        </a>
        <a
          className="nav-action"
          href="/#contact"
          onClick={(event) => {
            event.preventDefault();
            onNavigateHome('#contact');
          }}
        >
          联系我
        </a>
      </div>
      <nav className="nav-links" aria-label="主导航">
        {navigationItems.map((item) => (
          <a
            key={item.href}
            href={`/${item.href}`}
            onClick={(event) => {
              event.preventDefault();
              onNavigateHome(item.href);
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
