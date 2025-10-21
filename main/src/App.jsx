import Navbar from "./layout/Navbar";
import IntroSection from "./components/IntroSection";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import CustomerSection from "./components/CustomerSection";
import ProjectSection from "./components/ProjectSection";
import ContactSection from "./components/ContactSection";
import Footer from "./layout/Footer";

function App() {
  return (
    <>
      <Navbar />
      <IntroSection />
      <AboutSection />
      <ServicesSection />
      <CustomerSection />
      <ProjectSection />
      <ContactSection />
      <Footer />
    </>
  );
}

export default App;
