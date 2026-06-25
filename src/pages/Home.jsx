import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import {
  Code2,
  Smartphone,
  Palette,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Layout from "../layouts/Layout";

export default function Home() {
  const services = [
  {
    title: "Kaskazi Platform",
    icon: <Smartphone size={40} />,
    description:
      "An on-demand marketplace connecting customers with skilled professionals for services such as plumbing, electrical work, cleaning, repairs, and more.",
  },
  {
    title: "UNIT Platform",
    icon: <Code2 size={40} />,
    description:
      "A comprehensive property management ecosystem that helps property managers, landlords, tenants, and service providers manage operations efficiently.",
  },
  {
    title: "Custom Software Solutions",
    icon: <Palette size={40} />,
    description:
      "Tailor-made web and mobile applications designed to automate business processes, improve productivity, and drive growth.",
  },
];

  return (
    <>
      <Layout>

      <Hero />

      {/* About Section */}
      {/* About Section */}
<section className="py-24 bg-white">
  <div className="max-w-7xl mx-auto px-6 lg:px-10">
    <div className="grid lg:grid-cols-2 gap-16 items-center">
      <div>
        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200"
          alt="ZenBuildStudio Team"
          className="rounded-3xl shadow-xl"
        />
      </div>

      <div>
        <span className="text-orange-500 font-bold uppercase">
          About ZenBuildStudio
        </span>

        <h2 className="text-4xl font-black text-gray-900 mt-4">
          Building Technology That Powers Businesses & Communities
        </h2>

        <p className="text-gray-600 mt-6 leading-relaxed">
          ZenBuildStudio is a technology company focused on creating
          innovative digital platforms that solve real-world challenges.
          We design, build, and operate products that connect people,
          businesses, and services through technology.
        </p>

        <p className="text-gray-600 mt-4 leading-relaxed">
          Our flagship products include Kaskazi, an on-demand services
          marketplace connecting customers with professionals, and UNIT,
          a comprehensive property management and services ecosystem for
          landlords, property managers, tenants, and service providers.
        </p>

        <div className="mt-8 space-y-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-orange-500" />
            <span>
              Kaskazi – Marketplace for Skilled Professionals
            </span>
          </div>

          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-orange-500" />
            <span>
              UNIT – Property Management & Service Ecosystem
            </span>
          </div>

          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-orange-500" />
            <span>
              Enterprise Web & Mobile Solutions
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Services */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
  <span className="text-orange-500 font-bold uppercase">
    Our Solutions
  </span>

  <h2 className="text-4xl font-black text-gray-900 mt-4">
    Products & Technology Platforms
  </h2>

  <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
    We build scalable digital products and business solutions that
    simplify operations, connect people, and create new opportunities
    through technology.
  </p>
</div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition"
              >
                <div className="text-orange-500 mb-5">
                  {service.icon}
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-600">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      {/* Products */}
<section className="py-24 bg-white">
  <div className="max-w-7xl mx-auto px-6 lg:px-10">
    <div className="text-center mb-16">
      <span className="text-orange-500 font-bold uppercase">
        Our Products
      </span>

      <h2 className="text-4xl font-black text-gray-900 mt-4">
        Platforms Built By ZenBuildStudio
      </h2>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div className="bg-white rounded-3xl shadow-lg overflow-hidden border">
        <img
          src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1200"
          alt="Kaskazi"
          className="h-64 w-full object-cover"
        />

        <div className="p-6">
          <h3 className="font-black text-2xl">
            Kaskazi
          </h3>

          <p className="text-gray-600 mt-3">
            A platform connecting customers with verified skilled
            professionals for on-demand services and job bookings.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-lg overflow-hidden border">
        <img
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200"
          alt="UNIT"
          className="h-64 w-full object-cover"
        />

        <div className="p-6">
          <h3 className="font-black text-2xl">
            UNIT
          </h3>

          <p className="text-gray-600 mt-3">
            A property management ecosystem that streamlines operations,
            maintenance, listings, compliance, and service delivery.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-lg overflow-hidden border">
        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200"
          alt="Enterprise Solutions"
          className="h-64 w-full object-cover"
        />

        <div className="p-6">
          <h3 className="font-black text-2xl">
            Enterprise Solutions
          </h3>

          <p className="text-gray-600 mt-3">
            Custom software solutions, mobile applications, and web
            platforms built for businesses and organizations.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Stats */}
      {/* Stats */}
<section className="py-24 bg-[#0F172A] text-white">
  <div className="max-w-7xl mx-auto px-6 lg:px-10">
    <div className="grid md:grid-cols-4 gap-10 text-center">
      <div>
        <h2 className="text-5xl font-black text-orange-500">
          2
        </h2>
        <p className="mt-2 text-gray-300">
          Flagship Products
        </p>
      </div>

      <div>
        <h2 className="text-5xl font-black text-orange-500">
          100%
        </h2>
        <p className="mt-2 text-gray-300">
          Technology Driven
        </p>
      </div>

      <div>
        <h2 className="text-5xl font-black text-orange-500">
          24/7
        </h2>
        <p className="mt-2 text-gray-300">
          Platform Availability
        </p>
      </div>

      <div>
        <h2 className="text-5xl font-black text-orange-500">
          Unlimited
        </h2>
        <p className="mt-2 text-gray-300">
          Growth Potential
        </p>
      </div>
    </div>
  </div>
</section>

      {/* CTA */}
      {/* CTA */}
<section className="py-24 bg-orange-500">
  <div className="max-w-4xl mx-auto px-6 text-center text-white">
    <h2 className="text-5xl font-black">
      Transforming Industries Through Technology
    </h2>

    <p className="mt-6 text-lg text-orange-100">
      Discover how Kaskazi and UNIT are reshaping service delivery,
      property management, and digital experiences across Africa.
    </p>

    <button className="mt-10 bg-white text-orange-500 px-8 py-4 rounded-2xl font-bold flex items-center gap-2 mx-auto hover:scale-105 transition">
      Explore Our Products
      <ArrowRight size={18} />
    </button>
  </div>
</section>

      </Layout>
    </>
  );
}