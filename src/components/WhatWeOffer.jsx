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
    color: "from-green-600 to-green-700",
  },
  {
    title: "Contractors & Developers",
    description:
      "Find verified contractors and developers for residential, commercial and industrial projects.",
    icon: <Users size={34} />,
    color: "from-orange-500 to-orange-600",
  },
  {
    title: "Skilled & Casual Workers",
    description:
      "Access certified masons, electricians, plumbers, painters and other skilled professionals.",
    icon: <Hammer size={34} />,
    color: "from-green-700 to-emerald-700",
  },
  {
    title: "Suppliers & Logistics",
    description:
      "Source quality building materials, transport services and logistics partners nationwide.",
    icon: <Truck size={34} />,
    color: "from-emerald-600 to-green-700",
  },
  {
    title: "AI Construction Assistant",
    description:
      "Get instant guidance on projects, regulations, materials and construction best practices.",
    icon: <Bot size={34} />,
    color: "from-orange-500 to-yellow-500",
  },
];

export default function WhatWeOffer() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-green-50/40 to-white py-28">

      {/* Background Blur */}

      <div className="absolute inset-0 overflow-hidden">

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
          className="absolute left-0 top-10 h-96 w-96 rounded-full bg-green-200/30 blur-3xl"
        />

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
          className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-orange-200/30 blur-3xl"
        />

      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="max-w-4xl"
        >
          <p className="font-semibold uppercase tracking-widest text-green-700">
            Our Ecosystem
          </p>

          <h2 className="mt-4 text-5xl font-black leading-tight text-gray-900 lg:text-7xl">
            What We{" "}
            <span className="bg-gradient-to-r from-green-700 to-green-500 bg-clip-text text-transparent">
              Offer
            </span>
          </h2>

          <p className="mt-8 text-xl leading-9 text-gray-600">
            <strong>Zen Studio Build</strong> develops innovative technology
            platforms for Kenya's residential, commercial and industrial
            construction sector. Through <span className="font-bold text-orange-500">UNIT</span> and{" "}
            <span className="font-bold text-green-700">KASKAZI</span>, we
            simplify property management, project coordination, workforce
            management and business growth.
          </p>
        </motion.div>

        {/* Banner */}

        <motion.div
          initial={{ opacity: 0, scale: .95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="mt-16 overflow-hidden rounded-[32px] shadow-2xl"
        >
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80"
            alt="Construction Collaboration"
            className="h-[320px] w-full object-cover"
          />
        </motion.div>

        {/* Cards */}

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-5">

          {offers.map((item, index) => (

            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * .1,
                duration: .6,
              }}
              whileHover={{
                y: -12,
                scale: 1.02,
              }}
              className="group relative overflow-hidden rounded-[30px] border border-white/60 bg-white/80 p-8 shadow-xl backdrop-blur-xl"
            >

              {/* Gradient */}

              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 transition duration-500 group-hover:opacity-100`}
              />

              {/* Content */}

              <div className="relative z-10">

                <div className="flex justify-between">

                  <div className="rounded-2xl bg-green-100 p-4 text-green-700 transition group-hover:bg-white/20 group-hover:text-white">
                    {item.icon}
                  </div>

                  <ArrowUpRight className="text-gray-400 transition group-hover:text-white group-hover:rotate-45" />
                </div>

                <h3 className="mt-8 text-2xl font-bold text-gray-900 transition group-hover:text-white">
                  {item.title}
                </h3>

                <p className="mt-5 leading-8 text-gray-600 transition group-hover:text-green-50">
                  {item.description}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

        {/* Bottom CTA */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 rounded-[32px] bg-gradient-to-r from-green-700 to-green-600 px-10 py-10 text-white shadow-2xl"
        >
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">

            <div>

              <h3 className="text-3xl font-black">
                One Platform. Unlimited Opportunities.
              </h3>

              <p className="mt-3 max-w-2xl text-green-100">
                Whether you're managing properties, hiring contractors,
                looking for work or supplying construction materials,
                Zen Studio Build connects everyone in one trusted digital
                ecosystem.
              </p>

            </div>

            <motion.button
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: .95,
              }}
              className="rounded-2xl bg-white px-8 py-4 font-bold text-green-700 shadow-lg"
            >
              Explore Platforms
            </motion.button>

          </div>
        </motion.div>

      </div>
    </section>
  );
}