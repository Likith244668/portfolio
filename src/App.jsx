import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import CursorGlow from './components/effects/CursorGlow';
import ParticleBackground from './components/effects/ParticleBackground';
import AIAgent from './components/AIAgent';
import SplashScreen from './components/SplashScreen';
import CharacterGuide from './components/CharacterGuide';
import './App.css';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  return (
    <div className="App">
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}

      {!showSplash && (
        <>
          <CursorGlow />
          <ParticleBackground />
          <CharacterGuide />
          <Header />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Contact />
          </main>
          <AIAgent />
        </>
      )}
    </div>
  );
}

export default App;
