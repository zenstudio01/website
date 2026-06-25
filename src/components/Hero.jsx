import { ArrowRight, PlayCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-gray-50 via-orange-50 to-white flex items-center pt-24 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 80, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-20 left-20 w-72 h-72 bg-orange-300/20 rounded-full blur-3xl"
        />

        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 80, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-20 right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-6"
            >
              Technology Company • Product Builder
            </motion.span>

            <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-tight">
              Building
              <span className="bg-gradient-to-r from-orange-500 via-orange-400 to-yellow-500 bg-clip-text text-transparent">
                {" "}Digital Platforms{" "}
              </span>
              That Transform Industries.
            </h1>

            <p className="mt-8 text-lg text-gray-600 leading-relaxed max-w-xl">
              ZenBuildStudio creates innovative technology platforms that
              connect people, businesses, and services. Through products
              like Kaskazi and UNIT, we are building the future of
              service delivery, property management, and digital commerce
              across Africa.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <motion.button
                whileHover={{
                  scale: 1.05,
                  y: -2,
                }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    "0 0 0 rgba(249,115,22,0)",
                    "0 0 30px rgba(249,115,22,.35)",
                    "0 0 0 rgba(249,115,22,0)",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl font-semibold flex items-center gap-2"
              >
                Explore Our Products
                <ArrowRight size={18} />
              </motion.button>

              <motion.button
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                className="bg-white border border-gray-200 px-8 py-4 rounded-2xl font-semibold flex items-center gap-2 hover:shadow-xl transition"
              >
                <PlayCircle size={20} />
                Learn More
              </motion.button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-10 mt-14">
              <motion.div whileHover={{ y: -8 }}>
                <h3 className="text-3xl font-black text-gray-900">
                  2
                </h3>
                <p className="text-gray-500">
                  Flagship Platforms
                </p>
              </motion.div>

              <motion.div whileHover={{ y: -8 }}>
                <h3 className="text-3xl font-black text-gray-900">
                  24/7
                </h3>
                <p className="text-gray-500">
                  Platform Availability
                </p>
              </motion.div>

              <motion.div whileHover={{ y: -8 }}>
                <h3 className="text-3xl font-black text-gray-900">
                  100%
                </h3>
                <p className="text-gray-500">
                  Innovation Driven
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Rotating Ring */}
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute -inset-10 border-2 border-orange-200 rounded-full"
            />

            {/* Main Image */}
            <motion.div
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              transition={{ duration: 0.3 }}
              className="relative z-10"
            >
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200"
                alt="ZenBuildStudio"
                className="rounded-3xl shadow-2xl"
              />
            </motion.div>

            {/* Kaskazi Card */}
            <motion.div
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl shadow-xl border z-20"
            >
              <h4 className="font-bold text-gray-900">
                Kaskazi
              </h4>

              <p className="text-sm text-gray-500">
                On-Demand Services Marketplace
              </p>
            </motion.div>

            {/* UNIT Card */}
            <motion.div
              animate={{
                y: [0, 12, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
              className="absolute -top-6 -right-6 bg-orange-500 text-white p-5 rounded-2xl shadow-xl z-20"
            >
              <h4 className="font-bold">
                UNIT
              </h4>

              <p className="text-sm text-orange-100">
                Property Management Ecosystem
              </p>
            </motion.div>

            {/* Floating Decorative Elements */}
            <motion.div
              animate={{
                y: [0, -20, 0],
                x: [0, 10, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
              }}
              className="absolute top-20 -right-10 w-6 h-6 bg-orange-500 rounded-full"
            />

            <motion.div
              animate={{
                y: [0, 15, 0],
                x: [0, -10, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
              }}
              className="absolute bottom-20 -left-10 w-4 h-4 bg-orange-300 rounded-full"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}