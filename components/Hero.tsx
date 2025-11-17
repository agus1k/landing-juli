import React, { useEffect, useState } from 'react';

interface HeroProps {
  scrollToSection: (id: string) => void;
}

// Slides usando imágenes y textos de la web
type HeroSlide = {
  mainImage: string;
  mainTag: string;
  mainTitle: string;
  miniImage: string;
  miniTitle: string;
  miniText: string;
};

const HERO_SLIDES: HeroSlide[] = [
  {
    // boda – podés cambiar por una de tus fotos reales
    mainImage: 'https://picsum.photos/900/600?image=1040',
    mainTag: 'Historias reales',
    mainTitle: 'Bodas, 15 años y momentos irrepetibles.',
    miniImage: 'https://picsum.photos/id/1005/600/900',
    miniTitle: 'Invitaciones digitales',
    miniText: 'Diseño cuidado para cada evento.'
  },
  {
    // 15 años
    mainImage: 'https://picsum.photos/900/600?image=103',
    mainTag: 'Fiestas de 15',
    mainTitle: 'Luz, movimiento y una noche inolvidable.',
    miniImage: 'https://picsum.photos/400/300?image=102',
    miniTitle: 'Recuerdos impresos',
    miniText: 'Álbumes y galerías listas para compartir.'
  },
  {
    // eventos + retratos
    mainImage: 'https://picsum.photos/900/600?image=106',
    mainTag: 'Retratos & eventos',
    mainTitle: 'Momentos espontáneos, emociones auténticas.',
    miniImage: 'https://picsum.photos/400/300?image=101',
    miniTitle: 'Cobertura integral',
    miniText: 'Desde la invitación hasta el último brindis.'
  }
];

const Hero: React.FC<HeroProps> = ({ scrollToSection }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Cambio automático cada 10 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 10000); // 10.000 ms = 10s

    return () => clearInterval(interval);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section className="bg-brand-brown-100 pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Columna texto */}
        <div className="fade-in-up space-y-6">
          <p className="uppercase tracking-[0.25em] text-xs text-brand-brown-900/50">
            Fotografía & invitaciones digitales
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-brown-900 leading-tight">
            Capturando momentos,<br />creando recuerdos.
          </h1>

          <p className="text-brand-brown-900/80 text-sm md:text-base leading-relaxed max-w-md">
            Fotografía que cuenta tu historia con elegancia y emoción.
            Invitaciones digitales interactivas para anunciar tus eventos
            de una forma única, moderna y completamente personalizada.
          </p>

          {/* Botones */}
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => scrollToSection('fotografia')}
              className="inline-flex items-center px-6 py-3 rounded-full bg-brand-brown-900 text-white text-sm md:text-base shadow-[0_12px_30px_rgba(0,0,0,0.18)] hover:bg-brand-brown-800 transition-colors"
            >
              Ver mi trabajo
            </button>

            <button
              onClick={() => scrollToSection('invitaciones')}
              className="inline-flex items-center px-6 py-3 rounded-full border border-brand-brown-900/40 text-sm md:text-base text-brand-brown-900/90 hover:bg-brand-brown-900 hover:text-white transition-colors"
            >
              Invitaciones digitales
            </button>
          </div>

          <p className="text-xs text-brand-brown-900/55">
            Sesiones limitadas por mes para ofrecerte una experiencia verdaderamente personalizada.
          </p>
        </div>

        {/* Columna imágenes */}
        <div className="relative md:h-[460px] flex items-center justify-center">
          {/* Glow de fondo */}
          <div className="absolute -top-6 -right-2 w-48 h-48 bg-brand-brown-900/5 rounded-full blur-2xl" />

          {/* Imagen principal (dinámica) */}
          <div
            key={currentSlide} // fuerza la animación en cada cambio
            className="hero-float hero-fade-soft relative w-full max-w-md rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.25)]"
          >
            <img
              src={slide.mainImage}
              alt={slide.mainTitle}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent" />
            <div className="absolute bottom-[76px] left-4 text-white space-y-1 text-sm">
              <p className="uppercase tracking-[0.2em] text-[10px] text-white/80">
                {slide.mainTag}
              </p>
              <p className="text-sm md:text-base font-medium">
                {slide.mainTitle}
              </p>
            </div>
          </div>

          {/* Tarjeta pequeña (también dinámica, ligada al slide) */}
          <div className="hero-float-delayed hero-fade-soft absolute -bottom-6 -left-2 w-40 md:w-44 rounded-2xl overflow-hidden bg-white shadow-[0_16px_40px_rgba(0,0,0,0.18)]">

            <img
              src={slide.miniImage}
              alt={slide.miniTitle}
              className="w-full h-24 object-cover"
            />
            <div className="px-3 py-3 space-y-1">
              <p className="text-[11px] font-semibold text-brand-brown-900">
                {slide.miniTitle}
              </p>
              <p className="text-[11px] text-brand-brown-900/70">
                {slide.miniText}
              </p>
            </div>
          </div>

          {/* Tarjeta pequeña 2 (texto fijo, refuerza la propuesta) */}
          <div className="hero-float-delayed absolute top-4 -right-4 w-32 md:w-36 rounded-2xl bg-white/90 backdrop-blur-sm border border-white/70 shadow-[0_12px_32px_rgba(0,0,0,0.15)] px-3 py-3 space-y-1">
            <p className="text-[11px] text-brand-brown-900/70">
              + fotos &amp; invitaciones
            </p>
            <p className="text-[11px] font-medium text-brand-brown-900">
              Un solo estilo para todo tu evento.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
