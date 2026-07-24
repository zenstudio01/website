import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import WhatWeOffer from "../components/WhatWeOffer";
import Platforms from "../components/Platforms";
import UserTiers from "../components/UserTiers";
import Testimonials from "../components/Testimonials";
import ContactBanner from "../components/ContactBanner";
import {
  Code2,
  Smartphone,
  Palette,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Layout from "../layouts/Layout";

export default function Home() {
  

  return (
    <>
      <Layout>

      <Hero />
      <WhatWeOffer/>
      <Platforms />
      <UserTiers />
      <Testimonials />
      <ContactBanner />

      </Layout>
    </>
  );
}