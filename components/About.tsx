import React from 'react';

const About: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <img 
              src="https://picsum.photos/id/1027/500/600" 
              alt="Retrato de la fotógrafa" 
              className="rounded-lg shadow-xl w-full max-w-sm object-cover"
            />
          </div>
          <div className="text-center lg:text-left">
            <h2 className="text-4xl font-serif">Sobre mí</h2>
            <p className="mt-6 text-lg text-gray-600">
              Hola, soy Juli. Mi pasión es capturar emociones y contar historias a través de mi lente. Creo en la belleza de lo espontáneo, en las risas sinceras y en las miradas que lo dicen todo.
            </p>
            <p className="mt-4 text-lg text-gray-600">
              Mi enfoque es documental y artístico, buscando siempre la luz perfecta y el detalle que hace única cada fotografía. Me encanta conectar con las personas y ser parte de sus momentos más importantes, creando recuerdos que atesorarán por siempre.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
