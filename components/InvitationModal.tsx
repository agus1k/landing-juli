import React, { useEffect } from 'react';
import { InvitationData } from '../types';
import CloseIcon from './icons/CloseIcon';

interface InvitationModalProps {
  invitation: InvitationData;
  onClose: () => void;
}

const InvitationModal: React.FC<InvitationModalProps> = ({ invitation, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  const handleConfirm = () => {
    alert('Gracias por confirmar. Esta es una demo, el formulario real se conectará más adelante.');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black bg-opacity-75 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-2xl w-full max-w-sm max-h-[90vh] overflow-y-auto transform scale-95 transition-transform duration-300"
        onClick={(e) => e.stopPropagation()}
        style={{ transform: 'scale(1)' }}
      >
        <div className="relative">
          <img src={invitation.image} alt={invitation.title} className="w-full h-64 object-cover" />
           <button
            onClick={onClose}
            className="absolute top-2 right-2 bg-white/70 text-brand-brown-900 rounded-full p-2 hover:bg-white transition-colors"
            aria-label="Cerrar"
          >
            <CloseIcon />
          </button>
        </div>
        <div className="p-8 text-center">
          <h2 className="text-3xl font-serif text-brand-brown-900">{invitation.title}</h2>
          <p className="text-gray-500 mt-4 text-lg">{invitation.date}</p>
          <p className="text-gray-500 text-lg">{invitation.place}</p>
          <button
            onClick={handleConfirm}
            className="mt-8 w-full bg-brand-brown-900 text-white px-8 py-3 rounded-full hover:bg-opacity-90 transition-colors duration-300"
          >
            Confirmar asistencia
          </button>
        </div>
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default InvitationModal;
