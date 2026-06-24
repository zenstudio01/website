import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import {
  Globe,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <h2 className="text-3xl font-black">
              Zen<span className="text-orange-500">Studio</span>
            </h2>

            <p className="text-slate-400 mt-5 leading-relaxed">
              We create stunning digital experiences, modern websites,
              mobile applications, branding solutions, and custom software
              that help businesses grow.
            </p>

            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="bg-slate-800 hover:bg-orange-500 transition p-3 rounded-xl"
              >
               <FaFacebookF size={18} />
              </a>

              <a
                href="#"
                className="bg-slate-800 hover:bg-orange-500 transition p-3 rounded-xl"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="#"
                className="bg-slate-800 hover:bg-orange-500 transition p-3 rounded-xl"
              >
                <FaXTwitter size={18} />
              </a>

              <a
                href="#"
                className="bg-slate-800 hover:bg-orange-500 transition p-3 rounded-xl"
              >
                <FaLinkedinIn size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-slate-400">
              <li>
                <a href="#" className="hover:text-orange-500 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-orange-500 transition">
                  About Us
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-orange-500 transition">
                  Services
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-orange-500 transition">
                  Portfolio
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-orange-500 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-5">
              Services
            </h3>

            <ul className="space-y-3 text-slate-400">
              <li>Web Development</li>
              <li>Mobile App Development</li>
              <li>UI/UX Design</li>
              <li>Brand Identity</li>
              <li>Digital Marketing</li>
              <li>SEO Optimization</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-5">
              Contact Us
            </h3>

            <div className="space-y-4 text-slate-400">
              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="text-orange-500 mt-1"
                />
                <span>
                  Nairobi, Kenya
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone
                  size={18}
                  className="text-orange-500"
                />
                <span>
                  +254 700 000 000
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Mail
                  size={18}
                  className="text-orange-500"
                />
                <span>
                  hello@zenstudio.co.ke
                </span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-6">
              <h4 className="font-semibold mb-3">
                Subscribe
              </h4>

              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-3 rounded-l-xl bg-slate-800 border border-slate-700 outline-none"
                />

                <button className="bg-orange-500 hover:bg-orange-600 px-5 rounded-r-xl font-semibold transition">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-800 mt-14 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Zen Studio. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-orange-500 transition">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-orange-500 transition">
              Terms of Service
            </a>

            <a href="#" className="hover:text-orange-500 transition">
              Cookies Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}