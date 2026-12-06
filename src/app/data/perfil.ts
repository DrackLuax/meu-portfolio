export interface Contato {
  rotulo: string;
  valor: string;
  link: string;
}

export interface Projeto {
  titulo: string;
  tipo: string;
  descricao: string;
  destaques: string[];
  stack: string[];
  link: string;
  rotuloLink: string;
}

export interface Item {
  titulo: string;
  local: string;
  periodo: string;
  descricao?: string;
}

export const PERFIL = {
  nome: 'Leonardo Fontinele',
  cargo: 'Técnico em Redes de Computadores',
  meta: 'Suporte de TI e Infraestrutura',
  local: 'Macapá (AP)',
  resumo:
    'Técnico em Redes de Computadores pelo IFAP, atuando em suporte de TI e infraestrutura, no caminho para DevSecOps: automatizar infraestrutura, construir pipelines de entrega e colocar segurança em cada etapa. ' +
    'No estágio na Cabo Norte, configurei a rede do escritório, montei computadores e dei suporte no dia a dia. ' +
    'Também desenvolvo aplicações web com Angular e NestJS, o que me ajuda a entender os sistemas que preciso manter e proteger.',
};

export const CONTATOS: Contato[] = [
  {
    rotulo: 'LinkedIn',
    valor: 'in/leonardofontinele',
    link: 'https://www.linkedin.com/in/leonardofontinele/',
  },
  {
    rotulo: 'WhatsApp',
    valor: '(96) 98407-3679',
    link: 'https://wa.me/5596984073679',
  },
  {
    rotulo: 'E-mail',
    valor: 'leonardoqfontinele@gmail.com',
    link: 'mailto:leonardoqfontinele@gmail.com',
  },
  {
    rotulo: 'GitHub',
    valor: 'DrackLuax',
    link: 'https://github.com/DrackLuax',
  },
];

export const OBJETIVO = {
  texto:
    'Conquistar minha primeira vaga em suporte de TI (N1/N2) para ganhar experiência em ambientes reais ' +
    'e evoluir para Infraestrutura, Cloud e DevSecOps.',
  areas: ['Suporte N1/N2', 'Service Desk', 'Help Desk', 'Infraestrutura', 'Cloud', 'DevOps'],
  disponibilidade:
    'Presencial em Macapá (AP) ou remoto. A partir de 2027, também no norte de Goiás (Campinorte, Uruaçu e região).',
  foco: [
    'Cisco Network Technician (NetAcad)',
    'Fortinet Certified Fundamentals (FCF) em Cibersegurança',
    'Administração Linux (Linux Foundation LFS101)',
    'Docker e pipelines de CI/CD com segurança (GitHub Actions, Trivy, Gitleaks)',
    'Cloud AWS (Cloud Practitioner)',
  ],
};

export const EXPERIENCIA: Item & { tarefas: string[]; link: string } = {
  titulo: 'Estagiário Auxiliar de Informática',
  local: 'Cabo Norte Topografia e Georreferenciamento, Macapá (AP)',
  periodo: 'Out/2026 - atual',
  tarefas: [
    'Montei e configurei a rede do escritório, com testes de conectividade e resolução de problemas',
    'Montei computadores e instalei sistemas operacionais, drivers e programas de trabalho',
    'Suporte ao usuário no dia a dia: hardware, software e rede',
    'Organizei e tratei os dados e arquivos digitais da empresa',
    'Criei, publiquei e mantenho o site da empresa',
  ],
  link: 'https://cabonortetopo.com',
};

