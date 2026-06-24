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
      title: "Web Development",
      icon: <Code2 size={40} />,
      description:
        "Modern, fast, and responsive websites tailored to your business needs.",
    },
    {
      title: "Mobile Apps",
      icon: <Smartphone size={40} />,
      description:
        "Cross-platform mobile applications built with cutting-edge technologies.",
    },
    {
      title: "UI/UX Design",
      icon: <Palette size={40} />,
      description:
        "Beautiful and intuitive interfaces that users love to interact with.",
    },
  ];

  return (
    <>
      <Layout>

      <Hero />

      {/* About Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200"
                alt="Team"
                className="rounded-3xl shadow-xl"
              />
            </div>

            <div>
              <span className="text-orange-500 font-bold uppercase">
                About Zen Studio
              </span>

              <h2 className="text-4xl font-black text-gray-900 mt-4">
                Turning Ideas Into Exceptional Digital Experiences
              </h2>

              <p className="text-gray-600 mt-6 leading-relaxed">
                Zen Studio is a creative technology company focused on
                building innovative digital solutions. We help startups,
                enterprises, and organizations establish a strong online
                presence through design and technology.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-orange-500" />
                  <span>Professional Web Development</span>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-orange-500" />
                  <span>Mobile Application Development</span>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-orange-500" />
                  <span>Creative Branding & UI/UX Design</span>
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
              Our Services
            </span>

            <h2 className="text-4xl font-black text-gray-900 mt-4">
              Solutions Designed For Growth
            </h2>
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
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <span className="text-orange-500 font-bold uppercase">
              Portfolio
            </span>

            <h2 className="text-4xl font-black text-gray-900 mt-4">
              Recent Projects
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="group overflow-hidden rounded-3xl"
              >
                <img
                  src={`https://picsum.photos/600/400?random=${item}`}
                  alt="Project"
                  className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
                />

                <div className="p-6 bg-white">
                  <h3 className="font-bold text-xl">
                    Project {item}
                  </h3>

                  <p className="text-gray-500 mt-2">
                    Web Design & Development
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-[#0F172A] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-4 gap-10 text-center">
            <div>
              <h2 className="text-5xl font-black text-orange-500">
                150+
              </h2>
              <p className="mt-2 text-gray-300">
                Projects Completed
              </p>
            </div>

            <div>
              <h2 className="text-5xl font-black text-orange-500">
                100+
              </h2>
              <p className="mt-2 text-gray-300">
                Happy Clients
              </p>
            </div>

            <div>
              <h2 className="text-5xl font-black text-orange-500">
                5+
              </h2>
              <p className="mt-2 text-gray-300">
                Years Experience
              </p>
            </div>

            <div>
              <h2 className="text-5xl font-black text-orange-500">
                24/7
              </h2>
              <p className="mt-2 text-gray-300">
                Support
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-orange-500">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">
          <h2 className="text-5xl font-black">
            Ready To Build Something Amazing?
          </h2>

          <p className="mt-6 text-lg text-orange-100">
            Let's discuss your next project and create a digital
            experience that drives results.
          </p>

          <button className="mt-10 bg-white text-orange-500 px-8 py-4 rounded-2xl font-bold flex items-center gap-2 mx-auto hover:scale-105 transition">
            Start Your Project
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      </Layout>
    </>
  );
}