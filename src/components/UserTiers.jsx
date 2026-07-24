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
    icon: <Star className="text-yellow-400 fill-yellow-400" size={40} />,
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
    icon: <Star className="text-orange-500 fill-orange-500" size={40} />,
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
    icon: <Star className="text-gray-300 fill-gray-300" size={40} />,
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
  image,
  description,
}) {
  return (
    <section className="mb-32">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >

        <div className="flex flex-col lg:flex-row justify-between gap-12 items-center">

          <div className="flex-1">

            <p className={`font-bold uppercase ${color}`}>
              Membership
            </p>

            <h2 className="mt-3 text-5xl lg:text-6xl font-black">
              <span className={color}>
                {title}
              </span>{" "}
              User Tiers
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-8 max-w-2xl">
              {description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <div className="flex items-center gap-2 text-green-700">
                <ShieldCheck size={18}/>
                Verified Members
              </div>

              <div className="flex items-center gap-2 text-green-700">
                <BadgeCheck size={18}/>
                Secure Payments
              </div>

              <div className="flex items-center gap-2 text-green-700">
                <Crown size={18}/>
                Premium Visibility
              </div>

            </div>

          </div>

          <motion.img
            whileHover={{
              scale:1.03,
              y:-8,
            }}
            src={image}
            className="rounded-[35px] shadow-2xl w-full lg:w-[480px]"
          />

        </div>

      </motion.div>

      {/* Cards */}

      <div className="grid lg:grid-cols-3 gap-8 mt-16">

        {tiers.map((tier,index)=>(
          <motion.div
            key={tier.level}
            initial={{opacity:0,y:50}}
            whileInView={{opacity:1,y:0}}
            viewport={{once:true}}
            transition={{
              delay:index*.1
            }}
            whileHover={{
              y:-12,
              scale:1.02
            }}
            className={`relative overflow-hidden rounded-[35px] p-8 shadow-xl border backdrop-blur-xl ${
              tier.featured
              ? "bg-gradient-to-br from-green-700 to-green-600 text-white"
              : "bg-white"
            }`}
          >

            {tier.featured && (
              <div className="absolute top-6 right-6 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">
                MOST POPULAR
              </div>
            )}

            <div className="flex justify-between items-center">

              <div>

                <p className={`text-sm font-bold ${
                  tier.featured ? "text-green-100":"text-gray-500"
                }`}>
                  {tier.level}
                </p>

                <h3 className="text-3xl font-black mt-2">
                  {tier.title}
                </h3>

              </div>

              {tier.icon}

            </div>

            <div className="mt-8">

              <p className={`font-bold ${
                tier.featured ? "text-white":"text-green-700"
              }`}>
                {tier.price}
              </p>

              <p className="mt-3">
                {tier.registration}
              </p>

              <p className="mt-2">
                {tier.monthly}
              </p>

              <p className="mt-2 font-semibold">
                {tier.listings}
              </p>

            </div>

            <p className={`mt-8 leading-7 ${
              tier.featured
              ? "text-green-100"
              :"text-gray-600"
            }`}>
              {tier.description}
            </p>

            <motion.button
              whileHover={{
                scale:1.05
              }}
              whileTap={{
                scale:.95
              }}
              className={`mt-10 flex items-center gap-2 rounded-2xl px-6 py-4 font-semibold ${
                tier.featured
                ? "bg-white text-green-700"
                :"bg-green-700 text-white"
              }`}
            >
              Join Now
              <ArrowRight size={18}/>
            </motion.button>

          </motion.div>
        ))}

      </div>

    </section>
  );
}

export default function UserTiers(){

  return(

    <section className="relative overflow-hidden bg-gradient-to-b from-white via-green-50/40 to-white py-28">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <TierSection
          title="KASKAZI"
          color="text-green-700"
          image="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&q=80"
          description="KASKAZI connects skilled professionals, contractors, suppliers and project owners through one verified construction marketplace. Choose a membership level that fits your business and grow your opportunities."
        />

        <TierSection
          title="UNIT"
          color="text-orange-500"
          image="https://images.unsplash.com/photo-1556155092-490a1ba16284?w=1200&q=80"
          description="UNIT empowers property managers, landlords, developers and construction companies with digital tools for project management, maintenance, compliance and secure collaboration."
        />

      </div>

    </section>

  )

}