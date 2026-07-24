import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

export default function ContactBanner() {
  return (
    <section className="relative overflow-hidden py-32">

      {/* Background Image */}

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504307651254-35680f356df?w=1800&q=80')",
        }}
      />

      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-black/70" />

      {/* Animated Blobs */}

      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -60, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-green-600/20 blur-3xl"
      />

      <motion.div
        animate={{
          x: [0, -120, 0],
          y: [0, 70, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-orange-500/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">

        <div className="grid gap-16 lg:grid-cols-2 items-center">

          {/* LEFT */}

          <motion.div
            initial={{
              opacity: 0,
              x: -60,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
          >

            <span className="rounded-full bg-white/10 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-green-300 backdrop-blur-md">
              Contact Us
            </span>

            <h2 className="mt-8 text-5xl font-black leading-tight text-white lg:text-6xl">
              Let's Build Kenya
              <span className="block bg-gradient-to-r from-green-400 to-orange-400 bg-clip-text text-transparent">
                Together.
              </span>
            </h2>

            <p className="mt-8 max-w-xl text-lg leading-9 text-gray-300">
              Whether you're looking for skilled professionals,
              managing properties, launching a construction project
              or partnering with Zen Studio Build, we'd love to hear
              from you.
            </p>

            <motion.button
              whileHover={{
                scale: 1.05,
                y: -2,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="mt-10 inline-flex items-center gap-2 rounded-2xl bg-green-600 px-8 py-4 font-semibold text-white shadow-xl hover:bg-green-700"
            >
              Get Started
              <ArrowRight size={18} />
            </motion.button>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{
              opacity: 0,
              x: 60,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            className="rounded-[35px] border border-white/20 bg-white/10 p-10 backdrop-blur-xl shadow-2xl"
          >

            <h3 className="text-3xl font-bold text-white">
              Get In Touch
            </h3>

            <p className="mt-3 text-gray-300">
              Reach out to our team and let's build something amazing.
            </p>

            <div className="mt-10 space-y-6">

              <div className="flex items-center gap-5">

                <div className="rounded-2xl bg-green-600 p-4 text-white">
                  <Phone size={22} />
                </div>

                <div>

                  <p className="text-sm text-gray-400">
                    Phone
                  </p>

                  <h4 className="font-semibold text-white">
                    +254 700 000 000
                  </h4>

                </div>

              </div>

              <div className="flex items-center gap-5">

                <div className="rounded-2xl bg-orange-500 p-4 text-white">
                  <Mail size={22} />
                </div>

                <div>

                  <p className="text-sm text-gray-400">
                    Email
                  </p>

                  <h4 className="font-semibold text-white">
                    info@zenstudiobuild.com
                  </h4>

                </div>

              </div>

              <div className="flex items-center gap-5">

                <div className="rounded-2xl bg-green-700 p-4 text-white">
                  <MapPin size={22} />
                </div>

                <div>

                  <p className="text-sm text-gray-400">
                    Location
                  </p>

                  <h4 className="font-semibold text-white">
                    Nairobi, Kenya
                  </h4>

                </div>

              </div>

            </div>

            {/* Socials */}

            <div className="mt-10">

              <p className="mb-5 text-gray-400">
                Follow Us
              </p>

              <div className="flex gap-4">

                {[
                  FaFacebookF,
                  FaInstagram,
                  FaLinkedinIn,
                  FaXTwitter,
                ].map((Icon, index) => (
                  <motion.a
                    key={index}
                    whileHover={{
                      y: -6,
                      scale: 1.1,
                    }}
                    href="#"
                    className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-xl text-white backdrop-blur-lg transition hover:bg-green-600"
                  >
                    <Icon />
                  </motion.a>
                ))}

              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}