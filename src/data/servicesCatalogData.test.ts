import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SERVICES_CATALOG_DIVISIONS,
  countCatalogServices
} from './servicesCatalogData';

test('SERVICES_CATALOG_DIVISIONS has both main divisions and all 10 categories', () => {
  assert.equal(SERVICES_CATALOG_DIVISIONS.length, 2);
  assert.equal(SERVICES_CATALOG_DIVISIONS[0].title, 'Mecânica Automotiva');
  assert.equal(SERVICES_CATALOG_DIVISIONS[1].title, 'Auto Elétrica e Eletrônica Embarcada');

  const totalGroups = SERVICES_CATALOG_DIVISIONS.reduce(
    (sum, div) => sum + div.groups.length,
    0
  );
  assert.equal(totalGroups, 10);
});

test('SERVICES_CATALOG_DIVISIONS includes all 61 requested services without automatic transmission fluid exchange', () => {
  assert.equal(countCatalogServices(), 61);

  const allItems = SERVICES_CATALOG_DIVISIONS.flatMap((d) =>
    d.groups.flatMap((g) => g.items)
  );
  assert.ok(allItems.includes('Troca de óleo do motor e filtro de óleo'));
  assert.ok(allItems.includes('Troca de correia dentada, tensor e polias'));
  assert.ok(allItems.includes('Diagnóstico e reparo do sistema de freios ABS'));
  assert.ok(allItems.includes('Alinhamento de direção (geometria) e balanceamento de rodas'));
  assert.ok(!allItems.includes('Troca de fluido de câmbio automático (com ou sem máquina de diálise) e filtro'));
  assert.ok(allItems.includes('Diagnóstico via scanner automotivo (leitura e apagamento de falhas)'));
  assert.ok(allItems.includes('Troca e instalação de baterias (convencionais, EFB e AGM para Start-Stop)'));
  assert.ok(allItems.includes('Reparo de chicotes elétricos em geral e curto-circuitos'));
});
