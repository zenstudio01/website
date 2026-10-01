import { Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center">
          <img
            src="/logo.png"
            alt="Canian Build Kenya Ltd"
            className="h-14 w-auto object-contain"
          />
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex gap-8 text-[#172B4D] font-medium">
          <a href="#" className="hover:text-[#E47C25] transition-colors">
            Home
          </a>

          <a href="#about" className="hover:text-[#E47C25] transition-colors">
            About
          </a>

          <a href="#products" className="hover:text-[#E47C25] transition-colors">
            Products
          </a>

          <a href="#services" className="hover:text-[#E47C25] transition-colors">
            Services
          </a>

          <a href="#contact" className="hover:text-[#E47C25] transition-colors">
            Contact
          </a>
        </nav>

        {/* CTA */}
        <button
          className="
            bg-[#172B4D]
            hover:bg-[#E47C25]
            text-white
            px-6
            py-3
            rounded-full
            transition-all
            duration-300
          "
        >
          Get Started
        </button>

      </div>
    </header>
  );
}