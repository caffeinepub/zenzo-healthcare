import ContactForm from "@/components/ContactForm";
import EventsSection from "@/components/EventsSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import PartnerCTA from "@/components/PartnerCTA";
import PartnershipsSection from "@/components/PartnershipsSection";
import SpeakersSection from "@/components/SpeakersSection";
import StatsBar from "@/components/StatsBar";
import { Toaster } from "@/components/ui/sonner";
import { useActor } from "@/hooks/useActor";
import { useEffect, useRef } from "react";

export default function App() {
  const { actor, isFetching } = useActor();
  const initDone = useRef(false);

  useEffect(() => {
    if (!actor || isFetching || initDone.current) return;
    initDone.current = true;
    actor.initData().catch(console.error);
  }, [actor, isFetching]);

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      <main>
        <HeroSection />
        <StatsBar />
        <EventsSection />
        <PartnershipsSection />
        <SpeakersSection />
        <PartnerCTA />
        <ContactForm />
      </main>
      <Footer />
      <Toaster richColors position="top-right" />
    </div>
  );
}
