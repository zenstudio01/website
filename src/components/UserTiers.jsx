import { motion } from "framer-motion";

import {
  ArrowRight,
  BadgeCheck,
  Crown,
  Star,
  ShieldCheck,
} from "lucide-react";

const tiers = [
  {
    level: "LEVEL 1",
    icon: (
      <Star
        className="fill-[#E47C25] text-[#E47C25]"
        size={40}
      />
    ),
    title: "Starter",
    price: "Free Signup",
    registration: "KES 5,000 Registration",
    monthly: "KES 2,000 / Month",
    listings: "20 Active Listings",
    description:
      "Ideal for companies entering the construction ecosystem. Access verified opportunities, build your reputation and start connecting with clients.",
    featured: true,
  },

  {
    level: "LEVEL 2",
    icon: (
      <Star
        className="fill-[#172B4D] text-[#172B4D]"
        size={40}
      />
    ),
    title: "Professional",
    price: "Free Signup",
    registration: "KES 2,500 Registration",
    monthly: "KES 1,000 / Month",
    listings: "5 Active Listings",
    description:
      "Designed for growing businesses that require more visibility, ratings, project tracking and better networking opportunities.",
  },

  {
    level: "LEVEL 3",
    icon: (
      <Star
        className="fill-gray-300 text-gray-300"
        size={40}
      />
    ),
    title: "Individual",
    price: "Free Signup",
    registration: "KES 1,000 Registration",
    monthly: "KES 500 / Month",
    listings: "Single Active Listing",
    description:
      "Perfect for individual skilled professionals looking for verified jobs, portfolio exposure and trusted client reviews.",
  },
];

