import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { useTheme } from "../hooks/useTheme";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

// These pages use the dark "night" look; every other page keeps the light one.
const nightPaths = ["/", "/about", "/contact", "/search"];

const themes = {
  light: {
    nav: "bg-white border-b border-gray-100",
    navScrolled: "bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100",
    logo: "text-xl font-extrabold text-gray-900 tracking-tight",
    logoAccent: "text-primary",
    link: "text-gray-600 hover:text-primary hover:bg-gray-50",
    linkActive: "text-primary bg-primary/8",
    underline: "bg-primary",
    cta: "bg-primary hover:bg-primary/90 text-white font-medium rounded-full shadow-sm shadow-primary/20 hover:shadow-md",
    toggle: "text-gray-600 hover:text-primary hover:bg-gray-50",
    divider: "border-gray-100",
  },
  night: {
    nav: "night bg-night text-mist",
    navScrolled: "night bg-night text-mist border-b border-night-line/50",
    logo: "night-display text-[2.125rem] leading-none font-black text-mist",
    logoAccent: "night-display",
    link: "text-mist hover:text-marquee",
    linkActive: "text-marquee",
    underline: "bg-marquee",
    cta: "bg-marquee hover:bg-mist text-night font-bold",
    toggle: "text-mist hover:text-marquee",
    divider: "border-night-line/50",
  },
};

const NavSearch = ({ className = "", onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  return (
    <form role="search" onSubmit={handleSubmit} className={className}>
      <input
        type="search"
        aria-label="Search articles"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search"
        className="w-full h-11 px-3.5 bg-night text-mist placeholder:text-haze border border-night-line"
      />
    </form>
  );
};

const ThemeToggle = ({ mode, onToggle, className = "" }) => (
  <button
    type="button"
    onClick={onToggle}
    aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    className={`w-11 h-11 shrink-0 flex items-center justify-center border border-night-line text-mist hover:text-marquee hover:border-marquee cursor-pointer transition-colors ${className}`}
  >
    <svg aria-hidden="true" className="w-5.5 h-5.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {mode === "dark" ? (
        <>
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
        </>
      ) : (
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
      )}
    </svg>
  </button>
);

const Navbar = () => {
  const { token } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();
  const { mode, toggleMode } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isNight =
    nightPaths.includes(location.pathname.replace(/(.)\/+$/, "$1")) || location.pathname.startsWith("/blog/");
  // The search page has its own, larger search box.
  const showNavSearch = isNight && location.pathname !== "/search";
  const isAdmin = location.pathname.includes("admin");
  const theme = isNight ? themes.night : themes.light;
  const isActive = (path) => location.pathname === path;

  const handleSearch = (query) => {
    setIsMobileMenuOpen(false);
    navigate(query ? `/search?q=${encodeURIComponent(query)}` : "/search");
  };

  // Signed-in admin pages have their own sidebar.
  if (isAdmin && token) return null;

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? theme.navScrolled : theme.nav}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between gap-6 h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className={theme.logo}>
              Blog<span className={theme.logoAccent}>Nest</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {!isAdmin &&
              navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-current={isActive(link.path) ? "page" : undefined}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive(link.path) ? theme.linkActive : theme.link
                  }`}
                >
                  {link.name}
                  {isActive(link.path) && (
                    <span className={`absolute bottom-1 left-4 right-4 h-0.5 rounded-full ${theme.underline}`} />
                  )}
                </Link>
              ))}
          </div>

          {/* Search and auth */}
          <div className="hidden md:flex items-center gap-2">
            {showNavSearch && <NavSearch onSearch={handleSearch} className="w-28 lg:w-64" />}
            {isNight && <ThemeToggle mode={mode} onToggle={toggleMode} />}
              <Link
                to="/admin"
                className={`flex items-center gap-2 text-sm px-5 transition-all duration-200 whitespace-nowrap ${isNight ? "h-11" : "py-2"} ${theme.cta}`}
              >
                {token ? "Dashboard" : "Get Started"}
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
          </div>

          {/* Mobile theme toggle and hamburger */}
          <div className="md:hidden flex items-center gap-3">
          {isNight && <ThemeToggle mode={mode} onToggle={toggleMode} />}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`p-3 -mr-3 rounded-lg transition-all ${theme.toggle}`}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className={`md:hidden border-t py-3 pb-4 space-y-1 ${theme.divider}`}>
            {showNavSearch && <NavSearch onSearch={handleSearch} className="px-4 pb-2" />}
            {!isAdmin &&
              navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive(link.path) ? theme.linkActive : theme.link
                  }`}
                >
                  {link.name}
                </Link>
              ))}

            <div className="pt-2 px-4">
                <Link
                  to="/admin"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block text-center text-sm px-5 py-3 ${theme.cta}`}
                >
                  {token ? "Dashboard" : "Get Started"}
                </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
