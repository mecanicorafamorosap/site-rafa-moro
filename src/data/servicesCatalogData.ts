export interface ServiceCatalogGroup {
  id: string;
  title: string;
  items: string[];
}

export interface ServiceCatalogDivision {
  id: string;
  number: string;
  title: string;
  groups: ServiceCatalogGroup[];
}

export const SERVICES_CATALOG_DIVISIONS: ServiceCatalogDivision[] = [
  {
    id: 'mecanica-automotiva',
    number: '1',
    title: 'Mecânica Automotiva',
    groups: [
      {
        id: 'revisao-preventiva',
        title: 'Revisão e Manutenção Preventiva',
        items: [
          'Troca de óleo do motor e filtro de óleo',
          'Troca de filtros (ar do motor, combustível e ar-condicionado/cabine)',
          'Revisão periódica por quilometragem (10 mil, 20 mil, 30 mil km, etc.)',
          'Revisão pré-viagem e inspeção completa de segurança',
          'Inspeção veicular pré-compra (avaliação técnica)',
          'Limpeza e higienização do sistema de arrefecimento (troca de aditivo e água desmineralizada)'
        ]
      },
      {
        id: 'motor-alimentacao',
        title: 'Motor e Alimentação',
        items: [
          'Troca de correia dentada, tensor e polias',
          'Troca de correia de acessórios (Poly-V)',
          'Retífica completa ou parcial de motor',
          'Troca de junta do cabeçote e plaina',
          'Regulagem de válvulas e tuchos',
          'Substituição de bomba d’água, válvula termostática e radiador',
          'Troca de velas de ignição e cabos de vela',
          'Limpeza e equalização de bicos injetores (ultrassom)',
          'Limpeza do corpo de borboleta (TBI) e coletor de admissão',
          'Substituição de bomba de combustível e regulador de pressão',
          'Reparo e troca de coxins do motor e câmbio'
        ]
      },
      {
        id: 'sistema-freios',
        title: 'Sistema de Freios',
        items: [
          'Troca de pastilhas e discos de freio',
          'Troca de lonas, tambores e cilindros de roda (freio traseiro)',
          'Sangria e substituição do fluido de freio (DOT 3, DOT 4, DOT 5.1)',
          'Manutenção e reparo de freio de estacionamento (freio de mão / cabo)',
          'Diagnóstico e reparo do sistema de freios ABS'
        ]
      },
      {
        id: 'suspensao-direcao',
        title: 'Suspensão e Direção',
        items: [
          'Troca de amortecedores, molas, batentes e coxins',
          'Substituição de bandejas (braços oscilantes), pivôs e buchas',
          'Troca de terminais de direção, axiais e bieletas',
          'Substituição de rolamentos de roda e cubos',
          'Troca de homocinéticas e coifas',
          'Manutenção e reparo de caixa de direção (mecânica, hidráulica e elétrica)',
          'Troca de fluido da direção hidráulica',
          'Alinhamento de direção (geometria) e balanceamento de rodas'
        ]
      },
      {
        id: 'transmissao-embreagem',
        title: 'Transmissão e Embreagem',
        items: [
          'Troca de kit de embreagem (platô, disco e rolamento/atuador)',
          'Troca de óleo de câmbio manual e diferencial',
          'Reparo de trambulador e cabos de seleção de marchas'
        ]
      },
      {
        id: 'escapamento-arrefecimento',
        title: 'Escapamento e Arrefecimento',
        items: [
          'Troca de silencioso, intermediário, catalisador e tubo de descarga',
          'Reparo de vazamentos no sistema de escapamento',
          'Teste de estanqueidade e pressão no sistema de arrefecimento',
          'Troca de mangueiras, reservatório de expansão e eletroventilador (ventoinha)'
        ]
      }
    ]
  },
  {
    id: 'auto-eletrica-eletronica',
    number: '2',
    title: 'Auto Elétrica e Eletrônica Embarcada',
    groups: [
      {
        id: 'diagnostico-injecao',
        title: 'Diagnóstico Computadorizado e Injeção Eletrônica',
        items: [
          'Diagnóstico via scanner automotivo (leitura e apagamento de falhas)',
          'Diagnóstico e reparo de injeção eletrônica (flex, gasolina, diesel)',
          'Teste e substituição de sensores (sonda lambda, MAP, MAF, rotação, fase, temperatura, ABS)',
          'Teste e substituição de atuadores e bobinas de ignição',
          'Reparo e reprogramação de módulos eletrônicos (ECU / central de injeção)'
        ]
      },
      {
        id: 'bateria-partida-carga',
        title: 'Bateria, Partida e Carga',
        items: [
          'Teste de bateria, alternador e fuga de corrente',
          'Troca e instalação de baterias (convencionais, EFB e AGM para Start-Stop)',
          'Manutenção, recondicionamento e troca de alternador (regulador de voltagem, placa retificadora, rolamentos)',
          'Manutenção, recondicionamento e troca de motor de arranque / partida (automático, bendix, escovas)',
          'Socorro elétrico / carga auxiliar de bateria'
        ]
      },
      {
        id: 'iluminacao-sinalizacao',
        title: 'Iluminação e Sinalização',
        items: [
          'Troca de lâmpadas (farol baixo, alto, milha, lanternas, freio, ré e setas)',
          'Regulagem de foco dos faróis',
          'Instalação de lâmpadas de LED, Super Branca ou kits originais',
          'Reparo de chicotes e conectores de lanternas e faróis',
          'Manutenção de luzes internas e iluminação do painel'
        ]
      },
      {
        id: 'acessorios-conforto-seguranca',
        title: 'Acessórios, Conforto e Segurança Elétrica',
        items: [
          'Reparo de vidros elétricos (máquina, motor, botões e módulos de subida)',
          'Manutenção de travas elétricas e fechaduras eletrônicas',
          'Reparo de retrovisores elétricos',
          'Reparo de limpador e lavador de para-brisa (motor, relé e bomba esguicho)',
          'Instalação e manutenção de alarmes, bloqueadores e rastreadores',
          'Instalação de som automotivo, multimídia, alto-falantes e módulos',
          'Instalação de câmera de ré e sensor de estacionamento',
          'Revisão e troca de fusíveis, relés e caixas de fusíveis',
          'Reparo de chicotes elétricos em geral e curto-circuitos'
        ]
      }
    ]
  }
];

export function countCatalogServices(divisions = SERVICES_CATALOG_DIVISIONS): number {
  return divisions.reduce(
    (total, div) =>
      total + div.groups.reduce((groupSum, group) => groupSum + group.items.length, 0),
    0
  );
}
