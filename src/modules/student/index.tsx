import React from "react";
import HeroSection from "./components/HeroSection";
import StatsSection from "./components/StatsSection";
import WhyNextCoach from "./components/WhyNextCoach";
import HowItWorksSection from "./components/HowItWork";
import MentoringOpportunities from "./components/Opportunities";
import Studentestimonials from "./components/StudentTestimonials";
// import TrendingLiveEvents from "./components/TrendingLiveEvents";
// import PopularMentors from "./components/PopularMentors";
import FAQ from "./components/FAQ";
import ScrollToSection from "../ScrollSection/index";
import ContactForm from "./components/ContactForm";

const LandingPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen scroll-smooth">
      <ScrollToSection />

      <HeroSection />
      <StatsSection />
      <WhyNextCoach />
      <HowItWorksSection />
      <MentoringOpportunities />
      <Studentestimonials />
      <ContactForm/>
      {/* <TrendingLiveEvents /> */}
      {/* <PopularMentors /> */}
      <FAQ />

    </div>
  );
};

export default LandingPage;
