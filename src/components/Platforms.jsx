import { motion } from "framer-motion";

import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardList,
  FileCheck,
  Hammer,
  MapPinned,
  ShieldCheck,
  Users,
} from "lucide-react";

const platforms = [
  {
    name: "UNIT",
    color: "text-[#E47C25]",
    gradient: "from-[#E47C25] to-[#C96316]",
    softBg: "bg-[#E47C25]/10",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80",
    title: "Property & Project Management Platform",
    description:
      "UNIT simplifies property management and construction project execution by bringing together property owners, managers, contractors, suppliers and tenants into one secure digital ecosystem.",

    features: [
      {
        icon: <ClipboardList size={20} />,
        title: "Project Tracking",
      },
      {
        icon: <ShieldCheck size={20} />,
        title: "Escrow Payments",
      },
      {
        icon: <Users size={20} />,
        title: "Verified Professionals",
      },
      {
        icon: <Building2 size={20} />,
        title: "Property Management",
      },
      {
        icon: <FileCheck size={20} />,
        title: "Compliance & Records",
      },
      {
        icon: <MapPinned size={20} />,
        title: "Maintenance Requests",
      },
    ],
  },

  {
    name: "KASKAZI",
    color: "text-[#172B4D]",
    gradient: "from-[#172B4D] to-[#243B64]",
    softBg: "bg-[#172B4D]/10",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80",
    title: "Construction Workforce Marketplace",
    description:
      "KASKAZI connects skilled professionals, contractors, developers and clients through one trusted platform where jobs, certifications and payments are transparent and accountable.",

    features: [
      {
        icon: <Hammer size={20} />,
        title: "Verified Skilled Workers",
      },
      {
        icon: <Briefcase size={20} />,
        title: "Construction Jobs",
      },
      {
        icon: <Users size={20} />,
        title: "Worker Profiles",
      },
      {
        icon: <CheckCircle2 size={20} />,
        title: "Ratings & Reviews",
      },
      {
        icon: <ShieldCheck size={20} />,
        title: "Attendance Verification",
      },
      {
        icon: <ClipboardList size={20} />,
        title: "Project Milestones",
      },
    ],
  },
];

