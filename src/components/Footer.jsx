import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  ShieldCheck,
  FileText,
  Trash2,
} from "lucide-react";

import { Link } from "react-router-dom";

import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="mt-2 bg-[#172B4D] text-white">
      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 lg:grid-cols-4 lg:px-10">

        {/* Company Branding */}
        <div className="lg:pr-6">
          <div className="flex items-center gap-1 text-3xl font-black tracking-tight">
            <span className="text-white">CANIAN</span>
            <span className="text-[#E47C25]">BUILD</span>
          </div>

          <p className="mt-1 text-sm font-medium tracking-wider text-[#E47C25]">
            KENYA LTD
          </p>

          <div className="mt-6 h-1 w-14 rounded-full bg-[#E47C25]" />

          <p className="mt-6 leading-7 text-slate-300">
            Building Kenya through innovative technology for construction,
            property management and employment.
          </p>

          <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
            <span className="h-2 w-2 rounded-full bg-[#E47C25]" />
            Building Kenya Through Technology
          </div>
        </div>

        {/* Products */}
        <div>
          <h3 className="mb-6 text-lg font-bold text-white">
            Products
          </h3>

          <ul className="space-y-5">
            {/* UNIT */}
            <li>
              <a
                href="/#products"
                className="group flex items-center justify-between text-slate-300 transition hover:text-[#E47C25]"
              >
                <span className="font-medium">UNIT</span>

                <ArrowUpRight
                  size={16}
                  className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                />
              </a>

              {/* Kaskazi Legal Links */}
              <ul className="mt-4 space-y-4 border-l border-white/10 pl-4">

                {/* Privacy Policy */}
                <li>
                  <Link
                    to="/unit-privacy-policy"
                    className="group flex items-center gap-2.5 text-sm text-slate-400 transition-colors duration-200 hover:text-[#E47C25]"
                  >
                    <ShieldCheck
                      size={16}
                      className="shrink-0"
                    />

                    <span>Privacy Policy</span>

                    <ArrowUpRight
                      size={13}
                      className="ml-auto opacity-0 transition group-hover:opacity-100"
                    />
                  </Link>
                </li>

                {/* Terms of Service */}
                <li>
                  <Link
                    to="/unit-terms-of-service"
                    className="group flex items-center gap-2.5 text-sm text-slate-400 transition-colors duration-200 hover:text-[#E47C25]"
                  >
                    <FileText
                      size={16}
                      className="shrink-0"
                    />

                    <span>Terms of Service</span>

                    <ArrowUpRight
                      size={13}
                      className="ml-auto opacity-0 transition group-hover:opacity-100"
                    />
                  </Link>
                </li>

                {/* Account Deletion */}
                <li>
                  <a
                    href="/unit-privacy-policy/#delete"
                    className="group flex items-center gap-2.5 text-sm text-slate-400 transition-colors duration-200 hover:text-[#E47C25]"
                  >
                    <Trash2
                      size={16}
                      className="shrink-0"
                    />

                    <span>Delete Account</span>

                    <ArrowUpRight
                      size={13}
                      className="ml-auto opacity-0 transition group-hover:opacity-100"
                    />
                  </a>
                </li>

              </ul>




            </li>

            {/* KASKAZI */}
            <li>
              <a
                href="/#products"
                className="group flex items-center justify-between text-slate-300 transition hover:text-[#E47C25]"
              >
                <span className="font-medium">KASKAZI</span>

                <ArrowUpRight
                  size={16}
                  className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                />
              </a>

              {/* Kaskazi Legal Links */}
              <ul className="mt-4 space-y-4 border-l border-white/10 pl-4">

                {/* Privacy Policy */}
                <li>
                  <Link
                    to="/kaskazi-privacy-policy"
                    className="group flex items-center gap-2.5 text-sm text-slate-400 transition-colors duration-200 hover:text-[#E47C25]"
                  >
                    <ShieldCheck
                      size={16}
                      className="shrink-0"
                    />

                    <span>Privacy Policy</span>

                    <ArrowUpRight
                      size={13}
                      className="ml-auto opacity-0 transition group-hover:opacity-100"
                    />
                  </Link>
                </li>

                {/* Terms of Service */}
                <li>
                  <Link
                    to="/kaskazi-terms-of-service"
                    className="group flex items-center gap-2.5 text-sm text-slate-400 transition-colors duration-200 hover:text-[#E47C25]"
                  >
                    <FileText
                      size={16}
                      className="shrink-0"
                    />

                    <span>Terms of Service</span>

                    <ArrowUpRight
                      size={13}
                      className="ml-auto opacity-0 transition group-hover:opacity-100"
                    />
                  </Link>
                </li>

                {/* Account Deletion */}
                <li>
                  <a
                    href="/kaskazi-privacy-policy/#delete"
                    className="group flex items-center gap-2.5 text-sm text-slate-400 transition-colors duration-200 hover:text-[#E47C25]"
                  >
                    <Trash2
                      size={16}
                      className="shrink-0"
                    />

                    <span>Delete Account</span>

                    <ArrowUpRight
                      size={13}
                      className="ml-auto opacity-0 transition group-hover:opacity-100"
                    />
                  </a>
                </li>

              </ul>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="mb-6 text-lg font-bold text-white">
            Company
          </h3>

          <ul className="space-y-4 text-slate-300">
            <li>
              <a
                href="/#about"
                className="transition hover:text-[#E47C25]"
              >
                About
              </a>
            </li>

            <li>
              <a
                href="/#services"
                className="transition hover:text-[#E47C25]"
              >
                Services
              </a>
            </li>

            <li>
              <a
                href="#"
                className="transition hover:text-[#E47C25]"
              >
                Careers
              </a>
            </li>

            <li>
              <a
                href="/#contact"
                className="transition hover:text-[#E47C25]"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-6 text-lg font-bold text-white">
            Contact
          </h3>

          <div className="space-y-5 text-slate-300">

            {/* Phone */}
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/5 text-[#E47C25]">
                <Phone size={17} />
              </div>

              <a
                href="tel:+254729746333"
                className="pt-1 transition hover:text-[#E47C25]"
              >
                +254 729 746 333
              </a>
            </div>

            {/* Email */}
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/5 text-[#E47C25]">
                <Mail size={17} />
              </div>

              <a
                href="mailto:info@canianbuildkenya.com"
                className="break-all pt-1 transition hover:text-[#E47C25]"
              >
                info@canianbuildkenya.com
              </a>
            </div>

            {/* Location */}
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/5 text-[#E47C25]">
                <MapPin size={17} />
              </div>

              <span className="pt-1">
                Kenya
              </span>
            </div>

            {/* Social Media */}
            <div className="flex gap-3 pt-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-[#E47C25] hover:bg-[#E47C25] hover:text-white"
              >
                <FaFacebook />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-[#E47C25] hover:bg-[#E47C25] hover:text-white"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-[#E47C25] hover:bg-[#E47C25] hover:text-white"
              >
                <FaLinkedin />
              </a>

              <a
                href="#"
                aria-label="X"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-[#E47C25] hover:bg-[#E47C25] hover:text-white"
              >
                <FaXTwitter />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-sm md:flex-row md:items-center md:justify-between lg:px-10">

          <p className="text-slate-400">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-white">
              Canian Build Kenya Ltd
            </span>
            . All Rights Reserved.
          </p>

          <p className="text-slate-400">
            Building Kenya{" "}
            <span className="font-semibold text-[#E47C25]">
              Through Technology.
            </span>
          </p>

        </div>
      </div>

      {/* Orange Accent */}
      <div className="h-1 bg-[#E47C25]" />
    </footer>
  );
}