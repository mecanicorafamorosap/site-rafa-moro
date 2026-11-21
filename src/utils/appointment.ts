import { WORKSHOP_PHONE_CLEAN } from './emergency';

export type AppointmentShift = 'manha' | 'tarde';

export interface AppointmentRequest {
  clientName: string;
  phone: string;
  vehicleModel: string;
  serviceType: string;
  preferredDate: string;
  shift: AppointmentShift;
  description: string;
}

export const APPOINTMENT_SERVICES = [
  'Revisão Preventiva / Troca de Óleo e Filtros',
  'Motor, Correia Dentada & Cabeçote',
  'Sistema de Arrefecimento & Limpeza',
  'Auto Elétrica & Injeção Eletrônica',
  'Bateria, Alternador & Motor de Arranque',
  'Suspensão, Direção & Alinhamento',
  'Sistema de Freios & ABS',
  'Embreagem & Câmbio Manual',
  'Inspeção Pré-Viagem / Pré-Compra',
  'Outro Serviço'
] as const;

export const APPOINTMENT_SHIFT_LABELS: Record<AppointmentShift, string> = {
  manha: 'Manhã (08:30 – 12:00)',
  tarde: 'Tarde (13:30 – 19:00)'
};

export function getMinAppointmentDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatAppointmentDateBR(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate.trim();
  const [, year, month, day] = match;
  return `${day}/${month}/${year}`;
}

export function isWeekendDate(isoDate: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const d = new Date(year, month, day);
  const weekday = d.getDay();
  return weekday === 0 || weekday === 6;
}

export function formatAppointmentWhatsAppMessage(
  req: Partial<AppointmentRequest>
): string {
  const lines: string[] = [
    '📅 *SOLICITAÇÃO DE AGENDAMENTO - MECÂNICO RAFA MORO*',
    '',
    'Olá! Gostaria de agendar um atendimento na oficina.'
  ];

  if (req.clientName?.trim()) lines.push(`👤 *Nome:* ${req.clientName.trim()}`);
  if (req.phone?.trim()) lines.push(`📱 *WhatsApp:* ${req.phone.trim()}`);
  if (req.vehicleModel?.trim()) lines.push(`🚗 *Veículo:* ${req.vehicleModel.trim()}`);
  if (req.serviceType?.trim()) lines.push(`🔧 *Serviço:* ${req.serviceType.trim()}`);
  if (req.preferredDate?.trim()) {
    lines.push(`🗓️ *Data Preferida:* ${formatAppointmentDateBR(req.preferredDate)}`);
  }
  if (req.shift) {
    lines.push(`🕒 *Turno:* ${APPOINTMENT_SHIFT_LABELS[req.shift]}`);
  }
  if (req.description?.trim()) {
    lines.push(`📝 *Observações:* ${req.description.trim()}`);
  }

  lines.push('', 'Aguardo confirmação do horário disponível!');
  return lines.join('\n');
}

export function createWhatsAppAppointmentLink(
  req: Partial<AppointmentRequest>
): string {
  const text = formatAppointmentWhatsAppMessage(req);
  return `https://wa.me/${WORKSHOP_PHONE_CLEAN}?text=${encodeURIComponent(text)}`;
}
