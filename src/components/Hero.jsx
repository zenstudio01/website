import { ArrowRight, PlayCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-50 to-orange-50 flex items-center pt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Creative Digital Agency
            </span>

            <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-tight">
              We Build
              <span className="text-orange-500"> Digital </span>
              Experiences That Inspire.
            </h1>

            <p className="mt-8 text-lg text-gray-600 leading-relaxed max-w-xl">
              Zen Studio helps businesses transform ideas into
              exceptional digital products, websites, branding,
              and creative experiences that drive growth.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <button className="bg-orange-500 hover:bg-orange-600 transition text-white px-8 py-4 rounded-2xl font-semibold flex items-center gap-2">
                Start Project
                <ArrowRight size={18} />
              </button>

              <button className="bg-white border border-gray-200 px-8 py-4 rounded-2xl font-semibold flex items-center gap-2 hover:shadow-lg transition">
                <PlayCircle size={20} />
                Watch Demo
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-10 mt-14">
              <div>
                <h3 className="text-3xl font-black text-gray-900">
                  150+
                </h3>
                <p className="text-gray-500">
                  Projects Delivered
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-black text-gray-900">
                  98%
                </h3>
                <p className="text-gray-500">
                  Client Satisfaction
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-black text-gray-900">
                  5+
                </h3>
                <p className="text-gray-500">
                  Years Experience
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200"
                alt="Zen Studio"
                className="rounded-3xl shadow-2xl"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl shadow-xl">
              <h4 className="font-bold text-gray-900">
                Website Design
              </h4>
              <p className="text-sm text-gray-500">
                Modern & Responsive
              </p>
            </div>

            <div className="absolute -top-6 -right-6 bg-orange-500 text-white p-5 rounded-2xl shadow-xl">
              <h4 className="font-bold">
                150+ Projects
              </h4>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}