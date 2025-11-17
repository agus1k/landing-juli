import React from 'react';
import InstagramIcon from './icons/InstagramIcon';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-brand-brown-900/10 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-14">

        {/* Línea superior sutil */}
        <div className="w-full h-px bg-brand-brown-900/10 mb-10"></div>

        <div className="flex flex-col items-center text-center space-y-6">

          {/* Nombre de marca */}
          <h3 className="font-serif text-2xl tracking-wide text-brand-brown-900">
            Julieta Salomon · Fotografía
          </h3>

          {/* Frase editorial */}
          <p className="text-brand-brown-900/70 text-sm max-w-md leading-relaxed">
            Capturando emociones reales, momentos auténticos y recuerdos que perduran.
          </p>

          {/* Redes */}
          <div className="flex items-center gap-6 mt-2">
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-brown-900/60 hover:text-brand-brown-900 transition-colors"
              aria-label="Instagram"
            >
              <InstagramIcon className="w-6 h-6" />
            </a>
          </div>

          {/* Línea inferior */}
          <div className="w-full h-px bg-brand-brown-900/10 mt-10"></div>

          {/* Copyright */}
          <p className="text-xs text-brand-brown-900/50 tracking-wide">
            &copy; {new Date().getFullYear()} Julieta Salomon Fotografía · Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
