import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/#services" },
  { name: "Platforms", path: "/#platforms" },
  { name: "User Tiers", path: "/#user-tiers" },
  { name: "Testimonials", path: "/#testimonials" },
  { name: "Contact", path: "/#contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  // Change navbar appearance when scrolling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle navigation and section scrolling
  useEffect(() => {
    setMobileMenuOpen(false);

    const timeout = setTimeout(() => {
      if (location.hash) {
        const section = document.getElementById(
          location.hash.substring(1)
        );

        if (section) {
          section.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      } else {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }
    }, 100);

    return () => clearTimeout(timeout);
  }, [location]);

  // Close mobile menu when Escape is pressed
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () =>
      window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isActive = (path) =>
    `${location.pathname}${location.hash}` === path;

  return (
    <header
      className={`
        fixed top-0 left-0 w-full z-50
        transition-all duration-300
        ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-md"
            : "bg-white/90 backdrop-blur-md shadow-sm"
        }
      `}
    >
      <div
        className={`
          max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
          flex justify-between items-center gap-6
          transition-all duration-300
          ${scrolled ? "py-2" : "py-3"}
        `}
      >
        {/* Logo */}
        <Link
          to="/"
          aria-label="Go to homepage"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center shrink-0"
        >
          <img
            src="/logo.png"
            alt="Canian Build Kenya Ltd"
            className={`
              w-auto object-contain
              transition-all duration-300 hover:opacity-80
              ${
                scrolled
                  ? "h-12 lg:h-16"
                  : "h-16 lg:h-20"
              }
            `}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-8"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              aria-current={
                isActive(link.path) ? "location" : undefined
              }
              className={`
                relative py-2 text-sm font-semibold
                whitespace-nowrap transition-colors duration-200
                ${
                  isActive(link.path)
                    ? "text-[#E47C25]"
                    : "text-[#172B4D] hover:text-[#E47C25]"
                }
              `}
            >
              {link.name}

              {isActive(link.path) && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 rounded-full bg-[#E47C25]" />
              )}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <Link
          to="/#contact"
          className="
            hidden lg:inline-flex items-center justify-center
            gap-2 bg-[#172B4D] hover:bg-[#E47C25]
            text-white font-semibold text-sm
            px-6 py-3.5 rounded-full shrink-0
            transition-all duration-300
            hover:shadow-lg group
          "
        >
          Get Started

          <ArrowRight
            size={17}
            className="group-hover:translate-x-1 transition-transform"
          />
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={
            mobileMenuOpen ? "Close menu" : "Open menu"
          }
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          className="
            lg:hidden w-11 h-11 rounded-xl
            flex items-center justify-center
            bg-slate-100 hover:bg-orange-50
            text-[#172B4D] hover:text-[#E47C25]
            transition-colors
          "
        >
          {mobileMenuOpen ? (
            <X size={25} />
          ) : (
            <Menu size={25} />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="
            lg:hidden bg-white border-t border-slate-100
            shadow-xl max-h-[80vh] overflow-y-auto
          "
        >
          <nav
            aria-label="Mobile navigation"
            className="max-w-7xl mx-auto px-4 sm:px-6 py-5"
          >
            <div className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={
                    isActive(link.path)
                      ? "location"
                      : undefined
                  }
                  className={`
                    flex items-center justify-between
                    px-4 py-3.5 rounded-xl
                    text-sm font-semibold transition-all
                    ${
                      isActive(link.path)
                        ? "bg-orange-50 text-[#E47C25]"
                        : "text-[#172B4D] hover:bg-slate-50 hover:text-[#E47C25]"
                    }
                  `}
                >
                  {link.name}

                  <ArrowRight size={16} />
                </Link>
              ))}
            </div>

            {/* Mobile CTA */}
            <Link
              to="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="
                flex items-center justify-center gap-2
                w-full mt-5 px-6 py-4 rounded-xl
                bg-[#172B4D] hover:bg-[#E47C25]
                text-white font-semibold text-sm
                transition-all duration-300
              "
            >
              Get Started

              <ArrowRight size={18} />
            </Link>

            <div className="mt-6 pt-4 border-t border-slate-100">
              <p className="text-center text-xs text-slate-400">
                Canian Build Kenya Ltd
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}