import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Benefits from "@/components/Benefits";
import Products from "@/components/Products";
import SavingsCalculator from "@/components/SavingsCalculator";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Benefits />
        <SavingsCalculator />
        <Products />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
