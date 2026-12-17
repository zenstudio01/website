import Hero from "../components/Hero";
import WhatWeOffer from "../components/WhatWeOffer";
import Platforms from "../components/Platforms";
import UserTiers from "../components/UserTiers";
import Testimonials from "../components/Testimonials";
import ContactBanner from "../components/ContactBanner";
import Layout from "../layouts/Layout";

export default function Home() {
  return (
    <Layout>
      {/* Hero */}
      <div id="home" className="scroll-mt-28">
        <Hero />
      </div>

      {/* Services */}
      <div id="services" className="scroll-mt-28">
        <WhatWeOffer />
      </div>

      {/* Platforms */}
      <div id="platforms" className="scroll-mt-28">
        <Platforms />
      </div>

      {/* User Tiers */}
      <div id="user-tiers" className="scroll-mt-28">
        <UserTiers />
      </div>

      {/* Testimonials */}
      <div id="testimonials" className="scroll-mt-28">
        <Testimonials />
      </div>

      {/* Contact */}
      <div id="contact" className="scroll-mt-28">
        <ContactBanner />
      </div>
    </Layout>
  );
}