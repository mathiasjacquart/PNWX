import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import logoImage from "../assets/img/logo.png";

export default function Header() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path) => {
    return location.pathname === path;
  };

  // Close menu when route changes
  useEffect(() => {
    const closeMenu = () => {
      if (isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    closeMenu();
  }, [location.pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity z-50"
          >
            <img
              src={logoImage}
              alt="PNWX Logo"
              className="h-10 md:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation links */}
          <ul className="hidden md:flex items-center space-x-4 lg:space-x-8">
            <li>
              <Link
                to="/categories"
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  isActive("/categories")
                    ? "bg-[var(--color-primary)] text-white"
                    : "text-[var(--color-dark)] hover:bg-[var(--color-light)] hover:text-[var(--color-primary)]"
                }`}
              >
                Categories
              </Link>
            </li>
            <li>
              <Link
                to="/delivery"
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  isActive("/delivery")
                    ? "bg-[var(--color-primary)] text-white"
                    : "text-[var(--color-dark)] hover:bg-[var(--color-light)] hover:text-[var(--color-primary)]"
                }`}
              >
                Delivery
              </Link>
            </li>
            <li>
              <Link
                to="/payment"
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  isActive("/payment")
                    ? "bg-[var(--color-primary)] text-white"
                    : "text-[var(--color-dark)] hover:bg-[var(--color-light)] hover:text-[var(--color-primary)]"
                }`}
              >
                Payment
              </Link>
            </li>
          </ul>

          {/* Burger Menu Button - Mobile only */}
          <button
            onClick={toggleMenu}
            className="md:hidden flex flex-col items-center justify-center w-10 h-10 space-y-1.5 z-50 focus:outline-none"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <span
              className={`block w-6 h-0.5 bg-[var(--color-dark)] transition-all duration-300 ${
                isMenuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            ></span>
            <span
              className={`block w-6 h-0.5 bg-[var(--color-dark)] transition-all duration-300 ${
                isMenuOpen ? "opacity-0" : "opacity-100"
              }`}
            ></span>
            <span
              className={`block w-6 h-0.5 bg-[var(--color-dark)] transition-all duration-300 ${
                isMenuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            ></span>
          </button>
        </nav>

        {/* Mobile Menu Overlay */}
        <div
          className={`fixed inset-0 bg-black/50 transition-opacity duration-300 md:hidden z-40 ${
            isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          onClick={toggleMenu}
        ></div>

        {/* Mobile Menu */}
        <div
          className={`fixed top-0 right-0 h-full w-64 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-40 md:hidden ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full pt-20 px-6">
            <Link
              to="/categories"
              onClick={toggleMenu}
              className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 mb-2 ${
                isActive("/categories")
                  ? "bg-[var(--color-primary)] text-white"
                  : "text-[var(--color-dark)] hover:bg-[var(--color-light)] hover:text-[var(--color-primary)]"
              }`}
            >
              Categories
            </Link>
            <Link
              to="/delivery"
              onClick={toggleMenu}
              className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 mb-2 ${
                isActive("/delivery")
                  ? "bg-[var(--color-primary)] text-white"
                  : "text-[var(--color-dark)] hover:bg-[var(--color-light)] hover:text-[var(--color-primary)]"
              }`}
            >
              Delivery
            </Link>
            <Link
              to="/payment"
              onClick={toggleMenu}
              className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 mb-2 ${
                isActive("/payment")
                  ? "bg-[var(--color-primary)] text-white"
                  : "text-[var(--color-dark)] hover:bg-[var(--color-light)] hover:text-[var(--color-primary)]"
              }`}
            >
              Payment
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
