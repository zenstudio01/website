import { Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <div className="flex items-center gap-3">

          {/* <img
            src="/logo.png"
            className="w-14"
          /> */}

          <div>

            <h1 className="font-bold text-2xl">
              <span className="text-green-700">ZEN</span>{" "}
              STUDIO <span className="text-red-600">BUILD</span>
            </h1>

            <p className="text-sm text-green-600">
              Building Kenya
            </p>

          </div>

        </div>

        <nav className="hidden md:flex gap-8">

          <a href="#">Home</a>

          <a href="#about">About</a>

          <a href="#products">Products</a>

          <a href="#services">Services</a>

          <a href="#contact">Contact</a>

        </nav>

        <button className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-full">
          Get Started
        </button>

      </div>

    </header>
  );
}