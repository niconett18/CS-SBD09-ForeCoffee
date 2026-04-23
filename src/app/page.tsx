"use client";

import { useReveal } from "./useReveal";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import MarqueeTicker from "../components/MarqueeTicker";
import OurStory from "../components/OurStory";
import MenuSection from "../components/MenuSection";
import AppBanner from "../components/AppBanner";
import LocationsSection from "../components/LocationsSection";
import Footer from "../components/Footer";

export default function Home() {
  useReveal();

  return (
    <main className="min-h-screen bg-fore-cream relative overflow-x-hidden">
      <Navbar />
      <Hero />
      <MarqueeTicker />
      <OurStory />
      <MenuSection />
      <AppBanner />
      <LocationsSection />
      <Footer />
    </main>
  );
}
