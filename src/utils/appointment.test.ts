import test from 'node:test';
import assert from 'node:assert/strict';
import {
  APPOINTMENT_SERVICES,
  formatAppointmentDateBR,
  getMinAppointmentDate,
  isWeekendDate,
  formatAppointmentWhatsAppMessage,
  createWhatsAppAppointmentLink
} from './appointment';
import { WORKSHOP_PHONE_CLEAN } from './emergency';

test('formatAppointmentDateBR converts ISO YYYY-MM-DD to DD/MM/YYYY', () => {
  assert.equal(formatAppointmentDateBR('2026-11-25'), '25/11/2026');
  assert.equal(formatAppointmentDateBR('invalid'), 'invalid');
});

test('getMinAppointmentDate returns local YYYY-MM-DD', () => {
  const date = new Date(2026, 10, 5, 14, 0, 0);
  assert.equal(getMinAppointmentDate(date), '2026-11-05');
});

test('isWeekendDate detects Saturdays and Sundays accurately', () => {
  assert.equal(isWeekendDate('2026-11-21'), true); // Saturday
  assert.equal(isWeekendDate('2026-11-22'), true); // Sunday
  assert.equal(isWeekendDate('2026-11-23'), false); // Monday
  assert.equal(isWeekendDate('2026-11-25'), false); // Wednesday
});

test('formatAppointmentWhatsAppMessage and createWhatsAppAppointmentLink target workshop WhatsApp with all details', () => {
  const req = {
    clientName: 'Carlos Silva',
    phone: '(51) 99999-9999',
    vehicleModel: 'Golf 1.6',
    serviceType: APPOINTMENT_SERVICES[0],
    preferredDate: '2026-11-25',
    shift: 'manha' as const,
    description: 'Revisão completa antes da viagem'
  };

  const msg = formatAppointmentWhatsAppMessage(req);
  assert.ok(msg.includes('SOLICITAÇÃO DE AGENDAMENTO - MECÂNICO RAFA MORO'));
  assert.ok(msg.includes('Carlos Silva'));
  assert.ok(msg.includes('Golf 1.6'));
  assert.ok(msg.includes('25/11/2026'));
  assert.ok(msg.includes('Manhã (08:30 – 12:00)'));

  const link = createWhatsAppAppointmentLink(req);
  assert.ok(link.startsWith(`https://wa.me/${WORKSHOP_PHONE_CLEAN}?text=`));
  assert.ok(link.includes(encodeURIComponent('Carlos Silva')));
});
