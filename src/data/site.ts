export const SITE = {
  name: 'Sistema Psicologia',
  shortName: 'Sistema Psicologia',
  url: 'https://sistemapsicologia.com.br',
  appUrl: 'https://sistema.sistemapsicologia.com.br/',
  registerUrl: 'https://sistema.sistemapsicologia.com.br/register',
  ajudaUrl: 'https://ajuda.sistemapsicologia.com.br/', // Central de Ajuda: tutoriais com as telas do sistema (01/12/2026)
  contactEmail: 'contato@sistemapsicologia.com.br', // o e-mail que existe, por enquanto (decisão de 23/10/2026)
  whatsapp: '555135200823', // (51) 3520-0823, WhatsApp Business (troca pedida em 08/12/2026; antes (51) 99274-9130)
  twitter: '@sistemapsicologia',
  description:
    'Sistema de gestão para psicólogos e clínicas: agenda integrada ao Google, prontuário eletrônico LGPD, NFS-e, Receita Saúde, financeiro e portal do paciente em uma única plataforma.',
  founded: '2024',
  authorName: 'Sistema Psicologia',
} as const;

// Número para mostrar: "(51) 3520-0823" (fixo, 8 dígitos) ou "(51) 99274-9130" (celular, 9). O jeito antigo só sabia
// formatar celular e partia o fixo errado. Com o DDI na frente: "+55 (51) 3520-0823".
export function telefoneFormatado(n: string = SITE.whatsapp, comDdi = false): string {
  const local = n.slice(4);
  const corte = local.length === 9 ? 5 : 4;
  const base = `(${n.slice(2, 4)}) ${local.slice(0, corte)}-${local.slice(corte)}`;
  return comDdi ? `+${n.slice(0, 2)} ${base}` : base;
}

export const NAV_LINKS = [
  { href: '/recursos', label: 'Recursos' },
  { href: '/precos', label: 'Preços' },
  { href: '/seguranca', label: 'Segurança' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/contato', label: 'Contato' },
  { href: '/recursos/agendamento-publico', label: 'Agenda' },
] as const;

export const RECURSOS_LINKS = [
  { href: '/recursos/agendamento-publico', label: 'Página pública de agendamento' },
  { href: '/recursos/agenda-google', label: 'Agenda Google' },
  { href: '/recursos/prontuario-eletronico', label: 'Prontuário Eletrônico' },
  { href: '/recursos/nfs-e-psicologia', label: 'NFS-e (Nota Fiscal)' },
  { href: '/recursos/receita-saude', label: 'Receita Saúde' },
  { href: '/recursos/portal-paciente', label: 'Portal do Paciente' },
  { href: '/recursos/multi-clinica', label: 'Gestão Multi-Clínica' },
] as const;