function TierSection({
  title,
  color,
  gradient,
  image,
  description,
}) {
  return (
    <section className="mb-32">

      {/* ================= SECTION HEADER ================= */}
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
      >
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:justify-between">

          {/* Text */}
          <div className="flex-1">

            <div className="flex items-center gap-3">
              <span
                className={`h-1 w-10 rounded-full ${gradient}`}
              />

              <p
                className={`font-bold uppercase tracking-[0.2em] ${color}`}
              >
                Membership
              </p>
            </div>

            <h2 className="mt-4 text-5xl font-black leading-tight text-[#172B4D] lg:text-4xl">

              <span className={color}>
                {title}
              </span>{" "}

              User Tiers

            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
              {description}
            </p>

            {/* Trust indicators */}
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4">

              <div className="flex items-center gap-2 text-[#172B4D]">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#172B4D]/10">
                  <ShieldCheck size={18} />
                </div>

                <span className="text-sm font-semibold">
                  Verified Members
                </span>
              </div>

              <div className="flex items-center gap-2 text-[#172B4D]">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E47C25]/10">
                  <BadgeCheck size={18} />
                </div>

                <span className="text-sm font-semibold">
                  Secure Payments
                </span>
              </div>

              <div className="flex items-center gap-2 text-[#172B4D]">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#172B4D]/10">
                  <Crown size={18} />
                </div>

                <span className="text-sm font-semibold">
                  Premium Visibility
                </span>
              </div>

            </div>

          </div>

          {/* Image */}
          <motion.div
            whileHover={{
              scale: 1.03,
              y: -8,
            }}
            transition={{
              duration: 0.3,
            }}
            className="relative w-full lg:w-[480px]"
          >

            {/* Glow */}
            <div
              className={`absolute -inset-4 rounded-[40px] bg-gradient-to-r ${gradient} opacity-20 blur-2xl`}
            />

            {/* Image */}
            <div className="group relative overflow-hidden rounded-[35px] border-8 border-white bg-white shadow-2xl">

              <img
                src={image}
                alt={`${title} membership`}
                className="h-[340px] w-full object-cover transition duration-700 group-hover:scale-105"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#172B4D]/80 via-transparent to-transparent" />

              {/* Image label */}
              <div className="absolute bottom-6 left-6 right-6">

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                  Canian Build Kenya Ltd
                </p>

                <h3 className="mt-2 text-2xl font-black text-white">
                  {title} Membership
                </h3>

              </div>

            </div>

          </motion.div>

        </div>
      </motion.div>

      {/* ================= PRICING CARDS ================= */}
      <div className="mt-16 grid gap-8 lg:grid-cols-3">

        {tiers.map((tier, index) => (

          <motion.div
            key={tier.level}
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
            className={`group relative overflow-hidden rounded-[35px] border p-8 shadow-xl transition-shadow duration-500 hover:shadow-2xl ${
              tier.featured
                ? "border-[#172B4D] bg-[#172B4D] text-white"
                : "border-gray-200 bg-white"
            }`}
          >

            {/* Decorative circle */}
            <div
              className={`absolute -right-16 -top-16 h-40 w-40 rounded-full border-[25px] ${
                tier.featured
                  ? "border-white/5"
                  : "border-[#172B4D]/5"
              }`}
            />

            {/* Orange accent for featured card */}
            {tier.featured && (
              <div className="absolute left-0 top-0 h-1.5 w-full bg-[#E47C25]" />
            )}

            {/* Popular badge */}
            {tier.featured && (
              <div className="absolute right-6 top-6 rounded-full bg-[#E47C25] px-4 py-1.5 text-xs font-black tracking-wide text-white shadow-lg">
                MOST POPULAR
              </div>
            )}

            <div className="relative z-10">

              {/* Header */}
              <div className="flex items-start justify-between">

                <div>

                  <p
                    className={`text-sm font-bold tracking-widest ${
                      tier.featured
                        ? "text-slate-300"
                        : "text-gray-500"
                    }`}
                  >
                    {tier.level}
                  </p>

                  <h3
                    className={`mt-2 text-3xl font-black ${
                      tier.featured
                        ? "text-white"
                        : "text-[#172B4D]"
                    }`}
                  >
                    {tier.title}
                  </h3>

                </div>

                <div className="rounded-2xl bg-white/10 p-2">
                  {tier.icon}
                </div>

              </div>

              {/* Pricing */}
              <div className="mt-8 space-y-3">

                <div
                  className={`flex items-center gap-3 ${
                    tier.featured
                      ? "text-white"
                      : "text-[#172B4D]"
                  }`}
                >
                  <BadgeCheck size={18} />

                  <span className="font-bold">
                    {tier.price}
                  </span>
                </div>

                <div
                  className={`flex items-center gap-3 text-sm ${
                    tier.featured
                      ? "text-slate-300"
                      : "text-gray-600"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E47C25]" />
                  {tier.registration}
                </div>

                <div
                  className={`flex items-center gap-3 text-sm ${
                    tier.featured
                      ? "text-slate-300"
                      : "text-gray-600"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E47C25]" />
                  {tier.monthly}
                </div>

                <div
                  className={`flex items-center gap-3 font-semibold ${
                    tier.featured
                      ? "text-white"
                      : "text-[#172B4D]"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E47C25]" />
                  {tier.listings}
                </div>

              </div>

              {/* Divider */}
              <div
                className={`my-8 h-px ${
                  tier.featured
                    ? "bg-white/10"
                    : "bg-gray-100"
                }`}
              />

              {/* Description */}
              <p
                className={`leading-7 ${
                  tier.featured
                    ? "text-slate-300"
                    : "text-gray-600"
                }`}
              >
                {tier.description}
              </p>

              {/* Button */}
              <motion.button
                whileHover={{
                  scale: 1.04,
                }}
                whileTap={{
                  scale: 0.96,
                }}
                className={`group mt-10 flex w-full items-center justify-center gap-3 rounded-2xl px-6 py-4 font-bold transition-all ${
                  tier.featured
                    ? "bg-white text-[#172B4D] hover:bg-[#E47C25] hover:text-white"
                    : "bg-[#172B4D] text-white hover:bg-[#E47C25]"
                }`}
              >

                Join Now

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />

              </motion.button>

            </div>

          </motion.div>

        ))}

      </div>
    </section>
  );
}

export default function UserTiers() {
  return (
    <section
      id="membership"
      className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-28"
    >

      {/* ================= BACKGROUND ================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -60, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-[#172B4D]/10 blur-3xl"
        />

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

      </div>

      {/* ================= CONTENT ================= */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">

        {/* KASKAZI */}
        <TierSection
          title="KASKAZI"
          color="text-[#172B4D]"
          gradient="bg-gradient-to-r from-[#172B4D] to-[#243B64]"
          image="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&q=80"
          description="KASKAZI connects skilled professionals, contractors, suppliers and project owners through one verified construction marketplace. Choose a membership level that fits your business and grow your opportunities."
        />

        {/* UNIT */}
        <TierSection
          title="UNIT"
          color="text-[#E47C25]"
          gradient="bg-gradient-to-r from-[#E47C25] to-[#C96316]"
          image="https://images.unsplash.com/photo-1556155092-490a1ba16284?w=1200&q=80"
          description="UNIT empowers property managers, landlords, developers and construction companies with digital tools for project management, maintenance, compliance and secure collaboration."
        />

      </div>
    </section>
  );
}