import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import FeaturedTalents from "@/components/landing/FeaturedTalents";
import Categories from "@/components/landing/Categories";
import Testimonials from "@/components/landing/Testimonials";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <HowItWorks />
      <FeaturedTalents />
      <Categories />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
