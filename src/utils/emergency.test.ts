import test from 'node:test';
import assert from 'node:assert/strict';
import {
  sanitizePhone,
  isValidPhone,
  buildMapsUrl,
  formatEmergencyWhatsAppMessage,
  createWhatsAppEmergencyLink,
  createWorkshopWhatsAppLink,
  createQuickEmergencyLink,
  isCommercialHours,
  WORKSHOP_PHONE_CLEAN,
  WORKSHOP_HOURS_DISPLAY
} from './emergency';

test('sanitizePhone cleans non-digits', () => {
  assert.equal(sanitizePhone('(51) 99634-7460'), '51996347460');
  assert.equal(sanitizePhone('(51) 3662-1234'), '5136621234');
});

test('isValidPhone checks 10 and 11 digits', () => {
  assert.equal(isValidPhone('51996347460'), true);
  assert.equal(isValidPhone('5136621234'), true);
  assert.equal(isValidPhone('123'), false);
  assert.equal(isValidPhone(''), false);
});

test('WORKSHOP_HOURS_DISPLAY lists Mon-Fri schedule and Saturday/Sunday closed', () => {
  assert.ok(WORKSHOP_HOURS_DISPLAY.includes('08:30 às 12:00'));
  assert.ok(WORKSHOP_HOURS_DISPLAY.includes('13:30 às 19:00'));
  assert.ok(WORKSHOP_HOURS_DISPLAY.includes('Sábado e Domingo: Fechado'));
});

test('isCommercialHours checks Mon-Fri 08:30-12:00 and 13:30-19:00 and closes Sat/Sun', () => {
  // Monday 09:00 -> open
  assert.equal(isCommercialHours(new Date(2026, 10, 9, 9, 0)), true);
  // Monday 12:30 (lunch break) -> closed
  assert.equal(isCommercialHours(new Date(2026, 10, 9, 12, 30)), false);
  // Monday 13:30 -> open
  assert.equal(isCommercialHours(new Date(2026, 10, 9, 13, 30)), true);
  // Friday 18:59 -> open
  assert.equal(isCommercialHours(new Date(2026, 10, 13, 18, 59)), true);
  // Friday 19:00 -> closed
  assert.equal(isCommercialHours(new Date(2026, 10, 13, 19, 0)), false);
  // Saturday 10:00 -> closed
  assert.equal(isCommercialHours(new Date(2026, 10, 14, 10, 0)), false);
  // Sunday 15:00 -> closed
  assert.equal(isCommercialHours(new Date(2026, 10, 15, 15, 0)), false);
});

test('buildMapsUrl returns valid Google Maps coordinate query', () => {
  const url = buildMapsUrl(-29.83152, -50.51864);
  assert.equal(url, 'https://www.google.com/maps?q=-29.831520,-50.518640');
});

test('formatEmergencyWhatsAppMessage uses commercial office wording', () => {
  const message = formatEmergencyWhatsAppMessage({
    clientName: 'Carlos Silva',
    phone: '51999998888',
    vehicleModel: 'Ford Focus 2.0',
    problemType: 'Superaquecimento / Vazamento de líquido',
    city: 'Santo Antônio da Patrulha',
    locationAddress: 'Rua José Juvenal Soares, 94',
    description: 'Ponteiro de temperatura subindo',
    coords: {
      latitude: -29.83,
      longitude: -50.52
    }
  });

  assert.ok(message.includes('horário comercial'));
  assert.ok(!message.toLowerCase().includes('plantão'));
  assert.ok(message.includes('Carlos Silva'));
  assert.ok(message.includes('Ford Focus 2.0'));
  assert.ok(message.includes('https://www.google.com/maps?q=-29.830000,-50.520000'));
});

test('All WhatsApp links route strictly to commercial workshop phone', () => {
  const emergencyLink = createWhatsAppEmergencyLink({ clientName: 'Ana' });
  assert.ok(emergencyLink.startsWith(`https://wa.me/${WORKSHOP_PHONE_CLEAN}?text=`));
  assert.ok(!emergencyLink.includes('99419'));

  assert.ok(createWorkshopWhatsAppLink().startsWith(`https://wa.me/${WORKSHOP_PHONE_CLEAN}?text=`));
  assert.ok(createQuickEmergencyLink().startsWith(`https://wa.me/${WORKSHOP_PHONE_CLEAN}?text=`));
});
