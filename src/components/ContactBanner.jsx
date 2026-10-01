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
    <section
      id="contact"
      className="relative overflow-hidden bg-[#172B4D] py-28 lg:py-32"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1800&q=80')",
        }}
      />

      {/* Navy + Dark Overlay */}
      <div className="absolute inset-0 bg-[#172B4D]/90" />
      <div className="absolute inset-0 bg-black/30" />

      {/* Animated Navy Glow */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -60, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#172B4D]/60 blur-3xl"
      />

      {/* Animated Orange Glow */}
      <motion.div
        animate={{
          x: [0, -120, 0],
          y: [0, 70, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-[#E47C25]/25 blur-3xl"
      />

      {/* Decorative Orange Circle */}
      <div className="absolute right-[15%] top-20 h-32 w-32 rounded-full border border-[#E47C25]/20" />
      <div className="absolute bottom-20 left-[10%] h-20 w-20 rounded-full border border-white/10" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-2">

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
            transition={{
              duration: 0.8,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
          >
            {/* Eyebrow */}
            <span className="inline-flex rounded-full border border-[#E47C25]/30 bg-[#E47C25]/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#E47C25] backdrop-blur-md">
              Contact Us
            </span>

            {/* Heading */}
            <h2 className="mt-8 text-5xl font-black leading-[1.05] text-white lg:text-6xl xl:text-7xl">
              Let's Build Kenya
              <span className="block bg-gradient-to-r from-[#E47C25] to-orange-300 bg-clip-text text-transparent">
                Together.
              </span>
            </h2>

            {/* Description */}
            <p className="mt-8 max-w-xl text-lg leading-9 text-slate-300">
              Whether you're looking for skilled professionals,
              managing properties, launching a construction project
              or partnering with Canian Build Kenya Ltd, we'd love to hear
              from you.
            </p>

            {/* CTA */}
            <motion.button
              whileHover={{
                scale: 1.05,
                y: -3,
              }}
              whileTap={{
                scale: 0.96,
              }}
              className="group mt-10 inline-flex items-center gap-3 rounded-2xl bg-[#E47C25] px-8 py-4 font-bold text-white shadow-xl shadow-black/20 transition-all duration-300 hover:bg-[#C96316]"
            >
              Get Started

              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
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
            transition={{
              duration: 0.8,
              delay: 0.15,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            className="relative overflow-hidden rounded-[35px] border border-white/15 bg-white/10 p-8 shadow-2xl backdrop-blur-xl lg:p-10"
          >
            {/* Card Accent */}
            <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-[#E47C25]/20 blur-3xl" />

            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-white">
                Get In Touch
              </h3>

              <p className="mt-3 text-slate-300">
                Reach out to our team and let's build something amazing.
              </p>

              {/* Contact Details */}
              <div className="mt-10 space-y-6">

                {/* Phone */}
                <motion.div
                  whileHover={{
                    x: 5,
                  }}
                  className="group flex items-center gap-5"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#172B4D] text-white shadow-lg ring-1 ring-white/10 transition-all duration-300 group-hover:bg-[#E47C25]">
                    <Phone size={22} />
                  </div>

                  <div>
                    <p className="text-sm text-slate-400">
                      Phone
                    </p>

                    <h4 className="font-semibold text-white">
                      +254 700 000 000
                    </h4>
                  </div>
                </motion.div>

                {/* Email */}
                <motion.div
                  whileHover={{
                    x: 5,
                  }}
                  className="group flex items-center gap-5"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#E47C25] text-white shadow-lg transition-all duration-300 group-hover:bg-[#C96316]">
                    <Mail size={22} />
                  </div>

                  <div>
                    <p className="text-sm text-slate-400">
                      Email
                    </p>

                    <h4 className="break-all font-semibold text-white">
                      info@canianbuild.co.ke
                    </h4>
                  </div>
                </motion.div>

                {/* Location */}
                <motion.div
                  whileHover={{
                    x: 5,
                  }}
                  className="group flex items-center gap-5"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#172B4D] text-white shadow-lg ring-1 ring-white/10 transition-all duration-300 group-hover:bg-[#E47C25]">
                    <MapPin size={22} />
                  </div>

                  <div>
                    <p className="text-sm text-slate-400">
                      Location
                    </p>

                    <h4 className="font-semibold text-white">
                      Nairobi, Kenya
                    </h4>
                  </div>
                </motion.div>
              </div>

              {/* Divider */}
              <div className="my-10 h-px bg-white/10" />

              {/* Socials */}
              <div>
                <p className="mb-5 text-sm font-medium uppercase tracking-wider text-slate-400">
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
                      whileTap={{
                        scale: 0.95,
                      }}
                      href="#"
                      className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-xl text-white backdrop-blur-lg transition-all duration-300 hover:border-[#E47C25] hover:bg-[#E47C25]"
                    >
                      <Icon />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Orange Line */}
      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-[#E47C25] to-transparent opacity-80" />
    </section>
  );
}