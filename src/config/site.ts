// Fonte única de verdade do NAP (nome, telefone) e dados do negócio.
export const SITE = {
  name: 'Desentop Bairro',
  tagline: 'Desentupidora 24 horas',
  url: 'https://desentopbairro.com.br',
  locale: 'pt-BR',
  phoneDisplay: '(15) 99778-2797',
  phoneE164: '+5515997782797',
  whatsapp: '5515997782797',
  whatsappMessage: 'Olá! Preciso de um desentupimento. Podem me atender?',
  // Modelo SAB (Service Area Business): sem endereço no schema.
  areaServedText: 'Registro, Vale do Ribeira e Itararé (SP). Outras regiões sob consulta',
  // Cobertura confirmada pelo dono em 2026-12-14: Registro, 16 cidades do Vale do Ribeira e Itararé.
  areaServedSchema: ['Registro', 'Vale do Ribeira', 'Itararé'] as string[],
  openingHoursText: 'Atendimento 24 horas, todos os dias',
  // Atendimento 24h confirmado pelo dono em 2026-12-14; libera o schema de horário.
  openingConfirmed: true,
  email: '',
} as const;

export const waLink = (msg: string = SITE.whatsappMessage) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
export const telLink = `tel:${SITE.phoneE164}`;
