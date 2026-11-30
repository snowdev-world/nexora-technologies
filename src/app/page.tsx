
import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import BrandStatement from "../components/sections/BrandStatement";
import ServicesPreview from "../components/sections/ServicesPreview";
import ProjectsPreview from "../components/sections/ProjectsPreview";
import AboutPreview from "../components/sections/AboutPreview";
import ProcessPreview from "../components/sections/ProcessPreview";
import ContactPreview from "../components/sections/ContactPreview";
import Footer from "../components/layout/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <BrandStatement />
      <ServicesPreview />
      <ProjectsPreview />
      <AboutPreview />
      <ProcessPreview />
      <ContactPreview />
      <Footer />
    </main>
  );
}
