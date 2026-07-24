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
      "Zen Studio Build is creating exactly what Kenya's construction industry has been missing—a connected digital ecosystem.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-green-50/30 via-white to-green-50/20 py-28">

      {/* Background */}

      <div className="absolute inset-0 overflow-hidden">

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
          className="absolute left-0 top-20 h-80 w-80 rounded-full bg-green-200/30 blur-3xl"
        />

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
          className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-orange-200/30 blur-3xl"
        />

      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="font-semibold uppercase tracking-widest text-green-700">
            Testimonials
          </p>

          <h2 className="mt-4 text-5xl font-black lg:text-6xl">
            What Our{" "}
            <span className="bg-gradient-to-r from-green-700 to-green-500 bg-clip-text text-transparent">
              Clients Say
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Trusted by professionals across Kenya's construction and
            property management industries.
          </p>

          {/* Rating */}

          <div className="mt-8 flex justify-center items-center gap-2">

            {[1,2,3,4,5].map((star)=>(
              <Star
                key={star}
                size={24}
                className="fill-yellow-400 text-yellow-400"
              />
            ))}

            <span className="ml-3 text-xl font-bold">
              5.0
            </span>

            <span className="text-gray-500">
              (Growing Community)
            </span>

          </div>

        </motion.div>

        {/* Featured Quote */}

        <motion.div
          initial={{ opacity: 0, scale: .95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 rounded-[35px] bg-gradient-to-r from-green-700 to-green-600 p-12 text-center text-white shadow-2xl"
        >

          <Quote className="mx-auto mb-6 h-14 w-14 text-green-200" />

          <p className="mx-auto max-w-4xl text-2xl italic leading-10">
            "UNIT and KASKAZI are transforming how Kenya's construction
            industry collaborates. From hiring verified professionals to
            managing projects, everything becomes faster, safer and more
            transparent."
          </p>

          <h3 className="mt-8 text-2xl font-bold">
            Zen Studio Build Community
          </h3>

        </motion.div>

        {/* Testimonials */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {testimonials.map((item, index)=>(

            <motion.div
              key={item.name}
              initial={{
                opacity:0,
                y:50,
              }}
              whileInView={{
                opacity:1,
                y:0,
              }}
              viewport={{once:true}}
              transition={{
                delay:index*.08,
              }}
              whileHover={{
                y:-10,
              }}
              className="rounded-[32px] border border-white/60 bg-white/80 p-8 shadow-xl backdrop-blur-xl"
            >

              <Quote className="text-green-600 mb-6"/>

              <p className="leading-8 text-gray-600">
                {item.message}
              </p>

              <div className="mt-8 flex">

                {[1,2,3,4,5].map((star)=>(
                  <Star
                    key={star}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}

              </div>

              <div className="mt-8 flex items-center gap-4">

                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 rounded-full object-cover"
                />

                <div>

                  <h4 className="font-bold text-lg">
                    {item.name}
                  </h4>

                  <p className="text-gray-500">
                    {item.role}
                  </p>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

        {/* Bottom CTA */}

        <motion.div
          initial={{opacity:0}}
          whileInView={{opacity:1}}
          viewport={{once:true}}
          className="mt-20 text-center"
        >

          <h3 className="text-3xl font-black">
            Ready to Join Our Growing Community?
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Whether you're managing properties, looking for skilled
            professionals or growing your construction business,
            Zen Studio Build has a platform designed for you.
          </p>

          <motion.button
            whileHover={{
              scale:1.05,
            }}
            whileTap={{
              scale:.95,
            }}
            className="mt-10 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-green-700 to-green-600 px-8 py-4 font-semibold text-white shadow-xl"
          >
            Get Started
            <ArrowRight size={18}/>
          </motion.button>

        </motion.div>

      </div>

    </section>
  );
}