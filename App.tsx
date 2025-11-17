import React, { useState, useRef, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Photography from './components/Photography';
import Invitations from './components/Invitations';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsappButton from './components/WhatsappButton';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  const sections = {
    home: useRef<HTMLDivElement>(null),
    fotografia: useRef<HTMLDivElement>(null),
    invitaciones: useRef<HTMLDivElement>(null),
    'sobre-mi': useRef<HTMLDivElement>(null),
    contacto: useRef<HTMLDivElement>(null),
  };

  const scrollToSection = (id: keyof typeof sections) => {
    sections[id].current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScroll = useCallback(() => {
    const pageYOffset = window.scrollY;
    let newActiveSection = activeSection;

    Object.entries(sections).forEach(([id, ref]) => {
      const section = ref.current;
      if (section) {
        const sectionOffsetTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (pageYOffset >= sectionOffsetTop - 100 && pageYOffset < sectionOffsetTop + sectionHeight - 100) {
          newActiveSection = id;
        }
      }
    });

    setActiveSection(newActiveSection);
  }, [activeSection, sections]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  return (
    <div className="bg-brand-brown-100 font-sans text-brand-brown-900 antialiased">
      <Header activeSection={activeSection} scrollToSection={scrollToSection} />
      <main>
        <div id="home" ref={sections.home}>
          <Hero scrollToSection={scrollToSection} />
        </div>
        <div id="fotografia" ref={sections.fotografia}>
          <Photography />
        </div>
        <div id="invitaciones" ref={sections.invitaciones}>
          <Invitations />
        </div>
        <div id="sobre-mi" ref={sections['sobre-mi']}>
          <About />
        </div>
        <div id="contacto" ref={sections.contacto}>
          <Contact />
        </div>
      </main>
      <Footer />
      <WhatsappButton />
    </div>
  );
};

export default App;
