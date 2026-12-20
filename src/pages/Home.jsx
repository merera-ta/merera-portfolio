import Navbar from "../components/Navbar/Navbar.jsx";
import Hero from "../components/Hero/Hero.jsx";
import About from "../components/About/About.jsx";
import Skills from "../components/Skills/Skills.jsx";
import Projects from "../components/Projects/Projects.jsx";
import Contact from "../components/Contact/Contact.jsx";
import Footer from "../components/Footer/Footer.jsx";
import CustomCursor from "../components/ui/CustomCursor.jsx";

function SectionRule() {
  return (
    <div className="max-w-wide mx-auto px-6" aria-hidden="true">
      <div className="section-divider" />
    </div>
  );
}

function Home() {
  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-bg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-bg"
      >
        Skip to content
      </a>

      <CustomCursor />

      <Navbar />

      <main>
        <Hero />
        <SectionRule />
        <About />
        <SectionRule />
        <Skills />
        <SectionRule />
        <Projects />
        <SectionRule />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default Home;
