import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contacto" className="py-24 bg-brand-brown-100">
      <div className="max-w-3xl mx-auto px-6">
        {/* Cabecera */}
        <div className="text-center mb-10">
          <p className="uppercase tracking-[0.25em] text-xs text-brand-brown-900/60 mb-3">
            Contacto
          </p>
          <h2 className="text-3xl md:text-4xl font-serif text-brand-brown-900">
            Hablemos de tu evento
          </h2>
          <p className="mt-4 text-sm md:text-base text-brand-brown-900/75 max-w-xl mx-auto leading-relaxed">
            ¿Tienes una idea o un evento en mente? Cuéntamelo. Estoy aquí para ayudarte
            a convertirlo en una experiencia única, desde las fotos hasta las invitaciones digitales.
          </p>
        </div>

        {/* Tarjeta del formulario */}
        <div className="bg-white/90 border border-brand-brown-900/10 shadow-[0_18px_45px_rgba(0,0,0,0.06)] rounded-3xl p-6 md:p-8">
          <form className="space-y-6">
            {/* Nombre / Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs uppercase tracking-[0.18em] text-brand-brown-900/70">
                  Nombre
                </label>
                <input
                  type="text"
                  placeholder="Tu nombre completo"
                  className="w-full rounded-xl border border-brand-brown-900/15 bg-brand-brown-100/40 px-4 py-3 text-sm text-brand-brown-900 placeholder:text-brand-brown-900/40 focus:outline-none focus:ring-2 focus:ring-brand-brown-900/20 focus:border-brand-brown-900/40 transition-all"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs uppercase tracking-[0.18em] text-brand-brown-900/70">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="tu@email.com"
                  className="w-full rounded-xl border border-brand-brown-900/15 bg-brand-brown-100/40 px-4 py-3 text-sm text-brand-brown-900 placeholder:text-brand-brown-900/40 focus:outline-none focus:ring-2 focus:ring-brand-brown-900/20 focus:border-brand-brown-900/40 transition-all"
                />
              </div>
            </div>

            {/* Tipo de evento / Fecha */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs uppercase tracking-[0.18em] text-brand-brown-900/70">
                  Tipo de evento
                </label>
                <select
                  className="w-full rounded-xl border border-brand-brown-900/15 bg-brand-brown-100/40 px-4 py-3 text-sm text-brand-brown-900 focus:outline-none focus:ring-2 focus:ring-brand-brown-900/20 focus:border-brand-brown-900/40 transition-all"
                >
                  <option value="">Selecciona una opción</option>
                  <option>Boda</option>
                  <option>Fiesta de 15</option>
                  <option>Evento social</option>
                  <option>Sesión íntima / retrato</option>
                  <option>Otro</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs uppercase tracking-[0.18em] text-brand-brown-900/70">
                  Fecha estimada
                </label>
                <input
                  type="date"
                  className="w-full rounded-xl border border-brand-brown-900/15 bg-brand-brown-100/40 px-4 py-3 text-sm text-brand-brown-900 placeholder:text-brand-brown-900/40 focus:outline-none focus:ring-2 focus:ring-brand-brown-900/20 focus:border-brand-brown-900/40 transition-all"
                />
              </div>
            </div>

            {/* Mensaje */}
            <div className="flex flex-col gap-1">
              <label className="text-xs uppercase tracking-[0.18em] text-brand-brown-900/70">
                Mensaje
              </label>
              <textarea
                rows={5}
                placeholder="Cuéntame sobre tu evento, lugar, cantidad de personas y lo que te gustaría lograr…"
                className="w-full rounded-xl border border-brand-brown-900/15 bg-brand-brown-100/40 px-4 py-3 text-sm text-brand-brown-900 placeholder:text-brand-brown-900/40 focus:outline-none focus:ring-2 focus:ring-brand-brown-900/20 focus:border-brand-brown-900/40 transition-all resize-none"
              />
            </div>

            {/* CTA */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-2">
              <p className="text-xs text-brand-brown-900/60 max-w-xs">
                Responderé personalmente tu mensaje para coordinar disponibilidad, detalles
                y propuestas a medida para tu evento.
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center px-8 py-3 rounded-full border border-brand-brown-900 bg-brand-brown-900 text-white text-sm font-medium tracking-wide hover:bg-transparent hover:text-brand-brown-900 transition-colors"
              >
                Enviar mensaje
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
