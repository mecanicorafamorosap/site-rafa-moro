import React from 'react';
import { ArrowLeft, MessageCircle, Wrench } from 'lucide-react';
import {
  SERVICES_CATALOG_DIVISIONS,
  countCatalogServices
} from '../data/servicesCatalogData';
import {
  MECHANIC_ADDRESS,
  MECHANIC_CITY,
  PLANTAO_PHONE_DISPLAY,
  WORKSHOP_PHONE_DISPLAY,
  createWorkshopWhatsAppLink
} from '../utils/emergency';

interface ServicesCatalogPageProps {
  onBackHome: () => void;
}

export const ServicesCatalogPage: React.FC<ServicesCatalogPageProps> = ({ onBackHome }) => {
  const totalServices = countCatalogServices();

  return (
    <div className="min-h-screen bg-[#0a0b0e] text-gray-100 font-sans selection:bg-red-600 selection:text-white">
      {/* Minimal Top Bar */}
      <header className="border-b border-zinc-800 bg-[#0d0f14] sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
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
              <span className="text-[11px] text-gray-400 block">
                Lista Oficial de Serviços ({totalServices} itens)
              </span>
            </div>
          </div>

          <a
            href={createWorkshopWhatsAppLink(
              'Olá Rafa Moro! Vi a lista de serviços no site e gostaria de solicitar um orçamento.'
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

      {/* Main Simple Text Directory */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-10">
        {/* Title & Anchor Index */}
        <section className="space-y-4 border-b border-zinc-800 pb-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-yellow-400">
            <Wrench className="w-4 h-4 text-red-500" />
            <span>Atendimento em Oficina • {MECHANIC_CITY}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black font-heading uppercase text-white tracking-tight">
            Serviços Automotivos — Mecânico Rafa Moro
          </h1>

          {/* Simple Anchor Index */}
          <nav aria-label="Índice de serviços" className="pt-2 flex flex-wrap gap-4 text-xs sm:text-sm">
            {SERVICES_CATALOG_DIVISIONS.map((div) => (
              <a
                key={div.id}
                href={`#${div.id}`}
                className="text-gray-200 hover:text-yellow-400 underline underline-offset-4 font-semibold"
              >
                {div.number}. {div.title}
              </a>
            ))}
          </nav>
        </section>

        {/* Clean Organized Text-Only Divisions */}
        <div className="space-y-12">
          {SERVICES_CATALOG_DIVISIONS.map((division) => (
            <section key={division.id} id={division.id} className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black font-heading uppercase text-white border-b-2 border-red-600 pb-2">
                {division.number}. {division.title}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
                {division.groups.map((group) => (
                  <div key={group.id} className="space-y-2.5">
                    <h3 className="text-base sm:text-lg font-bold text-yellow-400">
                      {group.title}
                    </h3>
                    <ul className="space-y-1.5 text-sm text-gray-200 list-disc pl-5 marker:text-red-500 leading-relaxed">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Simple Text Workshop Info Footer */}
        <footer className="pt-8 border-t border-zinc-800 text-xs sm:text-sm text-gray-400 space-y-2">
          <p className="text-white font-bold">
            Mecânico Rafa Moro — Oficina Mecânica &amp; Auto Elétrica
          </p>
          <p>
            Endereço: {MECHANIC_ADDRESS}, {MECHANIC_CITY}
          </p>
          <p>
            Horário Comercial (Seg a Sex): 08:30 às 12:00 e 13:30 às 19:00 • WhatsApp Oficina: {WORKSHOP_PHONE_DISPLAY}
          </p>
          <p>
            Plantão / Socorro fora do horário: {PLANTAO_PHONE_DISPLAY}
          </p>
        </footer>
      </main>
    </div>
  );
};
