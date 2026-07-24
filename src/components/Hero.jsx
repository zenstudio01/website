import {
  ArrowRight,
  Building2,
  CheckCircle,
  PlayCircle,
  ShieldCheck,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-green-50 via-white to-orange-50 pt-28 flex items-center">

      {/* Background */}

      <div className="absolute inset-0">

        <motion.div
          animate={{
            x: [0, 120, 0],
            y: [0, -80, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-24 -left-20 h-[420px] w-[420px] rounded-full bg-green-300/20 blur-3xl"
        />

        <motion.div
          animate={{
            x: [0, -120, 0],
            y: [0, 80, 0],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-orange-300/20 blur-3xl"
        />

      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:px-10">

        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
        >

          <motion.div
            animate={{
              y: [0, -5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="inline-flex items-center gap-2 rounded-full bg-green-100 px-5 py-2 font-semibold text-green-700"
          >
            <CheckCircle size={18} />
            Building Kenya Through Technology
          </motion.div>

          <h1 className="mt-8 text-5xl font-black leading-tight text-gray-900 lg:text-7xl">

            One Digital Ecosystem

            <span className="block bg-gradient-to-r from-green-700 via-green-500 to-orange-500 bg-clip-text text-transparent">

              For Construction,
              Property &
              Skilled Workers

            </span>

          </h1>

          <p className="mt-8 max-w-xl text-lg leading-9 text-gray-600">

            <strong>Zen Studio Build</strong> owns
            <span className="font-bold text-orange-500"> UNIT </span>
            and
            <span className="font-bold text-green-600"> KASKAZI</span>,
            connecting property owners, contractors,
            suppliers and certified workers through one
            trusted digital platform that makes every
            project transparent, accountable and efficient.

          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <motion.button
              whileHover={{
                scale: 1.05,
                y: -2,
              }}
              whileTap={{
                scale: .95,
              }}
              className="flex items-center gap-2 rounded-2xl bg-green-700 px-8 py-4 font-semibold text-white shadow-xl transition hover:bg-green-800"
            >
              Explore Our Platforms
              <ArrowRight size={18} />
            </motion.button>

            <motion.button
              whileHover={{
                scale: 1.05,
              }}
              className="flex items-center gap-2 rounded-2xl border border-gray-200 bg-white px-8 py-4 font-semibold shadow-lg"
            >
              <PlayCircle size={20} />
              Watch Demo
            </motion.button>

          </div>

          {/* TRUST */}

          <div className="mt-12 flex flex-wrap gap-8">

            <div className="flex items-center gap-3">

              <ShieldCheck className="text-green-600" />

              <span className="font-medium">
                Secure Escrow Payments
              </span>

            </div>

            <div className="flex items-center gap-3">

              <Users className="text-green-600" />

              <span className="font-medium">
                Verified Professionals
              </span>

            </div>

            <div className="flex items-center gap-3">

              <Building2 className="text-green-600" />

              <span className="font-medium">
                Nationwide Coverage
              </span>

            </div>

          </div>

          {/* STATS */}

          <div className="mt-16 grid grid-cols-3 gap-8">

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
            ].map((item) => (
              <motion.div
                whileHover={{
                  y: -8,
                }}
                key={item.title}
              >
                <h2 className="text-4xl font-black text-green-700">
                  {item.number}
                </h2>

                <p className="mt-2 text-gray-500">
                  {item.title}
                </p>

              </motion.div>
            ))}

          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{
            opacity: 0,
            scale: .9,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: .8,
          }}
          className="relative flex justify-center"
        >

          {/* Rotating Circle */}

          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-10 rounded-full border border-green-300"
          />

          {/* IMAGE */}

          <motion.img
            whileHover={{
              y: -10,
              scale: 1.02,
            }}
            src="/hero.jpg"
            alt=""
            className="relative z-10 rounded-[35px] shadow-2xl"
          />

          {/* UNIT */}

          <motion.div
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="absolute right-0 top-10 z-20 rounded-3xl bg-orange-500 p-6 text-white shadow-2xl backdrop-blur-xl"
          >
            <h3 className="text-2xl font-bold">
              UNIT
            </h3>

            <p className="mt-2 text-sm text-orange-100">
              Property & Project Management
            </p>

          </motion.div>

          {/* KASKAZI */}

          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            className="absolute bottom-6 left-0 z-20 rounded-3xl border border-white/50 bg-white/80 p-6 shadow-2xl backdrop-blur-xl"
          >
            <h3 className="text-2xl font-bold text-green-700">
              KASKAZI
            </h3>

            <p className="mt-2 text-sm text-gray-600">
              Kenya's Construction Workforce Platform
            </p>

          </motion.div>

          {/* Floating Icons */}

          <motion.div
            animate={{
              y: [0, -25, 0],
              x: [0, 12, 0],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
            }}
            className="absolute left-10 top-20 h-5 w-5 rounded-full bg-green-500"
          />

          <motion.div
            animate={{
              y: [0, 20, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
            }}
            className="absolute bottom-20 right-10 h-4 w-4 rounded-full bg-orange-500"
          />

        </motion.div>

      </div>

    </section>
  );
}