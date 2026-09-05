import { useState } from "react";
import { Link } from "react-router-dom";
import { Logo } from "../common/Logo";
import { mainNavigation } from "../../config/navigation";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Logo />

        {/* Desktop Navigation */}
        <nav className="desktop-navigation" aria-label="Main navigation">
          {mainNavigation.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="nav-link"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="mobile-menu-button"
          aria-label={
            mobileMenuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileMenuOpen((current) => !current)}
        >
          <span
            className={`menu-icon ${
              mobileMenuOpen ? "is-open" : ""
            }`}
            aria-hidden="true"
          >
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="mobile-navigation"
        >
          <div className="container mobile-navigation-inner">
            {mainNavigation.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="mobile-nav-link"
                onClick={closeMobileMenu}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}