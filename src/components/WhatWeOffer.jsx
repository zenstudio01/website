import {
  ArrowUpRight,
  Bot,
  Building2,
  Hammer,
  Truck,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";

const offers = [
  {
    title: "Property Stakeholders",
    description:
      "Connect landlords, property managers, investors and tenants through one trusted ecosystem.",
    icon: <Building2 size={34} />,
    color: "from-[#172B4D] to-[#243B64]",
    iconBg: "bg-[#172B4D]/10",
    iconColor: "text-[#172B4D]",
  },

  {
    title: "Contractors & Developers",
    description:
      "Find verified contractors and developers for residential, commercial and industrial projects.",
    icon: <Users size={34} />,
    color: "from-[#E47C25] to-[#C96316]",
    iconBg: "bg-[#E47C25]/10",
    iconColor: "text-[#E47C25]",
  },

  {
    title: "Skilled & Casual Workers",
    description:
      "Access certified masons, electricians, plumbers, painters and other skilled professionals.",
    icon: <Hammer size={34} />,
    color: "from-[#172B4D] to-[#243B64]",
    iconBg: "bg-[#172B4D]/10",
    iconColor: "text-[#172B4D]",
  },

  {
    title: "Suppliers & Logistics",
    description:
      "Source quality building materials, transport services and logistics partners nationwide.",
    icon: <Truck size={34} />,
    color: "from-[#E47C25] to-[#C96316]",
    iconBg: "bg-[#E47C25]/10",
    iconColor: "text-[#E47C25]",
  },

  {
    title: "AI Construction Assistant",
    description:
      "Get instant guidance on projects, regulations, materials and construction best practices.",
    icon: <Bot size={34} />,
    color: "from-[#172B4D] to-[#243B64]",
    iconBg: "bg-[#172B4D]/10",
    iconColor: "text-[#172B4D]",
  },
];

export default function WhatWeOffer() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-28">

      {/* ================= BACKGROUND ================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        {/* Navy glow */}
        <motion.div
          animate={{
            x: [0, 120, 0],
            y: [0, -80, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[-120px] top-20 h-96 w-96 rounded-full bg-[#172B4D]/10 blur-3xl"
        />

        {/* Orange glow */}
        <motion.div
          animate={{
            x: [0, -120, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 right-[-100px] h-[450px] w-[450px] rounded-full bg-[#E47C25]/10 blur-3xl"
        />

        {/* Decorative circles */}
        <div className="absolute right-10 top-20 hidden h-64 w-64 rounded-full border border-[#172B4D]/10 lg:block" />

        <div className="absolute right-20 top-28 hidden h-44 w-44 rounded-full border border-[#E47C25]/10 lg:block" />

      </div>

      {/* ================= CONTENT ================= */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">

        {/* ================= HEADING ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl"
        >

          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#E47C25]" />

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#E47C25]">
              Our Ecosystem
            </p>
          </div>

          {/* Heading */}
          <h2 className="mt-5 text-5xl font-black leading-tight tracking-tight text-[#172B4D] lg:text-4xl">

            What We{" "}

            <span className="bg-gradient-to-r from-[#172B4D] via-[#243B64] to-[#E47C25] bg-clip-text text-transparent">
              Offer
            </span>

          </h2>

          {/* Description */}
          <p className="mt-8 text-lg leading-8 text-gray-600 lg:text-xl lg:leading-9">

            <strong className="text-[#172B4D]">
              Canian Build Kenya Ltd
            </strong>{" "}
            develops innovative technology platforms for Kenya's residential,
            commercial and industrial construction sector. Through{" "}

            <span className="font-bold text-[#E47C25]">
              UNIT
            </span>{" "}

            and{" "}

            <span className="font-bold text-[#172B4D]">
              KASKAZI
            </span>
            , we simplify property management, project coordination,
            workforce management and business growth.

          </p>

        </motion.div>

        {/* ================= BANNER ================= */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="group relative mt-16 overflow-hidden rounded-[32px] shadow-2xl"
        >

          {/* Image */}
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80"
            alt="Construction Collaboration"
            className="h-[320px] w-full object-cover transition duration-700 group-hover:scale-105"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#172B4D]/90 via-[#172B4D]/60 to-transparent" />

          {/* Banner content */}
          <div className="absolute inset-0 flex items-center px-8 lg:px-14">

            <div className="max-w-xl text-white">

              <div className="mb-4 flex items-center gap-3">

                <div className="h-[2px] w-10 bg-[#E47C25]" />

                <span className="text-sm font-bold uppercase tracking-widest text-orange-200">
                  Building the Future
                </span>

              </div>

              <h3 className="text-3xl font-black lg:text-4xl">
                Connecting Every Part of the Construction Ecosystem
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/80 lg:text-base">
                Technology that brings property owners, professionals,
                suppliers and workers together.
              </p>

            </div>

          </div>

          {/* Orange corner accent */}
          <div className="absolute bottom-0 right-0 h-2 w-40 bg-[#E47C25]" />

        </motion.div>

        {/* ================= CARDS ================= */}
        <div className="mt-16 grid gap-7 md:grid-cols-2 xl:grid-cols-5">

          {offers.map((item, index) => (

            <motion.div
              key={item.title}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: index * 0.1,
                duration: 0.6,
              }}
              whileHover={{
                y: -12,
                scale: 1.02,
              }}
              className="group relative min-h-[330px] overflow-hidden rounded-[30px] border border-gray-200/80 bg-white p-7 shadow-lg transition-shadow duration-500 hover:shadow-2xl"
            >

              {/* Hover gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 transition duration-500 group-hover:opacity-100`}
              />

              {/* Decorative circle */}
              <div className="absolute -right-16 -top-16 h-36 w-36 rounded-full border border-[#172B4D]/5 transition duration-500 group-hover:border-white/10" />

              <div className="relative z-10">

                {/* Icon row */}
                <div className="flex items-start justify-between">

                  <div
                    className={`rounded-2xl ${item.iconBg} ${item.iconColor} p-4 transition duration-500 group-hover:bg-white/15 group-hover:text-white`}
                  >
                    {item.icon}
                  </div>

                  <div className="rounded-full border border-gray-200 p-2 transition duration-500 group-hover:border-white/20">
                    <ArrowUpRight
                      size={20}
                      className="text-gray-400 transition duration-500 group-hover:rotate-45 group-hover:text-white"
                    />
                  </div>

                </div>

                {/* Title */}
                <h3 className="mt-8 text-2xl font-bold leading-tight text-[#172B4D] transition duration-500 group-hover:text-white">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-5 leading-7 text-gray-600 transition duration-500 group-hover:text-white/80">
                  {item.description}
                </p>

                {/* Bottom accent */}
                <div className="mt-7 h-1 w-10 rounded-full bg-[#E47C25] transition-all duration-500 group-hover:w-20 group-hover:bg-white" />

              </div>

            </motion.div>

          ))}

        </div>

        {/* ================= CTA ================= */}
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
          className="relative mt-20 overflow-hidden rounded-[32px] bg-[#172B4D] px-8 py-10 text-white shadow-2xl lg:px-12"
        >

          {/* Background decoration */}
          <div className="absolute -right-20 -top-32 h-72 w-72 rounded-full border-[40px] border-white/5" />

          <div className="absolute -bottom-24 right-40 h-52 w-52 rounded-full border border-[#E47C25]/30" />

          {/* Orange accent */}
          <div className="absolute left-0 top-0 h-full w-1.5 bg-[#E47C25]" />

          <div className="relative z-10 flex flex-col items-center justify-between gap-8 lg:flex-row">

            {/* Text */}
            <div>

              <div className="mb-3 flex items-center gap-3">

                <span className="h-1 w-8 rounded-full bg-[#E47C25]" />

                <span className="text-sm font-bold uppercase tracking-widest text-orange-200">
                  Canian Build Kenya Ltd
                </span>

              </div>

              <h3 className="text-3xl font-black lg:text-4xl">
                One Platform. Unlimited Opportunities.
              </h3>

              <p className="mt-3 max-w-2xl leading-7 text-slate-300">

                Whether you're managing properties, hiring contractors,
                looking for work or supplying construction materials,
                Canian Build Kenya Ltd connects everyone in one trusted
                digital ecosystem.

              </p>

            </div>

            {/* Button */}
            <motion.button
              whileHover={{
                scale: 1.05,
                y: -2,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="group flex shrink-0 items-center gap-3 rounded-2xl bg-white px-8 py-4 font-bold text-[#172B4D] shadow-lg transition hover:bg-[#E47C25] hover:text-white"
            >

              Explore Platforms

              <ArrowUpRight
                size={19}
                className="transition-transform group-hover:rotate-45"
              />

            </motion.button>

          </div>

        </motion.div>

      </div>

    </section>
  );
}