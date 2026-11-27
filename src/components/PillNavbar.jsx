import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';

export default function PillNavbar({ activeSection, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  const activeLabel =
    NAV_ITEMS.find((item) => item.id === activeSection)?.label || 'COVER';

  return (
    <header className="nav-wrapper">
      <div className="container">
        <nav className="pill-navbar" aria-label="Navigasi Utama Portofolio">
          <ul className="pill-nav-links">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelect(item.id);
                    }}
                    className={`pill-nav-link ${
                      isActive ? 'pill-nav-link--active' : ''
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mobile-nav-bar">
          <div className="mobile-nav-trigger-row">
            <span className="mobile-nav-brand">
              Lovita Raehani Putri · {activeLabel}
            </span>
            <button
              type="button"
              className="mobile-nav-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle menu navigasi"
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
              <span>{mobileOpen ? 'Tutup' : 'Menu'}</span>
            </button>
          </div>

          {mobileOpen && (
            <div className="mobile-nav-drawer" role="menu">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelect(item.id);
                    }}
                    className={`pill-nav-link ${
                      isActive ? 'pill-nav-link--active' : ''
                    }`}
                    role="menuitem"
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
