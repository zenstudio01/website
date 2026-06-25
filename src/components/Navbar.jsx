import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div>
            <h1 className="text-2xl font-black text-gray-900">
              Zen<span className="text-orange-500">Studio</span><span className="text-gray-900">Build</span>
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="font-medium text-gray-600 hover:text-black">
              Home
            </a>

            <a href="#" className="font-medium text-gray-600 hover:text-black">
              About
            </a>

            <a href="#" className="font-medium text-gray-600 hover:text-black">
              Services
            </a>

            <a href="#" className="font-medium text-gray-600 hover:text-black">
              Portfolio
            </a>

            <a href="#" className="font-medium text-gray-600 hover:text-black">
              Contact
            </a>

            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold transition">
              Let's Talk
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X size={28} />
            ) : (
              <Menu size={28} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-6 flex flex-col gap-5">
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Services</a>
            <a href="#">Portfolio</a>
            <a href="#">Contact</a>

            <button className="bg-orange-500 text-white py-3 rounded-xl font-semibold">
              Let's Talk
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}