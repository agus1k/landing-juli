import React, { useState } from 'react';
import { InvitationCategory, InvitationData } from '../types';

const invitationsByCategory: Record<InvitationCategory, InvitationData> = {
  bodas: {
    title: 'Boda de Laura & Marcos',
    date: '25 de Octubre, 2024',
    place: 'Finca La Escondida',
    image:
      'https://images.pexels.com/photos/3951881/pexels-photo-3951881.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  '15-anos': {
    title: 'Los 15 de Sofía',
    date: '12 de Abril, 2024',
    place: 'Salón Mirador',
    image:
      'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  eventos: {
    title: 'Brunch corporativo',
    date: '5 de Junio, 2024',
    place: 'Terraza Central',
    image:
      'https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
};

const categoryLabels: { id: InvitationCategory; label: string }[] = [
  { id: 'bodas', label: 'Bodas' },
  { id: '15-anos', label: '15 Años' },
  { id: 'eventos', label: 'Eventos' },
];

const Invitations: React.FC = () => {
  const [activeCategory, setActiveCategory] =
    useState<InvitationCategory>('bodas');
  const current = invitationsByCategory[activeCategory];

  return (
    <section id="invitaciones" className="py-24 bg-brand-brown-100">
      <div className="max-w-5xl mx-auto px-6">
        {/* Título */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-brand-brown-900">
            Invitaciones digitales interactivas
          </h2>
          <p className="mt-4 text-brand-brown-900/75 max-w-2xl mx-auto leading-relaxed">
            Un solo link para tus invitados con toda la información: diseño
            elegante, fotos, música, mapa, confirmación de asistencia y más.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex justify-center gap-3">
          {categoryLabels.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all 
                ${
                  activeCategory === cat.id
                    ? 'bg-brand-brown-900 text-white shadow-md'
                    : 'bg-white text-brand-brown-900/70 hover:bg-brand-brown-100'
                }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Mockup de celular */}
        <div className="mt-12 flex justify-center">
          <div className="invitation-phone relative bg-brand-brown-100/80 border border-brand-brown-900/15 p-3 rounded-[2.5rem]">
            {/* “Notch” superior */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-1.5 rounded-full bg-black/10" />

            {/* Pantalla */}
            <div className="bg-white rounded-[2rem] overflow-hidden w-[230px] h-[450px] md:w-[260px] md:h-[500px] shadow-[0_18px_45px_rgba(0,0,0,0.18)]">
              <div className="invitation-scroll h-full w-full">
                {/* Hero con foto */}
                <div
                  className="h-56 bg-center bg-cover"
                  style={{ backgroundImage: `url(${current.image})` }}
                />
                {/* Contenido */}
                <div className="px-6 py-6 space-y-4">
                  <div className="text-center space-y-2">
                    <p className="text-xs tracking-[0.25em] uppercase text-brand-brown-900/60">
                      {activeCategory === 'bodas'
                        ? 'Celebración de boda'
                        : activeCategory === '15-anos'
                        ? 'Fiesta de 15'
                        : 'Evento especial'}
                    </p>
                    <h3 className="text-xl font-serif text-brand-brown-900">
                      {current.title}
                    </h3>
                    <p className="text-sm text-brand-brown-900/80">
                      {current.date} · {current.place}
                    </p>
                  </div>

                  <div className="space-y-3 text-sm text-brand-brown-900/80 leading-relaxed">
                    <p>
                      Te invitamos a compartir con nosotros una fecha muy
                      importante. En esta invitación encontrarás todos los
                      detalles del evento.
                    </p>
                    <div className="rounded-2xl bg-brand-brown-100/80 px-4 py-3 space-y-1">
                      <p className="text-xs uppercase tracking-[0.18em] text-brand-brown-900/70">
                        Detalles del evento
                      </p>
                      <p>Horario: 19:30 hs</p>
                      <p>Código de vestimenta: Elegante</p>
                    </div>
                    <div className="rounded-2xl bg-brand-brown-100/80 px-4 py-3 space-y-1">
                      <p className="text-xs uppercase tracking-[0.18em] text-brand-brown-900/70">
                        Confirmación de asistencia
                      </p>
                      <p>
                        Confirma tu asistencia con un solo clic y déjanos un
                        mensaje.
                      </p>
                    </div>
                  </div>

                  {/* Botones de acción simulados */}
                  <div className="pt-2 flex flex-col gap-2">
                    <button className="w-full rounded-full bg-brand-brown-900 text-white text-sm py-2.5">
                      Confirmar asistencia
                    </button>
                    <button className="w-full rounded-full border border-brand-brown-900/40 text-sm py-2.5 text-brand-brown-900/80">
                      Ver ubicación en el mapa
                    </button>
                  </div>

                  {/* Espacio extra para que el scroll tenga recorrido */}
                  <div className="h-10" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Nota debajo */}
        <p className="mt-6 text-center text-xs text-brand-brown-900/60">
          La demo es solo una referencia visual. El diseño final se adapta a la
          estética y paleta de tu evento.
        </p>

        {/* Botón para abrir la tarjeta */}
        <div className="mt-8 flex justify-center">
          <a
            href="/tarjeta-black.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-3 rounded-full bg-brand-brown-900 text-white text-sm md:text-base tracking-wide shadow-[0_10px_30px_rgba(0,0,0,0.18)] hover:bg-brand-brown-800 transition-colors"
          >
            Crear mi invitación
          </a>
        </div>
      </div>
    </section>
  );
};

export default Invitations;

