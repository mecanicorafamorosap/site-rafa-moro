import React, { useState } from 'react';
import { Menu, X, MessageCircle, MapPin, Calendar, Clock } from 'lucide-react';
import {
  WORKSHOP_PHONE_DISPLAY,
  WORKSHOP_HOURS_SHORT,
  createWorkshopWhatsAppLink
} from '../utils/emergency';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'inicio', label: 'Início' },
    { id: 'servicos', label: 'Serviços' },
    { id: 'parceiros', label: 'Parceiros' },
    { id: 'trabalhos', label: 'Serviços Já Feitos' },
    { id: 'videos', label: 'Vídeos e Dicas' },
    { id: 'contato', label: 'Contato' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#090a0d]/95 backdrop-blur-md border-b-2 border-red-600/40 shadow-2xl">
      {/* Top schedule & contact announcement bar */}
      <div className="bg-gradient-to-r from-red-700 via-red-600 to-yellow-500 text-white text-xs md:text-sm font-bold py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-yellow-200 shrink-0" />
            <span className="tracking-wide uppercase text-[11px] sm:text-xs">
              {WORKSHOP_HOURS_SHORT}
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 text-[11px] sm:text-xs">
            <span className="hidden xl:inline-flex items-center gap-1 text-yellow-100">
              <MapPin className="w-3.5 h-3.5" /> Rua José Juvenal Soares, 94
            </span>
            <a
              href={createWorkshopWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-white hover:text-yellow-200 transition-colors bg-black/35 px-2.5 py-0.5 rounded whitespace-nowrap"
              title="WhatsApp da Oficina (Horário Comercial)"
            >
              <MessageCircle className="w-3 h-3 text-emerald-400" /> WhatsApp: {WORKSHOP_PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 xl:gap-3 h-20">
          {/* Logo Oficial em Escudo sem recorte */}
          <button
            onClick={() => handleLinkClick('inicio')}
            className="flex items-center gap-2 text-left group focus:outline-none shrink-0"
            aria-label="Página Inicial Mecânico Rafa Moro"
          >
            <img
              src="/assets/aistudio/LOGO_RGB_6026b6ff.png"
              alt="Logo Oficial Mecânico Rafa Moro em Escudo"
              className="h-12 sm:h-14 w-auto object-contain drop-shadow-[0_4px_12px_rgba(220,38,38,0.55)] transition-transform group-hover:scale-105"
            />
            <div className="hidden sm:block whitespace-nowrap">
              <span className="block text-sm xl:text-base font-black text-white font-heading tracking-wide leading-tight">
                MECÂNICO <span className="text-red-500">RAFA MORO</span>
              </span>
              <span className="block text-[9px] xl:text-[10px] text-yellow-400 font-bold uppercase tracking-wide mt-0.5">
                Oficina Mecânica &amp; Auto Elétrica
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1 min-w-0">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className={`px-2.5 py-2 text-xs font-black uppercase tracking-wide transition-all rounded-md relative whitespace-nowrap shrink-0 ${
                  activeSection === item.id
                    ? 'text-yellow-400 bg-white/5'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-yellow-400" />
                )}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('agendamento')}
              className={`flex items-center gap-1.5 font-black text-xs uppercase tracking-wide px-3.5 py-2 rounded-md border transition-all whitespace-nowrap shrink-0 ${
                activeSection === 'agendamento'
                  ? 'bg-red-600 text-white border-yellow-400 shadow-lg shadow-red-600/30'
                  : 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white border-yellow-400/70 shadow-lg shadow-red-600/20'
              }`}
            >
              <Calendar className="w-4 h-4 text-yellow-300 shrink-0" />
              <span>AGENDAR</span>
            </button>
          </div>

          {/* Mobile/Tablet hamburger menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-gray-300 hover:text-white focus:outline-none bg-zinc-900 border border-zinc-800 rounded-md"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-red-500" /> : <Menu className="w-6 h-6 text-yellow-400" />}
          </button>
        </div>
      </div>

      {/* Mobile/Tablet dropdown menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-zinc-950/98 border-t border-zinc-800 px-4 pt-3 pb-6 space-y-2 shadow-2xl">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleLinkClick(item.id)}
              className={`w-full text-left px-4 py-3 rounded-md text-base font-bold uppercase tracking-wider flex items-center justify-between ${
                activeSection === item.id
                  ? 'bg-zinc-900 text-yellow-400'
                  : 'text-gray-300 hover:bg-zinc-900 hover:text-white'
              }`}
            >
              <span>{item.label}</span>
            </button>
          ))}

          <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleLinkClick('agendamento')}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase py-3 px-3 rounded-md flex items-center justify-center gap-2 shadow-lg shadow-red-600/30"
            >
              <Calendar className="w-4 h-4 text-yellow-300" />
              <span>AGENDAR ATENDIMENTO</span>
            </button>
            <a
              href={createWorkshopWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase py-3 px-3 rounded-md flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WHATSAPP {WORKSHOP_PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
