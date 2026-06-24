import { Navbar } from "../components/Landing/Navbar";
import { HeroSection } from "../components/Landing/HeroSection";
import { FeaturesSection } from "../components/Landing/FeaturesSection";
import { SocialProof } from "../components/Landing/SocialProof";
import { CTABanner } from "../components/Landing/CTABanner";
import { Footer } from "../components/Landing/Footer";

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <SocialProof />
      <CTABanner />
      <Footer />
    </div>
  );
};
