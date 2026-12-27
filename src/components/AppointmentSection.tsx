import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import {
  APPOINTMENT_SERVICES,
  APPOINTMENT_SHIFT_LABELS,
  AppointmentRequest,
  AppointmentShift,
  createWhatsAppAppointmentLink,
  getMinAppointmentDate,
  isWeekendDate
} from '../utils/appointment';
import {
  MECHANIC_ADDRESS,
  MECHANIC_CITY,
  WORKSHOP_HOURS_DISPLAY,
  WORKSHOP_PHONE_DISPLAY,
  createWorkshopWhatsAppLink
} from '../utils/emergency';

export const AppointmentSection: React.FC = () => {
  const minDate = getMinAppointmentDate();

  const [formData, setFormData] = useState<AppointmentRequest>({
    clientName: '',
    phone: '',
    vehicleModel: '',
    serviceType: APPOINTMENT_SERVICES[0],
    preferredDate: minDate,
    shift: 'manha',
    description: ''
  });

  const [submittedLink, setSubmittedLink] = useState<string | null>(null);
  const weekendSelected = isWeekendDate(formData.preferredDate);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const link = createWhatsAppAppointmentLink(formData);
    setSubmittedLink(link);
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="agendamento" className="py-16 bg-[#0d0f14] text-white border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900 border border-red-600/80 text-yellow-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Calendar className="w-3.5 h-3.5 text-red-500" />
            <span>AGENDAMENTO ONLINE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-heading uppercase text-white tracking-tight text-balance">
            AGENDE SEU ATENDIMENTO{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-400">
              NA OFICINA
            </span>
          </h2>
          <p className="mt-3 text-base text-gray-300">
            Reserve seu horário em horário comercial sem pegar fila na oficina.
          </p>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Appointment Form */}
          <div className="lg:col-span-7 bg-zinc-950/95 rounded-2xl border-2 border-red-600/70 p-6 sm:p-8 shadow-2xl">
            <div className="pb-4 mb-6 border-b border-zinc-800 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-xl sm:text-2xl font-black font-heading text-white uppercase">
                  FORMULÁRIO DE AGENDAMENTO
                </h3>
                <p className="text-xs text-yellow-400 font-semibold mt-0.5">
                  Envie seu pedido de horário direto para o WhatsApp da oficina
                </p>
              </div>
              <span className="bg-emerald-600 text-white text-xs font-black px-2.5 py-1 rounded uppercase shrink-0">
                OFICINA
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="agendamento-nome"
                    className="block text-xs font-bold uppercase text-gray-300 mb-1"
                  >
                    Seu Nome Completo *
                  </label>
                  <input
                    id="agendamento-nome"
                    type="text"
                    required
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    placeholder="Ex: Carlos Silva"
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3.5 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="agendamento-whatsapp"
                    className="block text-xs font-bold uppercase text-gray-300 mb-1"
                  >
                    WhatsApp *
                  </label>
                  <input
                    id="agendamento-whatsapp"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(51) 99999-9999"
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3.5 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-4">
                  <label
                    htmlFor="agendamento-veiculo"
                    className="block text-xs font-bold uppercase text-gray-300 mb-1"
                  >
                    Veículo (Modelo/Ano) *
                  </label>
                  <input
                    id="agendamento-veiculo"
                    type="text"
                    required
                    value={formData.vehicleModel}
                    onChange={(e) => setFormData({ ...formData, vehicleModel: e.target.value })}
                    placeholder="Ex: Golf 1.6 / Focus"
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3.5 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 text-sm"
                  />
                </div>

                <div className="sm:col-span-5">
                  <label
                    htmlFor="agendamento-servico"
                    className="block text-xs font-bold uppercase text-gray-300 mb-1"
                  >
                    Serviço Desejado *
                  </label>
                  <select
                    id="agendamento-servico"
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-red-500 text-sm"
                  >
                    {APPOINTMENT_SERVICES.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-3">
                  <label
                    htmlFor="agendamento-data"
                    className="block text-xs font-bold uppercase text-gray-300 mb-1"
                  >
                    Data Preferida *
                  </label>
                  <input
                    id="agendamento-data"
                    type="date"
                    required
                    min={minDate}
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-red-500 text-sm"
                  />
                </div>
              </div>

              {weekendSelected && (
                <div className="flex items-start gap-2 rounded-lg bg-amber-950/60 border border-yellow-500/50 px-3 py-2 text-xs text-yellow-200">
                  <AlertCircle className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                  <span>
                    A oficina funciona somente de segunda a sexta, das 08:30 às 12:00 e das 13:30 às 19:00. Sábado e domingo fechado — escolha um dia útil.
                  </span>
                </div>
              )}

              <div>
                <span className="block text-xs font-bold uppercase text-gray-300 mb-2">
                  Turno Preferido *
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(['manha', 'tarde'] as AppointmentShift[]).map((shiftKey) => {
                    const isActive = formData.shift === shiftKey;
                    return (
                      <button
                        key={shiftKey}
                        type="button"
                        onClick={() => setFormData({ ...formData, shift: shiftKey })}
                        aria-pressed={isActive}
                        className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wide border transition-all ${
                          isActive
                            ? 'bg-gradient-to-r from-red-600 to-red-700 text-white border-yellow-400 shadow-lg shadow-red-700/30'
                            : 'bg-zinc-900 hover:bg-zinc-800 text-gray-300 border-zinc-700'
                        }`}
                      >
                        {APPOINTMENT_SHIFT_LABELS[shiftKey]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="agendamento-descricao"
                  className="block text-xs font-bold uppercase text-gray-300 mb-1"
                >
                  Descrição do Serviço
                </label>
                <textarea
                  id="agendamento-descricao"
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Ex: Troca de óleo e filtros, barulho na suspensão dianteira ou revisão antes de viajar..."
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 text-sm"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-red-600 via-red-700 to-red-600 hover:from-red-500 hover:to-red-600 text-white font-black text-sm sm:text-base uppercase tracking-wider py-4 px-6 rounded-xl shadow-xl shadow-red-700/40 border-2 border-yellow-400 flex items-center justify-center gap-2.5 transition-transform active:scale-98"
                >
                  <Send className="w-5 h-5 text-yellow-300" />
                  <span>CONFIRMAR AGENDAMENTO NO WHATSAPP</span>
                </button>
              </div>

              {submittedLink && (
                <div className="p-3 rounded-xl bg-emerald-950/70 border border-emerald-500/50 text-xs text-emerald-200 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Pedido de agendamento preparado para {WORKSHOP_PHONE_DISPLAY}.</span>
                  </span>
                  <a
                    href={submittedLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-bold text-yellow-300 shrink-0"
                  >
                    Abrir WhatsApp
                  </a>
                </div>
              )}
            </form>
          </div>

          {/* Right: How it works & Workshop Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-zinc-900/90 rounded-2xl border border-zinc-800 p-6 shadow-xl">
              <h4 className="text-lg font-black font-heading text-white uppercase">
                COMO FUNCIONA O AGENDAMENTO
              </h4>
              <ol className="mt-4 space-y-3 text-xs sm:text-sm text-gray-300">
                <li className="flex items-start gap-2.5">
                  <span className="text-yellow-400 font-black shrink-0">1 –</span>
                  <span>Escolha a data, o turno e o serviço desejado no formulário.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-yellow-400 font-black shrink-0">2 –</span>
                  <span>Envie o resumo direto para o WhatsApp da oficina.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-yellow-400 font-black shrink-0">3 –</span>
                  <span>Aguarde a confirmação do horário e leve o carro sem pegar fila.</span>
                </li>
              </ol>
            </div>

            <div className="bg-zinc-900/90 rounded-2xl border border-zinc-800 p-6 shadow-xl space-y-4">
              <h4 className="text-lg font-black font-heading text-white uppercase">
                ATENDIMENTO NA OFICINA
              </h4>
              <div className="space-y-2.5 text-xs sm:text-sm text-gray-300">
                <p className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                  <span>{WORKSHOP_HOURS_DISPLAY}</span>
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>
                    {MECHANIC_ADDRESS}, {MECHANIC_CITY}
                  </span>
                </p>
              </div>

              <a
                href={createWorkshopWhatsAppLink(
                  'Olá Rafa Moro! Gostaria de verificar horários disponíveis para agendamento na oficina.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm uppercase tracking-wider py-3 px-4 rounded-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                <span>{WORKSHOP_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
