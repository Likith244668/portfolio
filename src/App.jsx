import ScrollProgress from "./components/effects/ScrollProgress";
import CursorGlow from "./components/effects/CursorGlow";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import MindMap from "./components/sections/MindMap";
import Experience from "./components/sections/Experience";
import CaseStudies from "./components/sections/CaseStudies";
import Contact from "./components/sections/Contact";
import AskLikith from "./components/assistant/AskLikith";

function App() {
  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <MindMap />
        <Experience />
        <CaseStudies />
        <Contact />
      </main>
      <Footer />
      <AskLikith />
    </>
  );
}

export default App;