export default function Platforms() {
  return (
    <section
      id="platforms"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 py-28"
    >
      {/* ================= BACKGROUND ================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        {/* Navy glow */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -70, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-[#172B4D]/10 blur-3xl"
        />

        {/* Orange glow */}
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 80, 0],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 bottom-20 h-[450px] w-[450px] rounded-full bg-[#E47C25]/10 blur-3xl"
        />

        {/* Decorative construction circles */}
        <div className="absolute right-10 top-32 hidden h-64 w-64 rounded-full border border-[#172B4D]/10 lg:block" />

        <div className="absolute right-20 top-42 hidden h-44 w-44 rounded-full border border-[#E47C25]/10 lg:block" />

      </div>

      {/* ================= CONTENT ================= */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">

        {/* ================= HEADING ================= */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
          className="mx-auto mb-20 max-w-4xl text-center"
        >

          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 bg-[#E47C25]" />

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#E47C25]">
              Our Platforms
            </p>

            <span className="h-[2px] w-10 bg-[#E47C25]" />
          </div>

          {/* Heading */}
          <h2 className="mt-5 text-5xl font-black leading-tight tracking-tight text-[#172B4D] lg:text-6xl">

            Technology Built For

            <span className="block bg-gradient-to-r from-[#172B4D] via-[#243B64] to-[#E47C25] bg-clip-text text-transparent">
              Kenya's Construction Industry
            </span>

          </h2>

          {/* Description */}
          <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-gray-600">

            <strong className="text-[#172B4D]">
              Canian Build Kenya Ltd
            </strong>{" "}
            develops two powerful platforms that work together to simplify
            construction, property management, workforce coordination and
            business growth.

          </p>

        </motion.div>

        {/* ================= PLATFORMS ================= */}
        {platforms.map((platform, index) => (

          <motion.div
            key={platform.name}
            initial={{
              opacity: 0,
              y: 70,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              margin: "-100px",
            }}
            transition={{
              duration: 0.8,
              delay: 0.1,
            }}
            className={`mb-32 grid items-center gap-16 lg:grid-cols-2 ${
              index % 2 === 1
                ? "lg:[&>*:first-child]:order-2"
                : ""
            }`}
          >

            {/* ================= IMAGE ================= */}
            <motion.div
              whileHover={{
                y: -10,
              }}
              className="relative"
            >

              {/* Glow */}
              <div
                className={`absolute -inset-5 rounded-[40px] bg-gradient-to-r ${platform.gradient} opacity-20 blur-2xl`}
              />

              {/* Main image card */}
              <div className="group relative overflow-hidden rounded-[35px] border-8 border-white bg-white shadow-2xl">

                <img
                  src={platform.image}
                  alt={platform.name}
                  className="h-[430px] w-full object-cover transition duration-700 group-hover:scale-105"
                />

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#172B4D]/80 via-transparent to-transparent" />

                {/* Platform label */}
                <div className="absolute left-6 top-6 flex items-center gap-3 rounded-2xl border border-white/30 bg-white/90 px-5 py-3 shadow-xl backdrop-blur-md">

                  <div
                    className={`h-3 w-3 rounded-full ${
                      platform.name === "UNIT"
                        ? "bg-[#E47C25]"
                        : "bg-[#172B4D]"
                    }`}
                  />

                  <h3
                    className={`text-2xl font-black ${platform.color}`}
                  >
                    {platform.name}
                  </h3>

                </div>

                {/* Bottom image information */}
                <div className="absolute bottom-0 left-0 right-0 p-7">

                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                    Canian Build Kenya Ltd
                  </p>

                  <p className="mt-2 text-lg font-bold text-white">
                    {platform.title}
                  </p>

                </div>

              </div>

              {/* Decorative orange line */}
              <div
                className={`absolute -bottom-3 ${
                  index % 2 === 0
                    ? "left-8"
                    : "right-8"
                } h-1.5 w-24 rounded-full ${
                  platform.name === "UNIT"
                    ? "bg-[#E47C25]"
                    : "bg-[#172B4D]"
                }`}
              />

            </motion.div>

            {/* ================= CONTENT ================= */}
            <div>

              {/* Platform label */}
              <div className="flex items-center gap-3">

                <span
                  className={`h-1 w-8 rounded-full ${
                    platform.name === "UNIT"
                      ? "bg-[#E47C25]"
                      : "bg-[#172B4D]"
                  }`}
                />

                <span
                  className={`font-bold uppercase tracking-[0.2em] ${platform.color}`}
                >
                  {platform.name}
                </span>

              </div>

              {/* Title */}
              <h3 className="mt-5 text-4xl font-black leading-tight text-[#172B4D] lg:text-5xl">
                {platform.title}
              </h3>

              {/* Description */}
              <p className="mt-6 text-lg leading-8 text-gray-600">
                {platform.description}
              </p>

              {/* ================= FEATURES ================= */}
              <div className="mt-10 grid gap-4 sm:grid-cols-2">

                {platform.features.map((feature, featureIndex) => (

                  <motion.div
                    whileHover={{
                      x: 7,
                      y: -2,
                    }}
                    key={feature.title}
                    className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-md transition-all duration-300 hover:border-gray-200 hover:shadow-xl"
                  >

                    {/* Icon */}
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r ${platform.gradient} text-white shadow-md`}
                    >
                      {feature.icon}
                    </div>

                    {/* Text */}
                    <span className="text-sm font-bold text-gray-700 transition group-hover:text-[#172B4D]">
                      {feature.title}
                    </span>

                  </motion.div>

                ))}

              </div>

              {/* ================= BUTTON ================= */}
              <motion.button
                whileHover={{
                  scale: 1.04,
                  y: -2,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                className={`group mt-10 inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r ${platform.gradient} px-8 py-4 font-bold text-white shadow-xl`}
              >

                Learn More

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />

              </motion.button>

            </div>

          </motion.div>

        ))}

        {/* ================= BOTTOM CTA ================= */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
          className="relative overflow-hidden rounded-[35px] bg-[#172B4D] px-8 py-12 shadow-2xl lg:px-14"
        >

          {/* Decorative circles */}
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[45px] border-white/5" />

          <div className="absolute -bottom-32 right-48 h-64 w-64 rounded-full border border-[#E47C25]/30" />

          {/* Orange accent */}
          <div className="absolute left-0 top-0 h-full w-1.5 bg-[#E47C25]" />

          <div className="relative z-10 flex flex-col items-center justify-between gap-8 lg:flex-row">

            <div>

              <div className="flex items-center gap-3">

                <span className="h-1 w-8 rounded-full bg-[#E47C25]" />

                <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-200">
                  One Connected Ecosystem
                </span>

              </div>

              <h3 className="mt-4 text-3xl font-black text-white lg:text-4xl">
                Two Platforms. One Vision.
              </h3>

              <p className="mt-4 max-w-2xl leading-7 text-slate-300">
                UNIT and KASKAZI work together to connect property,
                construction projects, skilled professionals and businesses
                through one trusted digital ecosystem.
              </p>

            </div>

            <motion.button
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="group flex shrink-0 items-center gap-3 rounded-2xl bg-white px-8 py-4 font-bold text-[#172B4D] shadow-lg transition hover:bg-[#E47C25] hover:text-white"
            >

              Explore Platforms

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />

            </motion.button>

          </div>

        </motion.div>

      </div>
    </section>
  );
}