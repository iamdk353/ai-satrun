import { useEffect } from "react";
import Hero from "./components/Hero";
import JourneyInterstitial from "./components/JourneyInterstitial";
import DistanceChapter from "./components/DistanceChapter";
import PoeticReveal from "./components/PoeticReveal";
import AstronautSection from "./components/AstronautSection";
import TemperatureChapter from "./components/TemperatureChapter";
import RingsSection from "./components/RingsSection";

import StormsSection from "./components/StormsSection";
import MissionEquipment from "./components/MissionEquipment";
import StatsGrid from "./components/StatsGrid";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Explorer from "./components/Explorer";

export default function App() {
  // On refresh: scroll to top and reset all animation states
  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      {/* Film grain overlay */}
      <div className="grain-overlay" />

      <main>
        <Hero />
        <JourneyInterstitial />
        <DistanceChapter />
        <PoeticReveal />
        <AstronautSection />
        <TemperatureChapter />
        <Explorer />
        <RingsSection />
        <Gallery />
        <StormsSection />
        <MissionEquipment />
        <StatsGrid />
        <Footer />
      </main>
    </>
  );
}
