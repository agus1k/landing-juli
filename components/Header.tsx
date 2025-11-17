import React, { useState } from 'react';
import MenuIcon from './icons/MenuIcon';
import CloseIcon from './icons/CloseIcon';



interface HeaderProps {
  activeSection: string;
  scrollToSection: (id: string) => void;
}

const navLinks = [
  { id: 'fotografia', name: 'Fotografía' },
  { id: 'invitaciones', name: 'Invitaciones' },
  { id: 'sobre-mi', name: 'Sobre mí' },
];

const Header: React.FC<HeaderProps> = ({ activeSection, scrollToSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    scrollToSection(id);
    setIsMenuOpen(false);
  };

  const NavLinks = ({ className }: { className?: string }) => (
    <nav className={className}>
      {navLinks.map((link) => (
        <a
          key={link.id}
          href={`#${link.id}`}
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick(link.id);
          }}
          className={`px-4 py-2 text-sm transition-colors duration-300 relative ${
            activeSection === link.id ? 'text-brand-brown-900' : 'text-gray-500 hover:text-brand-brown-900'
          }`}
        >
          {link.name}
          {activeSection === link.id && (
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-brand-brown-900 rounded-full"></span>
          )}
        </a>
      ))}
      <a
        href="#contacto"
        onClick={(e) => { e.preventDefault(); handleLinkClick('contacto'); }}
        className="ml-4 px-4 py-2 text-sm border border-brand-brown-900 rounded-full hover:bg-brand-brown-900 hover:text-white transition-colors duration-300"
      >
        Contacto
      </a>
    </nav>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-brand-brown-100/80 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div
  className="flex items-center cursor-pointer"
  onClick={() => scrollToSection('home')}
>
  <img
    src="/components/assets/logo.png"
    alt="Logo fotógrafa"
    className="h-10 w-auto object-contain"
  />
</div>



        {/* Desktop Menu */}
        <div className="hidden md:flex items-center">
          <NavLinks />
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          className="md:hidden absolute top-full left-0 right-0 bg-brand-brown-100 shadow-lg"
          onClick={() => setIsMenuOpen(false)}
        >
          <NavLinks className="flex flex-col items-center py-4" />
        </div>
      )}
    </header>
  );
};

export default Header;
