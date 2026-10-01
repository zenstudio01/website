import { motion } from "framer-motion";

import {
  Quote,
  Star,
  ArrowRight,
} from "lucide-react";

const testimonials = [
  {
    name: "James Mwangi",
    role: "Property Developer",
    image:
      "https://randomuser.me/api/portraits/men/32.jpg",
    message:
      "UNIT has transformed how we manage our construction projects. Everything from contractors to payments is organized in one place.",
  },

  {
    name: "Faith Wanjiru",
    role: "Civil Engineer",
    image:
      "https://randomuser.me/api/portraits/women/44.jpg",
    message:
      "KASKAZI helped me secure multiple verified construction projects within weeks. The platform is simple, transparent and trustworthy.",
  },

  {
    name: "Peter Ochieng",
    role: "Building Contractor",
    image:
      "https://randomuser.me/api/portraits/men/54.jpg",
    message:
      "Finding qualified workers used to take days. With KASKAZI I can hire verified professionals in minutes.",
  },

  {
    name: "Mercy Akinyi",
    role: "Property Manager",
    image:
      "https://randomuser.me/api/portraits/women/65.jpg",
    message:
      "UNIT gives us complete visibility over maintenance requests, budgets and tenant communication. It's become an essential tool.",
  },

  {
    name: "Brian Kiptoo",
    role: "Construction Supplier",
    image:
      "https://randomuser.me/api/portraits/men/75.jpg",
    message:
      "Our business receives more qualified leads because contractors can easily discover our products through the ecosystem.",
  },

  {
    name: "Sarah Njeri",
    role: "Architect",
    image:
      "https://randomuser.me/api/portraits/women/21.jpg",
    message:
      "Canian Build Kenya Ltd is creating exactly what Kenya's construction industry has been missing—a connected digital ecosystem.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 py-28"
    >

      {/* ================= BACKGROUND ================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        {/* Navy glow */}
        <motion.div
          animate={{
            x: [0, 80, 0],
            y: [0, -60, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-20 top-20 h-80 w-80 rounded-full bg-[#172B4D]/10 blur-3xl"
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
          className="absolute -right-20 bottom-0 h-[420px] w-[420px] rounded-full bg-[#E47C25]/10 blur-3xl"
        />

        {/* Decorative circles */}
        <div className="absolute right-10 top-24 hidden h-60 w-60 rounded-full border border-[#172B4D]/10 lg:block" />

        <div className="absolute right-20 top-34 hidden h-40 w-40 rounded-full border border-[#E47C25]/10 lg:block" />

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
          className="text-center"
        >

          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-3">

            <span className="h-[2px] w-10 bg-[#E47C25]" />

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#E47C25]">
              Testimonials
            </p>

            <span className="h-[2px] w-10 bg-[#E47C25]" />

          </div>

          {/* Heading */}
          <h2 className="mt-5 text-5xl font-black leading-tight tracking-tight text-[#172B4D] lg:text-6xl">

            What Our{" "}

            <span className="bg-gradient-to-r from-[#172B4D] via-[#243B64] to-[#E47C25] bg-clip-text text-transparent">
              Clients Say
            </span>

          </h2>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Trusted by professionals across Kenya's construction and
            property management industries.
          </p>

          {/* ================= RATING ================= */}
          <div className="mt-8 flex items-center justify-center gap-2">

            <div className="flex gap-1">

              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={21}
                  className="fill-[#E47C25] text-[#E47C25]"
                />
              ))}

            </div>

            <span className="ml-3 text-xl font-black text-[#172B4D]">
              5.0
            </span>

            <span className="text-gray-500">
              (Growing Community)
            </span>

          </div>

        </motion.div>

        {/* ================= FEATURED QUOTE ================= */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
          className="relative mt-16 overflow-hidden rounded-[35px] bg-[#172B4D] p-10 text-center text-white shadow-2xl lg:p-14"
        >

          {/* Decorative circles */}
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[45px] border-white/5" />

          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full border border-[#E47C25]/20" />

          {/* Orange accent */}
          <div className="absolute left-0 top-0 h-full w-1.5 bg-[#E47C25]" />

          {/* Quote icon */}
          <div className="relative z-10 mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
            <Quote className="h-8 w-8 text-[#E47C25]" />
          </div>

          {/* Quote */}
          <p className="relative z-10 mx-auto max-w-4xl text-xl leading-9 text-slate-200 lg:text-2xl lg:leading-10">

            "UNIT and KASKAZI are transforming how Kenya's construction
            industry collaborates. From hiring verified professionals to
            managing projects, everything becomes faster, safer and more
            transparent."

          </p>

          {/* Attribution */}
          <div className="relative z-10 mt-8">

            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#E47C25]" />

            <h3 className="text-xl font-black">
              Canian Build Kenya Ltd Community
            </h3>

          </div>

        </motion.div>

        {/* ================= TESTIMONIAL CARDS ================= */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {testimonials.map((item, index) => (

            <motion.div
              key={item.name}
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
                delay: index * 0.08,
                duration: 0.6,
              }}
              whileHover={{
                y: -10,
              }}
              className="group relative overflow-hidden rounded-[32px] border border-gray-200/80 bg-white p-8 shadow-lg transition-all duration-500 hover:shadow-2xl"
            >

              {/* Orange top accent */}
              <div className="absolute left-0 top-0 h-1 w-0 bg-[#E47C25] transition-all duration-500 group-hover:w-full" />

              {/* Quote */}
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#172B4D]/10 transition duration-500 group-hover:bg-[#172B4D]">
                <Quote
                  size={22}
                  className="text-[#172B4D] transition group-hover:text-white"
                />
              </div>

              {/* Message */}
              <p className="mt-6 leading-8 text-gray-600">
                {item.message}
              </p>

              {/* Stars */}
              <div className="mt-8 flex gap-1">

                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={17}
                    className="fill-[#E47C25] text-[#E47C25]"
                  />
                ))}

              </div>

              {/* Divider */}
              <div className="my-7 h-px bg-gray-100" />

              {/* User */}
              <div className="flex items-center gap-4">

                <div className="relative">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 rounded-full border-2 border-white object-cover shadow-md"
                  />

                  {/* Verified badge */}
                  <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#E47C25] text-white">
                    <span className="text-[10px] font-black">
                      ✓
                    </span>
                  </div>

                </div>

                <div>

                  <h4 className="text-lg font-bold text-[#172B4D]">
                    {item.name}
                  </h4>

                  <p className="text-sm text-gray-500">
                    {item.role}
                  </p>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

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
          className="mt-20 text-center"
        >

          <div className="mx-auto max-w-3xl">

            <div className="flex items-center justify-center gap-3">

              <span className="h-[2px] w-8 bg-[#E47C25]" />

              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#E47C25]">
                Join the Ecosystem
              </span>

              <span className="h-[2px] w-8 bg-[#E47C25]" />

            </div>

            <h3 className="mt-5 text-3xl font-black text-[#172B4D] lg:text-4xl">
              Ready to Join Our Growing Community?
            </h3>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
              Whether you're managing properties, looking for skilled
              professionals or growing your construction business,
              Canian Build Kenya Ltd has a platform designed for you.
            </p>

            <motion.button
              whileHover={{
                scale: 1.05,
                y: -2,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="group mt-10 inline-flex items-center gap-3 rounded-2xl bg-[#172B4D] px-8 py-4 font-bold text-white shadow-xl transition hover:bg-[#E47C25]"
            >

              Get Started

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