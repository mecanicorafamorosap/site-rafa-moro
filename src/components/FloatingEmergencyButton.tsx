import React from 'react';
import { Calendar, MessageCircle } from 'lucide-react';
import {
  WORKSHOP_PHONE_DISPLAY,
  createWorkshopWhatsAppLink
} from '../utils/emergency';

interface FloatingEmergencyButtonProps {
  onOpenAppointment: () => void;
}

export const FloatingEmergencyButton: React.FC<FloatingEmergencyButtonProps> = ({ onOpenAppointment }) => {
  return (
    <>
      {/* Mobile Fixed Bottom Action Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-zinc-950/95 border-t-2 border-red-600 p-2.5 backdrop-blur-md shadow-2xl flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenAppointment}
          className="flex-1 bg-gradient-to-r from-red-600 via-red-700 to-red-600 hover:from-red-500 hover:to-red-600 text-white font-black text-xs uppercase tracking-wider py-2.5 px-3 rounded-xl shadow-lg shadow-red-600/30 border border-yellow-400 flex items-center justify-center gap-2"
          aria-label="Agendar atendimento na oficina"
        >
          <Calendar className="w-4 h-4 text-yellow-300 shrink-0" />
          <span>AGENDAR</span>
        </button>

        <a
          href={createWorkshopWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider py-2.5 px-3 rounded-xl shadow-lg border border-emerald-400 flex items-center justify-center gap-1.5"
          aria-label={`Abrir WhatsApp da oficina ${WORKSHOP_PHONE_DISPLAY}`}
        >
          <MessageCircle className="w-4 h-4 fill-white text-emerald-600 shrink-0" />
          <span>{WORKSHOP_PHONE_DISPLAY}</span>
        </a>
      </div>

      {/* Desktop Floating Action */}
      <div className="hidden lg:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-2.5">
        <a
          href={createWorkshopWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase px-5 py-3 rounded-full shadow-2xl transition-all transform hover:-translate-y-0.5 border border-emerald-400/60"
        >
          <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
          <span>WhatsApp: {WORKSHOP_PHONE_DISPLAY}</span>
        </a>
      </div>
    </>
  );
};
