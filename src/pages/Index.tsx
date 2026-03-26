import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import LiveRoutingDemo from "@/components/LiveRoutingDemo";
import ApiExplorer from "@/components/ApiExplorer";
import ChannelOrchestrator from "@/components/ChannelOrchestrator";
import ServiceRegistry from "@/components/ServiceRegistry";
import Footer from "@/components/Footer";

export default function Index() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ArchitectureDiagram />
      <LiveRoutingDemo />
      <ApiExplorer />
      <ChannelOrchestrator />
      <ServiceRegistry />
      <Footer />
    </div>
  );
}