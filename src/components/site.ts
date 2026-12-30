export const origin = "https://www.nextsolve.com.br";
export const pages = {
  Home: [
    "NextSolve | Sistemas, sites e automação",
    "Sites, aplicativos e sistemas sob medida. Conheça o trabalho da NextSolve e converse com a equipe sobre o seu projeto.",
  ],
  About: [
    "Quem somos",
    "Conheça a história da NextSolve Studio Vision e como trabalhamos com empresas e desenvolvedores.",
  ],
  Service: [
    "Serviços",
    "Compare sites, lojas virtuais, aplicativos, sistemas de gestão e automações para sua operação.",
  ],
  Projects: [
    "Projetos",
    "Explore seis projetos da NextSolve em gestão, comércio eletrônico e presença digital.",
  ],
  Processes: [
    "Processos",
    "Acompanhe as etapas de um projeto, da primeira conversa à evolução do produto.",
  ],
  Blog: [
    "Blog",
    "Guias práticos para planejar software, definir prioridades e lançar produtos digitais.",
  ],
  Community: [
    "Comunidade",
    "Participe da comunidade NextSolve e troque experiências com outros desenvolvedores.",
  ],
  Work: [
    "Trabalhe conosco",
    "Saiba como apresentar seu portfólio e consultar oportunidades na NextSolve.",
  ],
  Policy: [
    "Privacidade",
    "Entenda como os formulários, as métricas de navegação e os canais de atendimento utilizam dados.",
  ],
  contact: [
    "Contato",
    "Converse com a NextSolve sobre orçamentos, dúvidas e suporte a projetos.",
  ],
};
export const route = (key: string) => (key === "Home" ? "/" : `/${key}`);
export function meta(key: keyof typeof pages) {
  const [label, description] = pages[key],
    title = key === "Home" ? label : `${label} | NextSolve`;
  return {
    title,
    description,
    alternates: { canonical: route(key) },
    openGraph: {
      title,
      description,
      url: route(key),
      locale: "pt_BR",
      siteName: "NextSolve",
      images: ["/Ilustrative/processImage.png"],
    },
  };
}
export const social = {
  Instagram: "https://www.instagram.com/nextsolve.company/",
  LinkedIn:
    "https://www.linkedin.com/company/next-solve-studio-vision/posts/?feedView=all",
  WhatsApp: "https://wa.me/5585997276499",
};
export const projects = [
  [
    "Task Manager",
    "Gestão",
    "taskManager",
    "O painel reúne projetos e atividades por colaborador para que a equipe acompanhe quem está cuidando de cada entrega.",
    "https://taskmanager-page.nextsolve.com.br/",
  ],
  [
    "Cheiva Cakes",
    "Loja virtual",
    "cheivaCakes",
    "O catálogo organiza os doces por tipo e leva o cliente da escolha da sobremesa ao pedido.",
    "https://cheiva-cake-s.vercel.app/",
  ],
  [
    "Korivo",
    "Gestão",
    "korivo",
    "Vendas, estoque e finanças em uma plataforma para acompanhar como cada venda afeta a operação.",
    "https://korivo.vercel.app/",
  ],
  [
    "Visio Corp",
    "Institucional",
    "visioCorp",
    "Apresentação dos serviços da ótica com acesso direto aos canais de atendimento.",
    "https://www.visiocorp.com.br/",
  ],
  [
    "Medalhas Brasil",
    "Institucional",
    "medalBrazil",
    "Vitrine de medalhas e troféus para organizadores de eventos esportivos.",
    "",
  ],
  [
    "Financial Control",
    "Gestão",
    "financeControl",
    "Visão de receitas, despesas e fluxo de caixa por meio de painéis financeiros.",
    "",
  ],
];