export const PROJETOS: Projeto[] = [
  {
    titulo: 'Triagem de Patrimônio',
    tipo: 'App web (PWA)',
    descricao:
      'App de celular que lê o código de barras ou o número impresso (OCR) da plaqueta de patrimônio e diz, por voz e cor, ' +
      'se o livro está na lista de doação. Feito para a triagem do acervo de uma biblioteca institucional.',
    destaques: [
      'Funciona sem internet e nenhum dado sai do celular',
      'Lista confidencial fora do repositório',
      '27 testes automatizados',
    ],
    stack: ['JavaScript', 'PWA', 'OCR', 'Python'],
    link: 'https://github.com/DrackLuax/triagem-patrimonio',
    rotuloLink: 'Ver no GitHub',
  },
  {
    titulo: 'Portfólio de Suporte e Redes',
    tipo: 'Laboratórios e scripts',
    descricao:
      'Laboratórios de rede Cisco com configurações de referência, laboratório de Active Directory com help desk, ' +
      'ferramentas de suporte em PowerShell e Python com testes automatizados e uma base de conhecimento de suporte.',
    destaques: [
      'VLANs, roteamento entre VLANs, DHCP e ACL em equipamentos Cisco, com plano de testes',
      'Scripts PowerShell de inventário e diagnóstico de rede; calculadora de sub-redes em Python com 17 testes',
      'Integração contínua no GitHub Actions (pytest, pyflakes e PSScriptAnalyzer)',
    ],
    stack: ['Cisco IOS', 'Active Directory', 'PowerShell', 'Python', 'GitHub Actions'],
    link: 'https://github.com/DrackLuax/suporte-ti-redes-portfolio',
    rotuloLink: 'Ver no GitHub',
  },
  {
    titulo: 'Site da Cabo Norte Topografia',
    tipo: 'Site institucional',
    descricao:
      'Site de uma empresa de topografia e georreferenciamento de Macapá, criado e mantido por mim durante o estágio.',
    destaques: [
      'Página para cada serviço e mapa animado do Amapá',
      'Cabeçalhos de segurança HTTP configurados',
      'Perfil da empresa no Google e sitemap no Search Console',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Cloudflare'],
    link: 'https://cabonortetopo.com',
    rotuloLink: 'Abrir o site',
  },
  {
    titulo: 'Sistema de Empréstimos Escolares (FAB)',
    tipo: 'Projeto em equipe',
    descricao:
      'Projeto Integrador do curso Programador Full Stack (SENAI), feito por uma equipe de 5 pessoas, para controlar o ' +
      'empréstimo de materiais escolares e a reposição de insumos.',
    destaques: [
      'Gestão de empréstimos e de itens de consumo',
      'Responsável pela demonstração ao vivo no Demo Day do SENAI (dez/2026)',
    ],
    stack: ['Angular', 'NestJS', 'TypeScript'],
    link: 'https://github.com/liamelliotz/fab',
    rotuloLink: 'Ver no GitHub',
  },
  {
    titulo: 'Trilha de Back-end e Escola API',
    tipo: 'APIs',
    descricao:
      'Do Node.js puro a uma API em NestJS para gestão de alunos, com validação, tratamento de erros, upload de imagens e documentação Swagger.',
    destaques: [
      'Lista paginada com filtros e exclusão que pode ser desfeita',
      'Upload que recusa tipos errados e arquivos acima de 2 MB',
      'Função serverless no Edge Runtime da Vercel',
    ],
    stack: ['Node.js', 'NestJS', 'TypeScript', 'MongoDB'],
    link: 'https://github.com/DrackLuax/codificacao-back-end',
    rotuloLink: 'Ver no GitHub',
  },
  {
    titulo: 'E-commerce',
    tipo: 'Loja virtual',
    descricao:
      'Loja em Angular com vitrine, login, carrinho, checkout e área de administrador com controle de acesso.',
    destaques: [
      'Rotas protegidas por guards (usuário e administrador)',
      'Interceptor HTTP e carregamento sob demanda das telas',
    ],
    stack: ['Angular', 'TypeScript'],
    link: 'https://github.com/DrackLuax/e-commerce',
    rotuloLink: 'Ver no GitHub',
  },
];

export const PRIMEIROS_PASSOS: string[] = [
  'Primeiro programa em Portugol, para aprender lógica de programação',
  'Simulação da lógica de uma placa Arduino em plataforma low-code antes de rodar no hardware',
  'Robô em Python de compra e venda em ambiente simulado',
  'Primeiro contato com Java, no NetBeans',
];

export const SOBRE =
  'Tenho formação técnica pelo IFAP em Redes de Computadores e em Programação Full Stack pelo SENAI, ' +
  'realizada através do Programa Autonomia e Renda Petrobras. Uno a base em infraestrutura e conectividade ' +
  'com desenvolvimento de software, e hoje meu foco é suporte de TI, infraestrutura e segurança.';

export const FORMACAO: Item[] = [
  {
    titulo: 'Técnico em Redes de Computadores',
    local: 'Instituto Federal do Amapá (IFAP)',
    periodo: '2023 - 2025',
    descricao:
      'Infraestrutura de redes, configuração de dispositivos, protocolos de comunicação e fundamentos de segurança da informação.',
  },
  {
    titulo: 'Programador Full Stack',
    local: 'SENAI, Programa Autonomia e Renda Petrobras',
    periodo: '2026',
    descricao: 'Lógica de programação, front-end e back-end, com Projeto Integrador em equipe.',
  },
];

export const CURSOS: Item[] = [
  { titulo: 'Tecnologia da Informação e Comunicação', local: 'SENAI Amapá', periodo: '2025' },
  { titulo: 'Atendimento ao Cliente', local: 'Sebrae', periodo: '2025' },
];

export const CONQUISTAS: Item[] = [
  { titulo: 'Medalha de Ouro', local: 'Olimpíada Nacional de Ciências (ONC)', periodo: '2024' },
];

export const IDIOMAS = ['Português (nativo)', 'Inglês intermediário (B1)', 'Espanhol básico'];

export const HABILIDADES: { area: string; itens: string[] }[] = [
  {
    area: 'Redes',
    itens: ['TCP/IP', 'VLANs', 'Roteamento', 'DNS', 'DHCP', 'Cabeamento estruturado', 'Fibra óptica (FTTH)', 'Cisco Packet Tracer'],
  },
  {
    area: 'Sistemas',
    itens: ['Windows 10/11', 'Windows Server', 'Active Directory', 'Suporte ao usuário', 'Montagem e manutenção de computadores', 'Impressoras em rede', 'Diagnóstico de hardware e software', 'Microsoft Office'],
  },
  {
    area: 'Segurança (em estudo)',
    itens: ['Panorama de ameaças', 'Segurança de endpoints', 'Fundamentos de SIEM', 'MITRE ATT&CK'],
  },
  { area: 'Scripts', itens: ['PowerShell', 'Python'] },
  {
    area: 'Desenvolvimento',
    itens: ['TypeScript', 'JavaScript', 'Angular', 'NestJS', 'Node.js', 'Git'],
  },
];

export const PAGINAS = [
  { rota: '/objetivo-profissional', titulo: 'Sobre e objetivo', descricao: 'Quem sou e onde quero chegar', imagem: 'assets/img/sobre.jpg' },
  { rota: '/experiencia', titulo: 'Experiência', descricao: 'Estágio em TI na Cabo Norte', imagem: 'assets/img/experiencia.jpg' },
  { rota: '/projetos', titulo: 'Projetos', descricao: 'Suporte, redes e desenvolvimento', imagem: 'assets/img/projetos.jpg' },
  { rota: '/formacao-academica', titulo: 'Formação', descricao: 'Cursos, conquistas e habilidades', imagem: 'assets/img/formacao.jpg' },
];
