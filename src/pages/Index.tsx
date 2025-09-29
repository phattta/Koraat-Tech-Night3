import { ParticleBackground } from "@/components/ParticleBackground";
import { Navigation } from "@/components/Navbar";
import { Home } from "@/components/home/Home";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-tech">
      <ParticleBackground />
      <Navigation />
      <main className="relative z-10">
        <div id="home">
          <Home />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
