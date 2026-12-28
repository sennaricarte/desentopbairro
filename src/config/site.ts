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
  areaServedText: 'Sorocaba e região (DDD 15). Outras regiões sob consulta',
  // Cobertura definida pelo dono em 2026-12-28: Sorocaba e região (DDD 15). Registro está fora do plano; a remoção das páginas antigas é uma etapa separada.
  areaServedSchema: ['Sorocaba', 'DDD 15'] as string[],
  openingHoursText: 'Atendimento 24 horas, todos os dias',
  // Atendimento 24h confirmado pelo dono em 2026-12-14; libera o schema de horário.
  openingConfirmed: true,
  email: '',
} as const;
export const waLink = (msg: string = SITE.whatsappMessage) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
export const telLink = `tel:${SITE.phoneE164}`;
