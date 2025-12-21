import { useState, useEffect } from "react";
import Navigation from "./navigation.tsx";
import HeroSection from "./hero.tsx";
import ServicesSection from "./services.tsx";
import TeamSection from "./team.tsx";
import StatsSection from "./stats.tsx";
import CTASection from "./cta.tsx";
import Footer from "./footer.tsx";
import { Users, Globe, Award, Star } from "lucide-react";

const LandingPage = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const profiles = [
    {
      id: 1,
      name: "John Martinez",
      role: "Executive Protection Specialist",
      initials: "JM",
      experience:
        "15 years of experience in corporate security. Former Secret Service agent specialized in threat assessment.",
      color: "from-gray-400 to-gray-600",
    },
    {
      id: 2,
      name: "Sarah Chen",
      role: "Operations Director",
      initials: "SC",
      experience:
        "Expert in international security with 12 years coordinating operations in over 40 countries. Certified in crisis management.",
      color: "from-gray-300 to-gray-500",
    },
    {
      id: 3,
      name: "David Rodriguez",
      role: "Risk Analyst",
      initials: "DR",
      experience:
        "10 years analyzing vulnerabilities and designing mitigation strategies for Fortune 500 companies.",
      color: "from-gray-500 to-gray-700",
    },
    {
      id: 4,
      name: "Maria Kim",
      role: "Cybersecurity Specialist",
      initials: "MK",
      experience:
        "Expert in digital protection with CISSP and CEH certifications. 8 years protecting sensitive data for global clients.",
      color: "from-gray-600 to-gray-800",
    },
  ];

  const stats = [
    { icon: Users, value: "500+", label: "Protected Clients" },
    { icon: Globe, value: "50+", label: "Countries of Operation" },
    { icon: Award, value: "24/7", label: "Availability" },
    { icon: Star, value: "4.9", label: "Average Rating" },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation
        isScrolled={isScrolled}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      <HeroSection />
      <ServicesSection />
      <TeamSection
        profiles={profiles}
        selectedProfile={selectedProfile}
        setSelectedProfile={setSelectedProfile}
      />
      <StatsSection stats={stats} />
      <CTASection />
      <Footer />
    </div>
  );
};

export default LandingPage;
