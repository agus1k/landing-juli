import React from 'react';

const WhatsappButton: React.FC = () => {
  const phoneNumber = '5491100000000';
  const message = 'Hola, quiero consultar por una sesión de fotos y las invitaciones digitales.';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="
        fixed bottom-6 right-6 z-40
        bg-[#25D366]  /* verde WhatsApp elegante */
        text-white
        w-14 h-14
        rounded-full
        flex items-center justify-center
        shadow-[0_8px_30px_rgba(0,0,0,0.15)]
        backdrop-blur-sm
        transition-all duration-300
        hover:scale-110 hover:shadow-[0_10px_40px_rgba(0,0,0,0.25)]
      "
    >
      {/* Ícono WhatsApp PREMIUM */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="currentColor"
        className="w-7 h-7"
      >
        <path d="M16.027 3C9.38 3 4 8.38 4 15.027c0 2.652.82 5.093 2.227 7.12L4 29l7.107-2.182a12.92 12.92 0 004.92.969h.001C22.62 27.79 28 22.411 28 15.764 28.053 8.38 22.674 3 16.027 3zm7.426 17.917c-.326.917-1.887 1.8-2.61 1.867-.673.066-1.52.093-2.453-.154-.566-.146-1.293-.42-2.133-.82-3.75-1.8-6.187-5.987-6.373-6.267-.187-.28-1.52-2.026-1.52-3.866 0-1.84.973-2.747 1.32-3.12.347-.373.754-.466 1.006-.466.253 0 .507 0 .72.014.233.013.54-.087.846.64.326.78 1.1 2.694 1.193 2.893.094.2.16.44.033.72-.127.28-.193.44-.387.68-.193.24-.407.54-.58.726-.193.2-.393.413-.173.813.22.4.973 1.6 2.08 2.586 1.427 1.28 2.627 1.666 3.027 1.846.4.18.627.153.847-.093.22-.247.974-1.133 1.233-1.526.26-.393.507-.327.846-.2.34.126 2.153 1.013 2.52 1.193.367.18.613.273.7.426.087.153.087.887-.24 1.8z"/>
      </svg>
    </a>
  );
};

export default WhatsappButton;
