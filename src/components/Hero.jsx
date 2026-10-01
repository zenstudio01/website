import {
  ArrowRight,
  Building2,
  CheckCircle,
  PlayCircle,
  ShieldCheck,
  Users,
  Hammer,
  HardHat,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-white to-orange-50/40 pt-28 flex items-center">

      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">

        {/* Navy glow */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -70, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-32 -left-32 h-[500px] w-[500px] rounded-full bg-[#172B4D]/10 blur-3xl"
        />

        {/* Orange glow */}
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 80, 0],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-[#E47C25]/10 blur-3xl"
        />

        {/* Decorative construction lines */}
        <div className="absolute right-0 top-32 hidden lg:block h-[500px] w-[500px] opacity-30">
          <div className="absolute inset-0 rounded-full border border-[#172B4D]/20" />
          <div className="absolute inset-12 rounded-full border border-[#E47C25]/20" />
          <div className="absolute inset-24 rounded-full border border-[#172B4D]/10" />
        </div>

        {/* Small floating dots */}
        <div className="absolute left-[8%] top-[25%] h-2 w-2 rounded-full bg-[#E47C25]" />
        <div className="absolute right-[15%] top-[20%] h-3 w-3 rounded-full bg-[#172B4D]/30" />
        <div className="absolute bottom-[20%] left-[45%] h-2 w-2 rounded-full bg-[#E47C25]/60" />
      </div>

      {/* ================= CONTENT ================= */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">

        {/* ================= LEFT ================= */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          {/* Badge */}
          <motion.div
            animate={{
              y: [0, -5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[#E47C25]/20 bg-[#E47C25]/10 px-5 py-2.5 text-sm font-bold text-[#172B4D] shadow-sm"
          >
            <CheckCircle
              size={18}
              className="text-[#E47C25]"
            />

            Building Kenya Through Technology
          </motion.div>

          {/* Heading */}
          <h1 className="mt-8 text-5xl font-black leading-[1.05] tracking-tight text-[#172B4D] lg:text-7xl">

            One Digital Ecosystem

            <span className="mt-3 block bg-gradient-to-r from-[#172B4D] via-[#243B64] to-[#E47C25] bg-clip-text text-transparent">
              For Construction,
              <br />
              Property & Skilled Workers
            </span>

          </h1>

          {/* Description */}
          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-600">

            <strong className="text-[#172B4D]">
              Canian Build Kenya Ltd
            </strong>{" "}
            owns

            <span className="font-bold text-[#E47C25]">
              {" "}UNIT{" "}
            </span>

            and

            <span className="font-bold text-[#172B4D]">
              {" "}KASKAZI
            </span>,

            connecting property owners, contractors,
            suppliers and certified workers through one
            trusted digital platform that makes every
            project transparent, accountable and efficient.

          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">

            <motion.button
              whileHover={{
                scale: 1.04,
                y: -3,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="group flex items-center gap-3 rounded-2xl bg-[#172B4D] px-8 py-4 font-bold text-white shadow-xl shadow-[#172B4D]/20 transition-all hover:bg-[#243B64]"
            >
              Explore Our Platforms

              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </motion.button>

            <motion.button
              whileHover={{
                scale: 1.04,
                y: -3,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-8 py-4 font-bold text-[#172B4D] shadow-lg transition-all hover:border-[#E47C25]/40 hover:shadow-xl"
            >
              <PlayCircle
                size={21}
                className="text-[#E47C25]"
              />

              Watch Demo
            </motion.button>

          </div>

          {/* ================= TRUST ================= */}
          <div className="mt-12 grid gap-5 sm:grid-cols-3">

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#172B4D]/10">
                <ShieldCheck
                  size={21}
                  className="text-[#172B4D]"
                />
              </div>

              <span className="text-sm font-semibold text-gray-700">
                Secure Escrow Payments
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E47C25]/10">
                <Users
                  size={21}
                  className="text-[#E47C25]"
                />
              </div>

              <span className="text-sm font-semibold text-gray-700">
                Verified Professionals
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#172B4D]/10">
                <Building2
                  size={21}
                  className="text-[#172B4D]"
                />
              </div>

              <span className="text-sm font-semibold text-gray-700">
                Nationwide Coverage
              </span>
            </div>

          </div>

          {/* ================= STATS ================= */}
          <div className="mt-14 grid grid-cols-3 gap-6 border-t border-gray-200 pt-8">

            {[
              {
                number: "2",
                title: "Flagship Platforms",
              },
              {
                number: "24/7",
                title: "Availability",
              },
              {
                number: "100%",
                title: "Digital Accountability",
              },
            ].map((item, index) => (

              <motion.div
                whileHover={{
                  y: -6,
                }}
                key={item.title}
                className="group"
              >

                <h2
                  className={`text-3xl font-black lg:text-4xl ${
                    index === 1
                      ? "text-[#E47C25]"
                      : "text-[#172B4D]"
                  }`}
                >
                  {item.number}
                </h2>

                <p className="mt-2 text-xs font-medium leading-5 text-gray-500 sm:text-sm">
                  {item.title}
                </p>

              </motion.div>

            ))}

          </div>

        </motion.div>

        {/* ================= RIGHT ================= */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9,
            x: 40,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            x: 0,
          }}
          transition={{
            duration: 0.9,
          }}
          className="relative flex min-h-[550px] items-center justify-center"
        >

          {/* Rotating outer circle */}
          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[440px] w-[440px] rounded-full border border-dashed border-[#172B4D]/20"
          />

          {/* Second rotating circle */}
          <motion.div
            animate={{
              rotate: -360,
            }}
            transition={{
              duration: 50,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[500px] w-[500px] rounded-full border border-[#E47C25]/10"
          />

          {/* Image container */}
          <motion.div
            whileHover={{
              y: -8,
              scale: 1.015,
            }}
            transition={{
              duration: 0.3,
            }}
            className="relative z-10 w-full max-w-[520px]"
          >

            {/* Orange accent behind image */}
            <div className="absolute -right-4 -top-4 h-full w-full rounded-[40px] bg-[#E47C25]/20" />

            {/* Image */}
            <div className="relative overflow-hidden rounded-[35px] border-8 border-white bg-white shadow-2xl">

              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=85"
                alt="Construction and property development"
                className="h-[500px] w-full object-cover"
              />

              {/* Image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#172B4D]/70 via-transparent to-transparent" />

              {/* Bottom image label */}
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/20 bg-[#172B4D]/70 p-4 text-white backdrop-blur-md">

                <div>
                  <p className="text-xs uppercase tracking-widest text-white/70">
                    Canian Build
                  </p>

                  <p className="mt-1 font-bold">
                    Design. Develop. Build.
                  </p>
                </div>

                <Hammer
                  size={26}
                  className="text-[#E47C25]"
                />

              </div>

            </div>

          </motion.div>

          {/* ================= UNIT CARD ================= */}
          <motion.div
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="absolute right-0 top-12 z-20 w-[190px] rounded-3xl border border-white/40 bg-[#E47C25] p-5 text-white shadow-2xl"
          >

            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
              <Building2 size={21} />
            </div>

            <h3 className="text-2xl font-black">
              UNIT
            </h3>

            <p className="mt-2 text-xs leading-5 text-orange-100">
              Property & Project Management
            </p>

          </motion.div>

          {/* ================= KASKAZI CARD ================= */}
          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            className="absolute bottom-10 left-0 z-20 w-[215px] rounded-3xl border border-white/60 bg-white/90 p-5 shadow-2xl backdrop-blur-xl"
          >

            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#172B4D]/10">
              <HardHat
                size={21}
                className="text-[#E47C25]"
              />
            </div>

            <h3 className="text-2xl font-black text-[#172B4D]">
              KASKAZI
            </h3>

            <p className="mt-2 text-xs leading-5 text-gray-600">
              Kenya's Construction Workforce Platform
            </p>

          </motion.div>

          {/* ================= FLOATING ELEMENTS ================= */}

          <motion.div
            animate={{
              y: [0, -25, 0],
              x: [0, 12, 0],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
            }}
            className="absolute left-4 top-16 flex h-10 w-10 items-center justify-center rounded-xl bg-[#172B4D] text-white shadow-lg"
          >
            <Building2 size={18} />
          </motion.div>

          <motion.div
            animate={{
              y: [0, 20, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
            }}
            className="absolute bottom-24 right-4 flex h-9 w-9 items-center justify-center rounded-xl bg-[#E47C25] text-white shadow-lg"
          >
            <Hammer size={17} />
          </motion.div>

        </motion.div>

      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />

    </section>
  );
}