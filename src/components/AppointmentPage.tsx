import React from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { AppointmentSection } from './AppointmentSection';
import { WORKSHOP_PHONE_DISPLAY, createWorkshopWhatsAppLink } from '../utils/emergency';

interface AppointmentPageProps {
  onBackHome: () => void;
}

export const AppointmentPage: React.FC<AppointmentPageProps> = ({ onBackHome }) => {
  return (
    <div className="min-h-screen bg-[#0d0f14] text-gray-100 font-sans selection:bg-red-600 selection:text-white flex flex-col">
      <header className="border-b border-zinc-800 bg-[#090a0d] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 px-3 py-2 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-red-500" />
              <span>Voltar ao Site</span>
            </button>
            <div>
              <span className="text-sm sm:text-base font-black font-heading uppercase text-white block leading-tight">
                MECÂNICO <span className="text-red-500">RAFA MORO</span>
              </span>
              <span className="text-[11px] text-yellow-400 font-bold uppercase block">
                Agendamento na Oficina
              </span>
            </div>
          </div>

          <a
            href={createWorkshopWhatsAppLink(
              'Olá Rafa Moro! Gostaria de verificar horários para agendamento na oficina.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase px-3.5 py-2 rounded-lg transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp: {WORKSHOP_PHONE_DISPLAY}</span>
          </a>
        </div>
      </header>

      <main className="flex-1">
        <AppointmentSection />
      </main>
    </div>
  );
};
