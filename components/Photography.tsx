import React, { useState } from 'react';
import { PortfolioItem } from '../types';
import Lightbox from './Lightbox';

const portfolioItems: PortfolioItem[] = [
  { id: 1, src: 'https://picsum.photos/600/800?image=101', alt: 'Boda en la playa', title: 'Boda de Ana y Juan', description: 'Ceremonia íntima al atardecer.' },
  { id: 2, src: 'https://picsum.photos/600/800?image=102', alt: 'Novios en el campo', title: 'Elopement en la Toscana', description: 'Amor entre viñedos.' },
  { id: 3, src: 'https://picsum.photos/600/800?image=103', alt: 'Detalles de boda', title: 'Detalles que enamoran', description: 'Pequeños momentos, grandes recuerdos.' },
  { id: 4, src: 'https://picsum.photos/600/800?image=104', alt: 'Sesión preboda', title: 'Preboda en la ciudad', description: 'Risas y complicidad urbana.' },
  { id: 5, src: 'https://picsum.photos/600/800?image=110', alt: 'Fiesta de 15 años', title: 'Los 15 de Sofía', description: 'Una noche mágica e inolvidable.' },
  { id: 6, src: 'https://picsum.photos/600/800?image=106', alt: 'Retrato de pareja', title: 'Amor en blanco y negro', description: 'Emociones puras.' },
];

const Photography: React.FC = () => {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const openLightbox = (src: string) => {
    setLightboxImage(src);
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif">Fotografía</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Mi estilo se centra en capturar la esencia de cada momento de forma natural y artística, creando recuerdos que perdurarán para siempre.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-lg cursor-pointer shadow-lg"
              onClick={() => openLightbox(item.src)}
            >
              <img src={item.src} alt={item.alt} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-500 flex items-end p-6">
                <div className="text-white transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 opacity-0 group-hover:opacity-100">
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="text-sm">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {lightboxImage && <Lightbox src={lightboxImage} onClose={closeLightbox} />}
    </section>
  );
};

export default Photography;
