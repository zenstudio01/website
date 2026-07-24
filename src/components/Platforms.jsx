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
    color: "text-orange-500",
    gradient: "from-orange-500 to-orange-600",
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
    color: "text-green-700",
    gradient: "from-green-700 to-green-500",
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
    <section className="relative overflow-hidden bg-gradient-to-b from-green-50/40 to-white py-28">

      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <p className="font-semibold uppercase tracking-widest text-green-700">
            Our Platforms
          </p>

          <h2 className="mt-4 text-5xl font-black lg:text-6xl">
            Technology Built For
            <span className="bg-gradient-to-r from-green-700 to-orange-500 bg-clip-text text-transparent">
              {" "}
              Kenya's Construction Industry
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Zen Studio Build develops two powerful platforms that work
            together to simplify construction, property management,
            workforce coordination and business growth.
          </p>
        </motion.div>

        {platforms.map((platform, index) => (
          <motion.div
            key={platform.name}
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className={`mb-32 grid items-center gap-16 lg:grid-cols-2 ${
              index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
            }`}
          >
            {/* Image */}

            <motion.div
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              className="relative"
            >
              <div
                className={`absolute -inset-4 rounded-[35px] bg-gradient-to-r ${platform.gradient} opacity-20 blur-2xl`}
              />

              <img
                src={platform.image}
                alt={platform.name}
                className="relative rounded-[35px] shadow-2xl"
              />

              <div className="absolute left-6 top-6 rounded-2xl bg-white/90 px-5 py-3 shadow-lg backdrop-blur">
                <h3 className={`text-3xl font-black ${platform.color}`}>
                  {platform.name}
                </h3>
              </div>
            </motion.div>

            {/* Content */}

            <div>

              <span className={`font-bold uppercase ${platform.color}`}>
                {platform.name}
              </span>

              <h3 className="mt-4 text-4xl font-black text-gray-900">
                {platform.title}
              </h3>

              <p className="mt-6 text-lg leading-8 text-gray-600">
                {platform.description}
              </p>

              {/* Features */}

              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                {platform.features.map((feature) => (
                  <motion.div
                    whileHover={{
                      x: 8,
                    }}
                    key={feature.title}
                    className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-lg"
                  >
                    <div
                      className={`rounded-xl bg-gradient-to-r ${platform.gradient} p-3 text-white`}
                    >
                      {feature.icon}
                    </div>

                    <span className="font-semibold text-gray-700">
                      {feature.title}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.button
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                className={`mt-10 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r ${platform.gradient} px-8 py-4 font-semibold text-white shadow-xl`}
              >
                Learn More
                <ArrowRight size={18} />
              </motion.button>

            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
}